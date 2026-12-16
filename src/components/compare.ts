// Two-service side-by-side host comparison.
//
// Reads `?compare=&with=` query params on mount and dispatches URL updates on
// change. The whole UI is built from scratch into the `[data-mount]` slot.

import { esc, icon, th } from '../dom.ts';
import { SERVICES, type ServiceId } from '../data/services.ts';
import type { OptimizedHostsData } from '../types.ts';

type Selection =
  | { kind: 'incomplete' }
  | { kind: 'same'; service: ServiceId }
  | { kind: 'pair'; a: ServiceId; b: ServiceId };
type Pair = Extract<Selection, { kind: 'pair' }>;

type RowStatus = 'both' | 'a-only' | 'b-only' | 'neither';

export function initServiceComparison(slot: HTMLElement | null, data: OptimizedHostsData): void {
  if (!slot) return;
  const services = data.services;
  const serviceIndex = new Map<ServiceId, number>(services.map((s, i) => [s, i]));
  const hosts = Object.entries(data.supported);

  let a: ServiceId | '' = readSelection('compare');
  let b: ServiceId | '' = readSelection('with');
  let diffOnly = new URLSearchParams(window.location.search).get('diff') === '1';

  function readSelection(param: string): ServiceId | '' {
    const value = new URLSearchParams(window.location.search).get(param);
    return value !== null && (services as string[]).includes(value) ? (value as ServiceId) : '';
  }

  function selection(): Selection {
    if (a === '' || b === '') return { kind: 'incomplete' };
    if (a === b) return { kind: 'same', service: a };
    return { kind: 'pair', a, b };
  }

  slot.innerHTML = `
<div class="@container space-y-6 pb-4 sm:pb-6">
  <div class="mx-auto grid max-w-3xl grid-cols-1 gap-4 @md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] @md:items-end">
    <div>
      <label for="compare-first" class="mb-1.5 block text-center text-xs font-medium text-muted-foreground">First service</label>
      ${selectHtml('compare-first', 'First service', services, a)}
    </div>
    <button type="button" data-swap aria-label="Swap services" title="Swap services"
      class="inline-flex h-11 w-11 items-center justify-center justify-self-center rounded-md border border-input bg-background text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 sm:h-9 sm:w-9">
      ${icon('rotate-ccw', 'h-4 w-4')}
    </button>
    <div>
      <label for="compare-second" class="mb-1.5 block text-center text-xs font-medium text-muted-foreground">Second service</label>
      ${selectHtml('compare-second', 'Second service', services, b)}
    </div>
  </div>
  <div class="mx-auto flex max-w-3xl flex-col items-center gap-3">
    <p data-status aria-live="polite" class="min-w-0 text-center text-xs text-muted-foreground"></p>
    <div class="flex flex-wrap items-center justify-center gap-2">
      <label data-diff-toggle class="inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-input bg-background px-3 text-xs font-medium sm:h-8 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring has-[:focus-visible]:ring-offset-1">
        <input type="checkbox" data-diff class="h-3.5 w-3.5 accent-primary"${diffOnly ? ' checked' : ''}>
        Differences only
      </label>
      <button type="button" data-copy
        class="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-input bg-background px-3 text-xs font-medium sm:h-8 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1">
        ${icon('external-link', 'h-3.5 w-3.5')}<span data-copy-label>Copy link</span></button>
      <button type="button" data-reset
        class="inline-flex h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-input bg-background px-3 text-xs font-medium sm:h-8 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1">
        ${icon('rotate-ccw', 'h-3.5 w-3.5')}Reset</button>
    </div>
  </div>
  <div data-body></div>
</div>`;

  const statusText = slot.querySelector<HTMLElement>('[data-status]')!;
  const resetBtn = slot.querySelector<HTMLButtonElement>('[data-reset]')!;
  const diffToggle = slot.querySelector<HTMLElement>('[data-diff-toggle]')!;
  const diffInput = slot.querySelector<HTMLInputElement>('[data-diff]')!;
  const copyBtn = slot.querySelector<HTMLButtonElement>('[data-copy]')!;
  const copyLabel = slot.querySelector<HTMLElement>('[data-copy-label]')!;
  const firstSelect = slot.querySelector<HTMLSelectElement>('#compare-first')!;
  const secondSelect = slot.querySelector<HTMLSelectElement>('#compare-second')!;
  const body = slot.querySelector<HTMLElement>('[data-body]')!;

  slot.addEventListener('change', (e) => {
    const sel = e.target as HTMLSelectElement | null;
    if (!sel) return;
    const value = sel.value as ServiceId | '';
    if (sel.id === 'compare-first') a = value;
    else if (sel.id === 'compare-second') b = value;
    else return;
    syncUrl();
    render();
  });
  resetBtn.addEventListener('click', () => {
    a = '';
    b = '';
    syncUrl();
    render();
  });
  diffInput.addEventListener('change', () => {
    diffOnly = diffInput.checked;
    syncUrl();
    render();
  });
  slot.querySelector('[data-swap]')!.addEventListener('click', () => {
    [a, b] = [b, a];
    firstSelect.value = a;
    secondSelect.value = b;
    syncUrl();
    render();
  });
  copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      copyLabel.textContent = 'Copied!';
    } catch {
      copyLabel.textContent = 'Copy failed';
    }
    setTimeout(() => {
      copyLabel.textContent = 'Copy link';
    }, 1500);
  });
  // Back/forward navigation restores the selection from the URL.
  window.addEventListener('popstate', () => {
    a = readSelection('compare');
    b = readSelection('with');
    diffOnly = new URLSearchParams(window.location.search).get('diff') === '1';
    diffInput.checked = diffOnly;
    const first = slot.querySelector<HTMLSelectElement>('#compare-first');
    const second = slot.querySelector<HTMLSelectElement>('#compare-second');
    if (first) first.value = a;
    if (second) second.value = b;
    render();
  });

  function render(): void {
    const sel = selection();
    const comparing = (x: ServiceId, y: ServiceId): string =>
      `Comparing <span class="font-medium text-foreground">${esc(SERVICES[x].name)}</span> with <span class="font-medium text-foreground">${esc(SERVICES[y].name)}</span> · <span class="tabular-nums">${hosts.length} hosts analyzed</span>`;

    resetBtn.style.display = a !== '' || b !== '' ? '' : 'none';
    copyBtn.style.display = sel.kind === 'pair' ? '' : 'none';
    diffToggle.style.display = sel.kind === 'pair' ? '' : 'none';

    switch (sel.kind) {
      case 'incomplete':
        statusText.textContent = '';
        body.innerHTML =
          '<div class="flex items-center justify-center rounded-lg border border-dashed border-border px-6 py-8 text-center text-sm text-muted-foreground">Choose two services above to compare their host lists.</div>';
        return;
      case 'same':
        statusText.innerHTML = comparing(sel.service, sel.service);
        body.innerHTML = warningAlert('Pick two different services.');
        return;
      case 'pair': {
        statusText.innerHTML = comparing(sel.a, sel.b);
        const rows = hosts.map(([host, mask]) => ({
          host,
          a: (mask & (1 << serviceIndex.get(sel.a)!)) !== 0,
          b: (mask & (1 << serviceIndex.get(sel.b)!)) !== 0,
        }));
        const count = (f: (r: (typeof rows)[number]) => boolean) => rows.filter(f).length;
        const visibleRows = diffOnly ? rows.filter((r) => r.a !== r.b) : rows;
        body.innerHTML = `
<div class="grid grid-cols-1 gap-3 pb-4 @xl:grid-cols-3">
  ${statCard('Both', count((r) => r.a && r.b), 'border-success/30 bg-success-muted/40')}
  ${statCard(`${SERVICES[sel.a].name} only`, count((r) => r.a && !r.b), 'border-info/30 bg-info-muted/40')}
  ${statCard(`${SERVICES[sel.b].name} only`, count((r) => !r.a && r.b), 'border-warning/30 bg-warning-muted/40')}
</div>
<div class="overflow-x-auto rounded-lg border border-border">
  <table class="w-full min-w-max text-sm tabular-nums" aria-label="Comparing ${esc(SERVICES[sel.a].name)} and ${esc(SERVICES[sel.b].name)}">
    <caption class="sr-only">Comparing ${esc(SERVICES[sel.a].name)} and ${esc(SERVICES[sel.b].name)}</caption>
    <thead><tr class="border-b border-border bg-muted/40">
      ${th('Host', 'sticky left-0 z-20 border-r border-border bg-muted')}
      ${th(SERVICES[sel.a].name, 'text-center')}
      ${th(SERVICES[sel.b].name, 'text-center')}
      ${th('Status')}
    </tr></thead>
    <tbody>${
      visibleRows.length > 0
        ? visibleRows.map((r) => rowHtml(r, sel)).join('')
        : `<tr><td colspan="4" class="px-4 py-10 text-center text-sm text-muted-foreground">No differences: both services cover the same hosts.</td></tr>`
    }</tbody>
  </table>
</div>`;
      }
    }
  }

  function rowHtml(row: { host: string; a: boolean; b: boolean }, sel: Pair): string {
    const status: RowStatus =
      row.a && row.b ? 'both' : row.a ? 'a-only' : row.b ? 'b-only' : 'neither';
    return `<tr class="group border-b border-border/50 last:border-0 transition-colors hover:bg-muted/30">
      <th scope="row" class="sticky left-0 z-10 border-r border-border bg-background px-3 py-1.5 text-left font-normal transition-colors group-hover:bg-muted/30">${esc(row.host)}</th>
      ${cellHtml(row.a, sel.a, row.host)}
      ${cellHtml(row.b, sel.b, row.host)}
      <td class="px-3 py-1.5">${badgeHtml(status, sel)}</td>
    </tr>`;
  }

  function syncUrl(): void {
    const params = new URLSearchParams(window.location.search);
    if (a) params.set('compare', a);
    else params.delete('compare');
    if (b) params.set('with', b);
    else params.delete('with');
    if (diffOnly) params.set('diff', '1');
    else params.delete('diff');
    const query = params.toString();
    const hash = window.location.hash;
    try {
      window.history.replaceState(
        null,
        '',
        query ? `?${query}${hash}` : `${window.location.pathname}${hash}`
      );
    } catch {
      /* history updates can be throttled (Safari); comparison still works. */
    }
  }

  render();
}

function selectHtml(id: string, label: string, services: ServiceId[], value: ServiceId | ''): string {
  return `<div class="relative">
    <select id="${id}" aria-label="${esc(label)}"
      class="flex h-11 w-full appearance-none rounded-md border border-input bg-background px-3 py-1 pr-8 text-sm shadow-none sm:h-9 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50">
      <option value="">Choose a service…</option>
      ${services
        .map((s) => `<option value="${esc(s)}"${s === value ? ' selected' : ''}>${esc(SERVICES[s].name)}</option>`)
        .join('')}
    </select>
    ${icon('chevron-down', 'pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground')}
  </div>`;
}

function statCard(label: string, value: number, classes: string): string {
  return `<div class="rounded-md border p-3 ${classes}">
    <p class="text-2xs font-semibold text-muted-foreground">${esc(label)}</p>
    <p class="mt-1 text-2xl font-semibold tabular-nums">${value}</p>
  </div>`;
}

function cellHtml(supported: boolean, service: ServiceId, host: string): string {
  const name = SERVICES[service].name;
  const check = icon('check', 'h-4 w-4');
  if (!supported) {
    return `<td class="px-3 py-1.5 text-center">${icon('x', 'mx-auto h-4 w-4 text-muted-foreground', `${host} not supported by ${name}`)}</td>`;
  }
  const url = SERVICES[service].statusPage;
  return url
    ? `<td class="px-3 py-1.5 text-center"><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(host)} supported by ${esc(name)}. Open status page"
        class="inline-flex items-center text-success hover:text-success/80">${check}</a></td>`
    : `<td class="px-3 py-1.5 text-center">${icon('check', 'mx-auto h-4 w-4 text-success', `${host} supported by ${name}`)}</td>`;
}

function badgeHtml(status: RowStatus, sel: Pair): string {
  const badge = {
    both: { label: 'Both', cls: 'border-transparent bg-success-muted text-success' },
    'a-only': { label: `${SERVICES[sel.a].name} only`, cls: 'border-transparent bg-info-muted text-info' },
    'b-only': { label: `${SERVICES[sel.b].name} only`, cls: 'border-transparent bg-warning-muted text-warning' },
    neither: { label: 'Neither', cls: 'border-transparent bg-muted text-muted-foreground' },
  }[status];
  return `<span class="inline-flex items-center rounded-md border px-2 py-0.5 text-2xs font-medium ${badge.cls}">${esc(badge.label)}</span>`;
}

function warningAlert(message: string): string {
  return `<div role="alert" class="flex items-start gap-3 rounded-md border border-warning/40 bg-warning-muted/70 px-4 py-3 text-sm leading-relaxed text-foreground">
    ${icon('alert-triangle', 'h-5 w-5 shrink-0 text-warning')}
    <div class="min-w-0 flex-1">${esc(message)}</div>
  </div>`;
}
