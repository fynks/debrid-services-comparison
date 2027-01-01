// Two-service side-by-side host comparison. Selection lives in the URL
// (`?compare=&with=&diff=1`) so views are shareable and back/forward works.

import { alert, badge, esc, icon, qs, supportCell, table, th, type Tone } from '../dom.ts';
import { SERVICES, isServiceId, type ServiceId } from '../data/services.ts';
import type { OptimizedHostsData } from '../types.ts';

type Selection =
  | { kind: 'incomplete' }
  | { kind: 'same'; service: ServiceId }
  | { kind: 'pair'; a: ServiceId; b: ServiceId };
type RowStatus = 'both' | 'a-only' | 'b-only' | 'neither';

export function initServiceComparison(slot: HTMLElement | null, data: OptimizedHostsData): void {
  if (!slot) return;
  const services = data.services;
  const serviceIndex = new Map<ServiceId, number>(services.map((s, i) => [s, i]));
  const hosts = Object.entries(data.supported);

  const readSelection = (param: string): ServiceId | '' => {
    const v = new URLSearchParams(window.location.search).get(param);
    return isServiceId(v) ? v : '';
  };
  const readState = (): { a: ServiceId | ''; b: ServiceId | ''; diff: boolean } => ({
    a: readSelection('compare'),
    b: readSelection('with'),
    diff: new URLSearchParams(window.location.search).get('diff') === '1',
  });

  let { a, b, diff: diffOnly } = readState();
  const selection = (): Selection =>
    a === '' || b === '' ? { kind: 'incomplete' } : a === b ? { kind: 'same', service: a } : { kind: 'pair', a, b };

  slot.innerHTML = `<div class="@container space-y-6 pb-4 sm:pb-6">
    <div class="mx-auto grid max-w-3xl gap-4 @md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] @md:items-end">
      <div>
        <label for="compare-first" class="mb-1.5 block text-center text-xs font-medium text-muted-foreground">First service</label>
        ${selectHtml('compare-first', 'First service', services, a)}
      </div>
      <button type="button" data-swap aria-label="Swap services" title="Swap services" class="btn btn-outline btn-icon justify-self-center">${icon('rotate-ccw', 'h-4 w-4')}</button>
      <div>
        <label for="compare-second" class="mb-1.5 block text-center text-xs font-medium text-muted-foreground">Second service</label>
        ${selectHtml('compare-second', 'Second service', services, b)}
      </div>
    </div>
    <div class="mx-auto flex max-w-3xl flex-col items-center gap-3">
      <p data-status aria-live="polite" class="min-w-0 text-center text-xs text-muted-foreground"></p>
      <div class="flex flex-wrap items-center justify-center gap-2">
        <label class="btn btn-outline btn-sm cursor-pointer text-muted-foreground">
          <input type="checkbox" data-diff class="h-3.5 w-3.5 accent-primary"${diffOnly ? ' checked' : ''}> Differences only
        </label>
        <button type="button" data-copy class="btn btn-outline btn-sm">${icon('external-link', 'h-3.5 w-3.5')}<span data-copy-label>Copy link</span></button>
        <button type="button" data-reset class="btn btn-outline btn-sm">${icon('rotate-ccw', 'h-3.5 w-3.5')}Reset</button>
      </div>
    </div>
    <div data-body></div>
  </div>`;

  const statusText = qs<HTMLElement>(slot, '[data-status]');
  const resetBtn = qs<HTMLButtonElement>(slot, '[data-reset]');
  const copyBtn = qs<HTMLButtonElement>(slot, '[data-copy]');
  const copyLabel = qs<HTMLElement>(slot, '[data-copy-label]');
  const diffInput = qs<HTMLInputElement>(slot, '[data-diff]');
  const diffLabel = diffInput.closest('label');
  const firstSelect = qs<HTMLSelectElement>(slot, '#compare-first');
  const secondSelect = qs<HTMLSelectElement>(slot, '#compare-second');
  const body = qs<HTMLElement>(slot, '[data-body]');

  function syncUrl(): void {
    const params = new URLSearchParams(window.location.search);
    if (a) params.set('compare', a); else params.delete('compare');
    if (b) params.set('with', b); else params.delete('with');
    if (diffOnly) params.set('diff', '1'); else params.delete('diff');
    const q = params.toString();
    try {
      window.history.replaceState(null, '', q ? `?${q}${window.location.hash}` : `${window.location.pathname}${window.location.hash}`);
    } catch {
      /* Safari throttles history updates; the comparison still works. */
    }
  }

  function render(): void {
    const sel = selection();
    resetBtn.style.display = a !== '' || b !== '' ? '' : 'none';
    copyBtn.style.display = sel.kind === 'pair' ? '' : 'none';
    if (diffLabel) diffLabel.style.display = sel.kind === 'pair' ? '' : 'none';

    if (sel.kind === 'incomplete') {
      statusText.textContent = '';
      body.innerHTML = '<div class="empty-box">Choose two services above to compare their host lists.</div>';
      return;
    }
    const name = (s: ServiceId): string => esc(SERVICES[s].name);
    statusText.innerHTML = `Comparing <span class="font-medium text-foreground">${name(sel.kind === 'pair' ? sel.a : sel.service)}</span> with <span class="font-medium text-foreground">${name(sel.kind === 'pair' ? sel.b : sel.service)}</span> · <span class="tabular-nums">${hosts.length} hosts analyzed</span>`;
    if (sel.kind === 'same') {
      body.innerHTML = alert('warn', esc('Pick two different services.'), 'alert-triangle');
      return;
    }

    const rows = hosts.map(([host, mask]) => ({
      host,
      a: (mask & (1 << serviceIndex.get(sel.a)!)) !== 0,
      b: (mask & (1 << serviceIndex.get(sel.b)!)) !== 0,
    }));
    const count = (f: (r: (typeof rows)[number]) => boolean): number => rows.filter(f).length;
    const visible = diffOnly ? rows.filter((r) => r.a !== r.b) : rows;
    const tones: Record<RowStatus, Tone> = { both: 'success', 'a-only': 'info', 'b-only': 'warning', neither: 'muted' };
    const statusOf = (r: (typeof rows)[number]): RowStatus =>
      r.a && r.b ? 'both' : r.a ? 'a-only' : r.b ? 'b-only' : 'neither';
    const statusLabel = (s: RowStatus): string =>
      s === 'both' ? 'Both' : s === 'a-only' ? `${SERVICES[sel.a].name} only` : s === 'b-only' ? `${SERVICES[sel.b].name} only` : 'Neither';

    const bodyRows =
      visible.length > 0
        ? visible
            .map((r) => {
              const st = statusOf(r);
              return `<tr><th scope="row" class="font-normal">${esc(r.host)}</th>${supportCell(sel.a, r.host, r.a)}${supportCell(sel.b, r.host, r.b)}<td>${badge(statusLabel(st), tones[st])}</td></tr>`;
            })
            .join('')
        : `<tr><td colspan="4" class="center !py-10 text-muted-foreground">No differences: both services cover the same hosts.</td></tr>`;

    body.innerHTML = `<div class="grid grid-cols-1 gap-3 pb-4 @xl:grid-cols-3">
      ${statCard('Both', count((r) => r.a && r.b), 'stat-success')}
      ${statCard(`${SERVICES[sel.a].name} only`, count((r) => r.a && !r.b), 'stat-info')}
      ${statCard(`${SERVICES[sel.b].name} only`, count((r) => !r.a && r.b), 'stat-warning')}
    </div>` + table(
      `Comparing ${SERVICES[sel.a].name} and ${SERVICES[sel.b].name}`,
      `${th('Host')}${th(SERVICES[sel.a].name, 'center')}${th(SERVICES[sel.b].name, 'center')}${th('Status')}`,
      bodyRows,
      'dense',
    );
  }

  slot.addEventListener('change', (e) => {
    const sel = e.target as HTMLSelectElement | null;
    if (sel?.id !== 'compare-first' && sel?.id !== 'compare-second') return;
    if (sel.id === 'compare-first') a = sel.value as ServiceId | '';
    else b = sel.value as ServiceId | '';
    syncUrl();
    render();
  });
  qs<HTMLButtonElement>(slot, '[data-swap]').addEventListener('click', () => {
    [a, b] = [b, a];
    firstSelect.value = a;
    secondSelect.value = b;
    syncUrl();
    render();
  });
  resetBtn.addEventListener('click', () => {
    a = '';
    b = '';
    firstSelect.value = '';
    secondSelect.value = '';
    syncUrl();
    render();
  });
  diffInput.addEventListener('change', () => {
    diffOnly = diffInput.checked;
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
  window.addEventListener('popstate', () => {
    ({ a, b, diff: diffOnly } = readState());
    firstSelect.value = a;
    secondSelect.value = b;
    diffInput.checked = diffOnly;
    render();
  });

  render();
}

function selectHtml(id: string, label: string, services: ServiceId[], value: ServiceId | ''): string {
  return `<div class="relative">
    <select id="${id}" aria-label="${esc(label)}" class="field appearance-none pr-8">
      <option value="">Choose a service…</option>
      ${services.map((s) => `<option value="${esc(s)}"${s === value ? ' selected' : ''}>${esc(SERVICES[s].name)}</option>`).join('')}
    </select>
    ${icon('chevron-down', 'pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground')}
  </div>`;
}

function statCard(label: string, value: number, cls: string): string {
  return `<div class="stat-card ${cls}"><p class="stat-label">${esc(label)}</p><p class="stat-value">${value}</p></div>`;
}
