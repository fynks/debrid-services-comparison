// Host-support matrix table. Search supports substring + URL/hostname fuzzy
// matching; columns are sortable; the first column stays sticky during
// horizontal scroll; "Load all" lazy-rows beyond the initial limit when not
// searching. The adult variant starts blurred behind an age gate.

import { esc, icon, lsGet, lsSet, qs, ssGet, ssSet, supportCell } from '../dom.ts';
import { extractHostnameFromURL, normalizeHostname, normalizeText, similarityScore } from '../search.ts';
import { SERVICES, isServiceId, type ServiceId } from '../data/services.ts';
import type { OptimizedHostsData } from '../types.ts';

type SortKey = 'host' | ServiceId;
type Sort = { key: SortKey; dir: 'asc' | 'desc' };
type HostEntry = { host: string; lower: string; norm: string; mask: number };

export interface HostTableOptions {
  source: 'file' | 'adult';
  data: OptimizedHostsData;
  initialLimit?: number;
}

function parseSort(value: unknown): Sort {
  if (typeof value === 'object' && value !== null) {
    const { key, dir } = value as { key?: unknown; dir?: unknown };
    if ((key === 'host' || isServiceId(key as string | null)) && (dir === 'asc' || dir === 'desc')) {
      return { key: key as SortKey, dir };
    }
  }
  return { key: 'host', dir: 'asc' };
}

export function initHostTable(slot: HTMLElement | null, opts: HostTableOptions): void {
  if (!slot) return;
  const { source, data } = opts;
  const initialLimit = opts.initialLimit ?? 60;
  const services = data.services;
  const serviceIndex = new Map<ServiceId, number>(services.map((s, i) => [s, i]));

  const STORAGE_KEY = `host-table:${source}`;
  let stored: { sort?: unknown; expanded?: unknown } = {};
  try {
    const parsed: unknown = JSON.parse(lsGet(STORAGE_KEY) ?? '{}');
    if (typeof parsed === 'object' && parsed !== null) stored = parsed as typeof stored;
  } catch {
    /* malformed state; defaults apply */
  }

  const gated = source === 'adult' && ssGet('adult-age-ok') !== '1';
  const entries: HostEntry[] = Object.entries(data.supported).map(([host, mask]) => ({
    host,
    lower: normalizeText(host),
    norm: normalizeHostname(host),
    mask,
  }));
  const hostCount = entries.length;
  const label = source === 'adult' ? 'Adult hosts table' : `File hosts table (${hostCount} hosts)`;
  const placeholder = source === 'adult' ? 'Search adult hosts or paste a URL…' : `Search ${hostCount} hosts or paste a URL…`;
  const QUERY_PARAM = source === 'adult' ? 'aq' : 'q';

  const state: { query: string; sort: Sort; expanded: boolean } = {
    query: new URLSearchParams(window.location.search).get(QUERY_PARAM) ?? '',
    sort: parseSort(stored.sort),
    expanded: stored.expanded === true,
  };
  const saveState = (): void => lsSet(STORAGE_KEY, JSON.stringify({ sort: state.sort, expanded: state.expanded }));

  function syncQuery(): void {
    const params = new URLSearchParams(window.location.search);
    const term = state.query.trim();
    if (term) params.set(QUERY_PARAM, term);
    else params.delete(QUERY_PARAM);
    const q = params.toString();
    try {
      window.history.replaceState(null, '', q ? `?${q}${window.location.hash}` : `${window.location.pathname}${window.location.hash}`);
    } catch {
      /* Safari throttles history updates; the filter still works. */
    }
  }

  // ---- static shell (built once; only thead/tbody/counter repaint) ----
  slot.innerHTML = `<div class="space-y-4">
    <div class="flex flex-col items-center gap-3">
      <div class="relative w-full max-w-md">
        ${icon('search', 'pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground')}
        <input type="search" id="${source}-host-search" name="${source}-host-search"
          class="field pl-8 pr-8 transition-colors placeholder:text-muted-foreground"
          placeholder="${esc(placeholder)}" aria-label="${esc(label)}" aria-controls="${source}-hosts-region" enterkeyhint="search">
        <button type="button" data-act="clear" aria-label="Clear search" style="display: none"
          class="absolute right-0 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded text-muted-foreground hover:bg-muted hover:text-foreground sm:right-1.5 sm:h-6 sm:w-6">
          ${icon('x', 'h-3.5 w-3.5')}
        </button>
      </div>
      <p data-counter aria-live="polite" class="mx-auto w-fit rounded-full border border-border bg-card px-3 py-0.5 text-center text-xs text-muted-foreground tabular-nums"></p>
    </div>
    <div class="relative">
      <div id="${source}-hosts-region" data-host-surface role="region" aria-label="${esc(label)}"
        class="tbl-wrap relative z-0 hidden bg-card sm:block${gated ? ' blur-sm' : ''}"${gated ? ' inert aria-hidden="true"' : ''}>
        <div aria-hidden="true" class="pointer-events-none absolute inset-y-0 right-0 z-30 w-8 bg-gradient-to-l from-card to-transparent md:hidden"></div>
        <table class="data-table dense" aria-label="${esc(label)}">
          <caption class="sr-only">${esc(label)}</caption>
          <thead></thead><tbody></tbody>
        </table>
      </div>
      <div data-host-surface data-mobile-list role="region" aria-label="${esc(label)}" class="space-y-2 sm:hidden${gated ? ' blur-sm' : ''}"${gated ? ' inert aria-hidden="true"' : ''}></div>
      ${gated ? `<div data-age-gate class="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 rounded-lg bg-background/75 px-4 text-center backdrop-blur-sm" role="group" aria-label="Age confirmation">
        <p class="text-sm font-medium text-foreground">Confirm you are 18 or older to view these hosts.</p>
        <button type="button" data-act="age" class="btn btn-primary">I am 18 or older</button>
      </div>` : ''}
    </div>
    <div data-bottom class="flex flex-col items-center gap-4"></div>
    <ul class="mx-auto grid w-fit grid-cols-1 justify-items-start gap-x-6 gap-y-2 text-xs text-muted-foreground sm:flex sm:flex-wrap sm:items-center sm:justify-center" aria-label="Host support legend">
      ${legendItem('Supported', icon('check', 'h-3.5 w-3.5'), 'bg-success-muted text-success')}
      ${legendItem('Not supported', '<span class="text-xs font-semibold">-</span>', 'bg-muted text-muted-foreground')}
      ${legendItem('Click a checkmark to open live status', icon('external-link', 'h-3.5 w-3.5'), 'bg-accent text-muted-foreground')}
    </ul>
  </div>`;

  const input = qs<HTMLInputElement>(slot, `#${source}-host-search`);
  const clearBtn = qs<HTMLButtonElement>(slot, '[data-act="clear"]');
  const counter = qs<HTMLElement>(slot, '[data-counter]');
  const thead = qs(slot, 'thead');
  const tbody = qs(slot, 'tbody');
  const bottom = qs<HTMLElement>(slot, '[data-bottom]');
  const mobileList = qs<HTMLElement>(slot, '[data-mobile-list]');

  let isMobile = window.matchMedia('(max-width: 639px)').matches;
  window.matchMedia('(max-width: 639px)').addEventListener('change', (e) => {
    isMobile = e.matches;
    render();
  });

  function setQuery(value: string): void {
    input.value = value;
    state.query = value;
    clearBtn.style.display = value ? 'inline-flex' : 'none';
    syncQuery();
    render();
  }

  if (state.query) {
    input.value = state.query;
    clearBtn.style.display = 'inline-flex';
  }
  let rafId = 0;
  input.addEventListener('input', () => {
    state.query = input.value;
    clearBtn.style.display = state.query ? 'inline-flex' : 'none';
    syncQuery();
    cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(render);
  });
  input.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!input.value) {
      input.blur();
      return;
    }
    e.preventDefault();
    setQuery('');
  });
  if (source === 'file') {
    document.addEventListener('keydown', (e) => {
      const typing = (e.target as Element | null)?.closest?.('input, textarea, select, [contenteditable]');
      if (typing || e.altKey) return;
      const k = e.key.toLowerCase();
      if ((e.key === '/' && !e.metaKey && !e.ctrlKey) || (k === 'k' && (e.metaKey || e.ctrlKey))) {
        e.preventDefault();
        input.focus();
        input.select();
      }
    });
  }

  slot.addEventListener('click', (e) => {
    const el = (e.target as Element | null)?.closest?.<HTMLElement>('[data-act]');
    if (!el) return;
    switch (el.dataset.act) {
      case 'clear':
        setQuery('');
        break;
      case 'suggest':
        setQuery(el.dataset.host ?? '');
        break;
      case 'load-all':
        state.expanded = true;
        saveState();
        render();
        break;
      case 'age': {
        ssSet('adult-age-ok', '1');
        for (const surface of slot.querySelectorAll<HTMLElement>('[data-host-surface]')) {
          surface.classList.remove('blur-sm');
          surface.inert = false;
          surface.removeAttribute('aria-hidden');
        }
        slot.querySelector('[data-age-gate]')?.remove();
        break;
      }
      case 'sort': {
        const key = el.dataset.key as SortKey | undefined;
        if (!key) break;
        state.sort =
          state.sort.key === key
            ? { key, dir: state.sort.dir === 'asc' ? 'desc' : 'asc' }
            : { key, dir: 'asc' };
        saveState();
        render();
        break;
      }
    }
  });

  // ---- rendering ----
  let highlightTerm = '';
  let autoOpenHosts = new Set<string>();

  function highlightHost(host: string): string {
    if (!highlightTerm) return esc(host);
    const escaped = highlightTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const needle = highlightTerm.toLocaleLowerCase();
    return host
      .split(new RegExp(`(${escaped})`, 'gi'))
      .map((part) =>
        part.toLocaleLowerCase() === needle
          ? `<mark class="rounded-sm bg-warning-muted px-0.5 text-foreground">${esc(part)}</mark>`
          : esc(part),
      )
      .join('');
  }

  function sortTh(labelText: string, key: SortKey, sticky: boolean): string {
    const active = state.sort.key === key;
    const ariaSort = active ? (state.sort.dir === 'asc' ? 'ascending' : 'descending') : 'none';
    const arrow = active ? (state.sort.dir === 'asc' ? '↑' : '↓') : '↕';
    return `<th scope="col" aria-sort="${ariaSort}"${sticky ? '' : ' class="center"'}><button type="button" data-act="sort" data-key="${key}" class="sort-btn${active ? ' active' : ''}">${esc(labelText)}<span class="select-none${active ? '' : ' text-muted-foreground/40'}" aria-hidden="true">${arrow}</span></button></th>`;
  }

  function rowHtml(entry: HostEntry): string {
    const cells = services
      .map((service, i) => supportCell(service, entry.host, (entry.mask & (1 << i)) !== 0))
      .join('');
    return `<tr><th scope="row" class="font-normal">${highlightHost(entry.host)}</th>${cells}</tr>`;
  }

  function chip(service: ServiceId): string {
    const name = SERVICES[service].name;
    const inner = `${icon('check', 'h-3 w-3 shrink-0')}${esc(name)}`;
    const url = SERVICES[service].statusPage;
    return url
      ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="badge badge-success">${inner}</a>`
      : `<span class="badge badge-success">${inner}</span>`;
  }

  function mobileCardHtml(entry: HostEntry): string {
    const supported = services.filter((_, i) => (entry.mask & (1 << i)) !== 0);
    const chips = supported.map(chip).join('');
    return `<details class="card card-plain group"${autoOpenHosts.has(entry.host) ? ' open' : ''}>
      <summary class="flex cursor-pointer items-center justify-between gap-2 px-3 py-3">
        <span class="min-w-0 truncate text-sm font-medium text-foreground">${highlightHost(entry.host)}</span>
        <span class="flex shrink-0 items-center gap-1 text-2xs tabular-nums text-muted-foreground">${supported.length} service${supported.length === 1 ? '' : 's'} ${icon('chevron-down', 'h-4 w-4 transition-transform group-open:rotate-180')}</span>
      </summary>
      <div class="flex flex-wrap gap-1.5 border-t border-border p-3">${chips || '<span class="text-xs text-muted-foreground">No services listed</span>'}</div>
    </details>`;
  }

  function sorted(list: HostEntry[]): HostEntry[] {
    const { key, dir } = state.sort;
    if (key === 'host') return dir === 'asc' ? list : list.slice().reverse();
    const bit = 1 << (serviceIndex.get(key) ?? 0);
    return list.slice().sort((a2, b2) => {
      const diff = ((a2.mask & bit) !== 0 ? 1 : 0) - ((b2.mask & bit) !== 0 ? 1 : 0);
      return dir === 'asc' ? diff : -diff;
    });
  }

  function render(): void {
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
          .sort((a2, b2) => b2.score - a2.score)
          .map((m) => m.entry);
      } else {
        const needle = normalizeText(term);
        filtered = sorted(entries).filter((entry) => entry.lower.includes(needle));
      }
    }
    highlightTerm = term && !extracted ? term : '';

    const showAll = state.expanded || term !== '';
    const visible = showAll ? filtered : filtered.slice(0, initialLimit);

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

    counter.textContent =
      term !== ''
        ? `${filtered.length} of ${hostCount} host${filtered.length === 1 ? '' : 's'}`
        : `${hostCount} host${hostCount === 1 ? '' : 's'} · ${services.length} services`;

    thead.innerHTML = `<tr>${sortTh('Host', 'host', true)}${services.map((s) => sortTh(SERVICES[s].name, s, false)).join('')}</tr>`;

    let emptyMessage = `<p class="px-4 py-16 text-center text-sm text-muted-foreground">No hosts match your search.</p>`;
    if (visible.length === 0 && term) {
      const needle = normalizeText(term);
      const suggestions = entries
        .map((entry) => ({ entry, score: similarityScore(entry.lower, needle) }))
        .sort((a2, b2) => b2.score - a2.score)
        .slice(0, 5)
        .filter((m) => m.score > 20)
        .map((m) => m.entry);
      if (suggestions.length > 0) {
        emptyMessage = `<div class="px-4 py-12 text-center text-sm text-muted-foreground">
          <p>No hosts match your search. Did you mean:</p>
          <div class="mt-3 flex flex-wrap justify-center gap-2">${suggestions
            .map((entry) => `<button type="button" data-act="suggest" data-host="${esc(entry.host)}" class="btn btn-outline btn-sm">${esc(entry.host)}</button>`)
            .join('')}</div>
        </div>`;
      }
    }

    if (isMobile) {
      tbody.innerHTML = '';
      mobileList.innerHTML = visible.length === 0 ? emptyMessage : visible.map(mobileCardHtml).join('');
    } else {
      mobileList.innerHTML = '';
      tbody.innerHTML =
        visible.length === 0
          ? `<tr><td colspan="${services.length + 1}">${emptyMessage}</td></tr>`
          : visible.map(rowHtml).join('');
    }

    bottom.innerHTML =
      !showAll && filtered.length > initialLimit
        ? `<button type="button" data-act="load-all" class="btn btn-outline">Load all ${filtered.length} hosts</button>`
        : '';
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
