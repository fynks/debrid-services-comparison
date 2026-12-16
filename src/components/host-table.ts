// Host-support matrix table.
//
// Search supports substring + URL/hostname fuzzy matching; columns are
// sortable; the first column stays sticky during horizontal scroll; "Load all"
// lazy-rows beyond the initial limit when not searching. The adult variant
// starts blurred behind an age gate.

import { esc, icon } from '../dom.ts';
import { extractHostnameFromURL, normalizeHostname, normalizeText, similarityScore } from '../search.ts';
import { SERVICES, type ServiceId } from '../data/services.ts';
import type { OptimizedHostsData } from '../types.ts';

type SortKey = 'host' | ServiceId;
type Sort = { key: SortKey; dir: 'asc' | 'desc' };
type HostEntry = { host: string; lower: string; norm: string; mask: number };

export interface HostTableOptions {
  source: 'file' | 'adult';
  data: OptimizedHostsData;
  initialLimit?: number;
}

export function initHostTable(slot: HTMLElement | null, opts: HostTableOptions): void {
  if (!slot) return;
  const { source, data } = opts;
  const initialLimit = opts.initialLimit ?? 60;
  const services = data.services;
  const serviceIndex = new Map<ServiceId, number>(services.map((s, i) => [s, i]));

  const STORAGE_KEY = `host-table:${source}`;
  let stored: { sort?: Sort; expanded?: boolean } = {};
  try {
    stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? '{}') as typeof stored;
  } catch {
    /* storage unavailable or malformed */
  }
  const storedSort: Sort =
    stored.sort &&
    (stored.sort.key === 'host' || (services as string[]).includes(stored.sort.key)) &&
    (stored.sort.dir === 'asc' || stored.sort.dir === 'desc')
      ? stored.sort
      : { key: 'host', dir: 'asc' };
  const saveState = (): void => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ sort: state.sort, expanded: state.expanded })
      );
    } catch {
      /* storage unavailable */
    }
  };

  let ageConfirmed = false;
  if (source === 'adult') {
    try {
      ageConfirmed = window.sessionStorage.getItem('adult-age-ok') === '1';
    } catch {
      /* storage unavailable */
    }
  }
  const gated = source === 'adult' && !ageConfirmed;

  const entries: HostEntry[] = Object.entries(data.supported).map(([host, mask]) => ({
    host,
    lower: normalizeText(host),
    norm: normalizeHostname(host),
    mask,
  }));
  const hostCount = entries.length;
  const label =
    source === 'adult' ? 'Adult hosts table' : `File hosts table (${hostCount} hosts)`;
  const placeholder =
    source === 'adult'
      ? 'Search adult hosts or paste a URL…'
      : `Search ${hostCount} hosts or paste a URL…`;

  // Search text is mirrored to the URL so a filtered view can be shared or
  // reloaded. File and adult tables use distinct params (?q= and ?aq=).
  const QUERY_PARAM = source === 'adult' ? 'aq' : 'q';

  const state: { query: string; sort: Sort; expanded: boolean } = {
    query: new URLSearchParams(window.location.search).get(QUERY_PARAM) ?? '',
    sort: storedSort,
    expanded: stored.expanded === true,
  };

  function syncQuery(): void {
    const params = new URLSearchParams(window.location.search);
    const term = state.query.trim();
    if (term) params.set(QUERY_PARAM, term);
    else params.delete(QUERY_PARAM);
    const query = params.toString();
    const hash = window.location.hash;
    try {
      window.history.replaceState(null, '', query ? `?${query}${hash}` : `${window.location.pathname}${hash}`);
    } catch {
      /* Safari throttles history updates; the filter still works. */
    }
  }

  // ---- static shell (built once; only thead/tbody/counter repaint) ----
  slot.innerHTML = `
<div class="space-y-4">
  <div class="-mx-4 sticky top-14 z-20 flex flex-col items-center gap-3 bg-muted/95 px-4 py-2 backdrop-blur-sm sm:static sm:mx-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
    <div class="relative w-full max-w-md">
      ${icon('search', 'pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground')}
      <input type="search" id="${source}-host-search" name="${source}-host-search"
        class="flex h-11 w-full rounded-md border border-input bg-background px-3 py-1 pl-8 pr-8 text-sm shadow-none sm:h-9 transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1"
        placeholder="${esc(placeholder)}" aria-label="${esc(label)}" aria-controls="${source}-hosts-region" enterkeyhint="search">
      <button type="button" data-clear aria-label="Clear search" style="display: none"
        class="absolute right-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground sm:right-1.5 sm:h-6 sm:w-6">
        ${icon('x', 'h-3.5 w-3.5')}
      </button>
    </div>
    <p data-counter aria-live="polite"
      class="mx-auto w-fit rounded-full border border-border bg-card px-3 py-0.5 text-center text-xs text-muted-foreground tabular-nums"></p>
    <div class="flex items-center gap-2 text-xs text-muted-foreground sm:hidden">
      <label class="flex items-center gap-2">
        <span>Sort by</span>
        <select data-mobile-sort aria-label="Sort hosts by"
          class="h-9 rounded-md border border-input bg-background px-2 pr-7 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1">
          <option value="host">Host</option>
          ${services.map((s) => `<option value="${esc(s)}">${esc(SERVICES[s].name)}</option>`).join('')}
        </select>
      </label>
      <button type="button" data-mobile-dir aria-label="Sort ascending"
        class="inline-flex h-9 w-9 items-center justify-center rounded-md border border-input bg-background text-foreground hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1">↑</button>
    </div>
  </div>
  <div class="relative">
    <div id="${source}-hosts-region" data-host-surface="${source}" role="region" aria-label="${esc(label)}"
      class="relative z-0 hidden overflow-x-auto rounded-lg border border-border bg-card sm:block${gated ? ' blur-sm' : ''}"
      ${gated ? 'inert aria-hidden="true"' : ''}>
      <div aria-hidden="true" class="pointer-events-none absolute inset-y-0 right-0 z-30 w-8 bg-gradient-to-l from-card to-transparent md:hidden"></div>
      <table class="w-full min-w-max text-sm tabular-nums" aria-label="${esc(label)}">
        <caption class="sr-only">${esc(label)}</caption>
        <thead></thead><tbody></tbody>
      </table>
    </div>
    <div data-host-surface="${source}" data-mobile-list role="region" aria-label="${esc(label)}"
      class="space-y-2 sm:hidden${gated ? ' blur-sm' : ''}"
      ${gated ? 'inert aria-hidden="true"' : ''}></div>
    ${gated ? `
    <div data-age-gate class="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-lg bg-background/75 px-4 text-center backdrop-blur-sm"
      role="group" aria-label="Age confirmation">
      <p class="text-sm font-medium text-foreground">Confirm you are 18 or older to view these hosts.</p>
      <button type="button" data-age-confirm
        class="inline-flex min-h-11 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium sm:min-h-9 text-primary-foreground hover:opacity-90">I am 18 or older</button>
    </div>` : ''}
  </div>
  <div data-bottom class="flex flex-col items-center gap-4"></div>
  <ul class="mx-auto grid w-fit grid-cols-1 justify-items-start gap-x-6 gap-y-2 text-xs text-muted-foreground sm:flex sm:flex-wrap sm:items-center sm:justify-center"
    aria-label="Host support legend">
    ${legendItem('Supported', icon('check', 'h-3.5 w-3.5'), 'bg-success-muted text-success')}
    ${legendItem('Not supported', '<span class="text-xs font-semibold">-</span>', 'bg-muted text-muted-foreground')}
    ${legendItem('Click a checkmark to open live status', icon('external-link', 'h-3.5 w-3.5'), 'bg-accent text-muted-foreground')}
  </ul>
</div>`;

  const input = slot.querySelector<HTMLInputElement>(`#${source}-host-search`)!;
  const clearBtn = slot.querySelector<HTMLButtonElement>('[data-clear]')!;
  const counter = slot.querySelector<HTMLElement>('[data-counter]')!;
  const thead = slot.querySelector('thead')!;
  const tbody = slot.querySelector('tbody')!;
  const bottom = slot.querySelector<HTMLElement>('[data-bottom]')!;
  const mobileList = slot.querySelector<HTMLElement>('[data-mobile-list]')!;
  const mobileSort = slot.querySelector<HTMLSelectElement>('[data-mobile-sort]')!;
  const mobileDir = slot.querySelector<HTMLButtonElement>('[data-mobile-dir]')!;

  // Phones render compact expandable cards; tablet/desktop keep the matrix.
  const mobileMql = window.matchMedia('(max-width: 639px)');
  let isMobile = mobileMql.matches;
  mobileMql.addEventListener('change', () => {
    isMobile = mobileMql.matches;
    render();
  });

  // ---- interactions (delegated) ----
  if (state.query) {
    input.value = state.query;
    clearBtn.style.display = 'inline-flex';
  }
  mobileSort.addEventListener('change', () => {
    state.sort = { key: mobileSort.value as SortKey, dir: 'asc' };
    saveState();
    render();
  });
  mobileDir.addEventListener('click', () => {
    state.sort = { ...state.sort, dir: state.sort.dir === 'asc' ? 'desc' : 'asc' };
    saveState();
    render();
  });
  let rafId = 0;
  input.addEventListener('input', () => {
    state.query = input.value;
    clearBtn.style.display = state.query ? 'inline-flex' : 'none';
    syncQuery();
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(render);
  });
  slot.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    if (target?.closest?.('[data-clear]')) {
      input.value = '';
      state.query = '';
      clearBtn.style.display = 'none';
      syncQuery();
      render();
    } else if (target?.closest?.<HTMLElement>('[data-suggest]')) {
      const host = target.closest<HTMLElement>('[data-suggest]')!.dataset.suggest ?? '';
      input.value = host;
      state.query = host;
      clearBtn.style.display = 'inline-flex';
      syncQuery();
      render();
    } else if (target?.closest?.('[data-load-all]')) {
      state.expanded = true;
      saveState();
      render();
    } else if (target?.closest?.('[data-age-confirm]')) {
      try {
        window.sessionStorage.setItem('adult-age-ok', '1');
      } catch {
        /* storage unavailable */
      }
      for (const surface of slot.querySelectorAll<HTMLElement>('[data-host-surface]')) {
        surface.classList.remove('blur-sm');
        surface.inert = false;
        surface.removeAttribute('aria-hidden');
      }
      slot.querySelector('[data-age-gate]')?.remove();
    } else {
      const btn = target?.closest?.<HTMLElement>('[data-sort]');
      const key = btn?.dataset.sort as SortKey | undefined;
      if (key) {
        state.sort =
          state.sort.key === key
            ? { key, dir: state.sort.dir === 'asc' ? 'desc' : 'asc' }
            : { key, dir: 'asc' };
        saveState();
        render();
      }
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!input.value) {
      input.blur();
      return;
    }
    e.preventDefault();
    input.value = '';
    state.query = '';
    clearBtn.style.display = 'none';
    syncQuery();
    render();
  });
  if (source === 'file') {
    document.addEventListener('keydown', (e) => {
      const typing = (e.target as Element | null)?.closest?.('input, textarea, select, [contenteditable]');
      if (typing) return;
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        input.focus();
        input.select();
      } else if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        input.focus();
        input.select();
      }
    });
  }

  // ---- rendering ----
  let highlightTerm = '';
  let autoOpenHosts = new Set<string>();
  function highlightHost(host: string): string {
    if (!highlightTerm) return esc(host);
    const escapedTerm = highlightTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(${escapedTerm})`, 'gi');
    const needle = highlightTerm.toLocaleLowerCase();
    return host
      .split(re)
      .map((part) =>
        part.toLocaleLowerCase() === needle
          ? `<mark class="rounded-sm bg-warning-muted px-0.5 text-foreground">${esc(part)}</mark>`
          : esc(part)
      )
      .join('');
  }

  function sortTh(labelText: string, key: SortKey, sticky: boolean, extra = ''): string {
    const active = state.sort.key === key;
    const ariaSort = active ? (state.sort.dir === 'asc' ? 'ascending' : 'descending') : 'none';
    const arrow = active ? (state.sort.dir === 'asc' ? '↑' : '↓') : '↕';
    return `<th scope="col" aria-sort="${ariaSort}" class="${[
      'px-3 py-2 text-left text-xs font-medium text-muted-foreground',
      extra,
      sticky ? 'sticky left-0 z-20 bg-muted border-r border-border' : '',
    ]
      .filter(Boolean)
      .join(' ')}">
      <button type="button" data-sort="${key}" class="${[
        'inline-flex items-center gap-1 rounded text-xs hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring',
        active ? 'text-foreground' : '',
      ]
        .filter(Boolean)
        .join(' ')}">${esc(labelText)}<span class="select-none${active ? '' : ' text-muted-foreground/40'}" aria-hidden="true">${arrow}</span></button>
    </th>`;
  }

  function rowHtml(entry: HostEntry): string {
    const cells = services
      .map((service, idx) => {
        const name = SERVICES[service].name;
        const supported = (entry.mask & (1 << idx)) !== 0;
        const url = SERVICES[service].statusPage;
        if (!supported) {
          return `<td class="px-2 py-2 text-center text-muted-foreground select-none" data-supported="false"
            aria-label="${esc(entry.host)} not supported by ${esc(name)}">-</td>`;
        }
        const check = icon('check', 'h-4 w-4');
        return url
          ? `<td class="px-2 py-2 text-center" data-supported="true"><a href="${esc(url)}" target="_blank" rel="noopener noreferrer"
              class="inline-flex h-11 w-11 items-center justify-center rounded-md text-success sm:h-7 sm:w-7 transition-colors hover:bg-success-muted hover:text-success focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              aria-label="${esc(entry.host)} supported by ${esc(name)}. Open status page" title="Check live status for ${esc(name)}">${check}</a></td>`
          : `<td class="px-2 py-2 text-center" data-supported="true">${icon('check', 'mx-auto h-4 w-4 text-success', `${entry.host} supported by ${name}`)}</td>`;
      })
      .join('');
    return `<tr class="group border-b border-border/40 last:border-0 transition-colors hover:bg-muted/30">
      <th scope="row" class="sticky left-0 z-10 bg-card px-3 py-2 text-left font-normal text-foreground border-r border-border transition-colors group-hover:bg-muted/30">${highlightHost(entry.host)}</th>
      ${cells}
    </tr>`;
  }

  function mobileCardHtml(entry: HostEntry): string {
    const supported = services.filter((_, idx) => (entry.mask & (1 << idx)) !== 0);
    const chips = supported
      .map((service) => {
        const name = SERVICES[service].name;
        const url = SERVICES[service].statusPage;
        const content = `${icon('check', 'h-3 w-3 shrink-0')}${esc(name)}`;
        return url
          ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 rounded-md border border-transparent bg-success-muted px-2 py-1 text-2xs font-medium text-success focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1">${content}</a>`
          : `<span class="inline-flex items-center gap-1 rounded-md border border-transparent bg-success-muted px-2 py-1 text-2xs font-medium text-success">${content}</span>`;
      })
      .join('');
    const count = supported.length;
    return `<details class="group rounded-lg border border-border bg-card"${autoOpenHosts.has(entry.host) ? ' open' : ''}>
      <summary class="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-3 [&::-webkit-details-marker]:hidden">
        <span class="min-w-0 truncate text-sm font-medium text-foreground">${highlightHost(entry.host)}</span>
        <span class="flex shrink-0 items-center gap-1 text-2xs tabular-nums text-muted-foreground">${count} service${count === 1 ? '' : 's'}
          ${icon('chevron-down', 'h-4 w-4 transition-transform group-open:rotate-180')}</span>
      </summary>
      <div class="flex flex-wrap gap-1.5 border-t border-border p-3">${chips || '<span class="text-xs text-muted-foreground">No services listed</span>'}</div>
    </details>`;
  }

  function render(): void {
    // Filter (fuzzy URL match > substring), preserving the current sort order.
    const term = state.query.trim();
    let extracted: string | null = null;
    let filtered: HostEntry[];
    if (!term) {
      filtered = sorted(entries);
    } else {
      extracted = extractHostnameFromURL(term);
      if (extracted) {
        const needle = normalizeHostname(extracted);
        filtered = sorted(entries)
          .map((entry) => ({ entry, score: similarityScore(entry.norm, needle) }))
          .filter((m) => m.score >= 60)
          .sort((a, b) => b.score - a.score)
          .map((m) => m.entry);
      } else {
        const needle = normalizeText(term);
        filtered = sorted(entries).filter((entry) => entry.lower.includes(needle));
      }
    }
    highlightTerm = term && !extracted ? term : '';

    const showAll = state.expanded || term !== '';
    const visible = showAll ? filtered : filtered.slice(0, initialLimit);

    // On mobile, expand exact matches, or the closest match when none is exact.
    autoOpenHosts = new Set<string>();
    if (term && filtered.length > 0) {
      const needle = normalizeText(term);
      const exact = filtered.filter((entry) => normalizeText(entry.host) === needle);
      if (exact.length > 0) {
        for (const entry of exact) autoOpenHosts.add(entry.host);
      } else {
        let best = filtered[0]!;
        let bestScore = similarityScore(best.lower, needle);
        for (const entry of filtered) {
          const score = similarityScore(entry.lower, needle);
          if (score > bestScore) {
            best = entry;
            bestScore = score;
          }
        }
        autoOpenHosts.add(best.host);
      }
    }

    counter.textContent = term !== ''
      ? `${filtered.length} of ${hostCount} host${filtered.length === 1 ? '' : 's'}`
      : `${hostCount} host${hostCount === 1 ? '' : 's'} · ${services.length} services`;

    thead.innerHTML = `<tr class="border-b border-border bg-muted/40">
      ${sortTh('Host', 'host', true)}
      ${services.map((s) => sortTh(SERVICES[s].name, s, false, 'text-center')).join('')}
    </tr>`;

    let emptyMessage = `<p class="px-4 py-16 text-center text-sm text-muted-foreground">No hosts match your search.</p>`;
    if (visible.length === 0) {
      let suggestions: HostEntry[] = [];
      if (term) {
        const needle = normalizeText(term);
        suggestions = entries
          .map((entry) => ({ entry, score: similarityScore(entry.lower, needle) }))
          .sort((a, b) => b.score - a.score)
          .slice(0, 5)
          .filter((m) => m.score > 20)
          .map((m) => m.entry);
      }
      if (suggestions.length > 0) {
        emptyMessage = `<div class="px-4 py-12 text-center text-sm text-muted-foreground">
          <p>No hosts match your search. Did you mean:</p>
          <div class="mt-3 flex flex-wrap justify-center gap-2">${suggestions
            .map(
              (entry) =>
                `<button type="button" data-suggest="${esc(entry.host)}" class="rounded-md border border-input bg-background px-2.5 py-1.5 text-xs font-medium hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1">${esc(entry.host)}</button>`
            )
            .join('')}</div>
        </div>`;
      }
    }

    if (isMobile) {
      tbody.innerHTML = '';
      mobileList.innerHTML =
        visible.length === 0 ? emptyMessage : visible.map(mobileCardHtml).join('');
    } else {
      mobileList.innerHTML = '';
      tbody.innerHTML =
        visible.length === 0
          ? `<tr><td colspan="${services.length + 1}">${emptyMessage}</td></tr>`
          : visible.map(rowHtml).join('');
    }

    mobileSort.value = state.sort.key;
    mobileDir.textContent = state.sort.dir === 'asc' ? '↑' : '↓';
    mobileDir.setAttribute('aria-label', state.sort.dir === 'asc' ? 'Sort ascending' : 'Sort descending');
    bottom.innerHTML =
      !showAll && filtered.length > initialLimit
        ? `<button type="button" data-load-all
            class="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">Load all ${filtered.length} hosts</button>`
        : '';
  }

  function sorted(list: HostEntry[]): HostEntry[] {
    const { key, dir } = state.sort;
    if (key === 'host') return dir === 'asc' ? list : list.slice().reverse();
    const bit = 1 << (serviceIndex.get(key) ?? 0);
    return list.slice().sort((a, b) => {
      const diff = ((a.mask & bit) !== 0 ? 1 : 0) - ((b.mask & bit) !== 0 ? 1 : 0);
      return dir === 'asc' ? diff : -diff;
    });
  }

  render();

  // Re-align the hash target after the initial query filter changes the layout.
  if (state.query && window.location.hash === `#${slot.closest('section')?.id}`) {
    requestAnimationFrame(() => slot.scrollIntoView({ block: 'start' }));
  }
}

function legendItem(labelText: string, symbol: string, symbolClasses: string): string {
  return `<li class="inline-flex items-center gap-2"><span class="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${symbolClasses}">${symbol}</span>${esc(labelText)}</li>`;
}
