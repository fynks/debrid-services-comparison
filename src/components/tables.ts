// Static comparison tables (pricing, limits, usenet, policies) and the
// referral-link cards. All tables share one renderer; cells are a small
// discriminated union rendered in exactly one place.

import { badge, esc, icon, table, th } from '../dom.ts';
import { SERVICES } from '../data/services.ts';
import { PRICING_ROWS, PRICING_SERVICES, REFERRAL_LINKS } from '../data/pricing.ts';
import { SERVICE_LIMITS, type ServiceLimitRow } from '../data/limits.ts';
import { POLICY_ROWS, USENET_SUPPORT, type Doc } from '../data/policies.ts';

type Cell =
  | { k: 'text'; v: string }
  | { k: 'empty' }
  | { k: 'doc'; doc: Doc }
  | { k: 'bool'; yes: string; no: string };

const text = (v: string): Cell => ({ k: 'text', v });

function cellHtml(cell: Cell, cls: string): string {
  const open = cls ? `<td class="${cls}">` : '<td>';
  switch (cell.k) {
    case 'text':
      return `${open}${esc(cell.v)}</td>`;
    case 'empty':
      return `<td${cls ? ` class="${cls}"` : ''} aria-label="No price listed for this term"><span class="text-muted-foreground" aria-hidden="true" title="No price listed for this term">-</span></td>`;
    case 'doc': {
      const doc = cell.doc;
      if (doc.kind === 'link') {
        return `${open}<a href="${esc(doc.href)}" target="_blank" rel="noopener noreferrer" class="lnk inline-flex items-center gap-1">${esc(doc.label)}${icon('external-link', 'h-3 w-3')}</a></td>`;
      }
      return `${open}<span class="text-muted-foreground">${esc(doc.kind === 'note' ? doc.text : '-')}</span></td>`;
    }
    case 'bool':
      return `${open}${icon(cell.yes ? 'check' : 'x', cell.yes ? 'mx-auto h-4 w-4 text-success' : 'mx-auto h-4 w-4 text-muted-foreground', cell.yes || cell.no)}</td>`;
  }
}

interface Row {
  head: string;
  cells: Cell[];
  hi?: boolean;
}

function renderTable(
  slot: HTMLElement | null,
  label: string,
  cols: string[],
  rows: Row[],
  opts: { center?: boolean; cellCls?: string; cls?: string } = {},
): void {
  if (!slot) return;
  const c = opts.center ? 'center' : '';
  const cellCls = [c, opts.cellCls ?? ''].filter(Boolean).join(' ');
  const head = cols.map((l, i) => th(l, i > 0 ? c : '')).join('');
  const body = rows
    .map(
      (r) =>
        `<tr${r.hi ? ' class="hi"' : ''}><th scope="row">${esc(r.head)}</th>${r.cells.map((cell) => cellHtml(cell, cellCls)).join('')}</tr>`,
    )
    .join('');
  slot.innerHTML = table(label, head, body, opts.cls ?? '');
}

export function initPricingTable(slot: HTMLElement | null): void {
  renderTable(
    slot,
    'Pricing comparison',
    ['Plan', ...PRICING_SERVICES.map((s) => SERVICES[s].name)],
    PRICING_ROWS.map((row) => ({
      head: row.plan,
      hi: row.highlight === true,
      cells: PRICING_SERVICES.map((s): Cell => {
        const v = row.cells[s];
        return v == null ? { k: 'empty' } : text(v);
      }),
    })),
    { cellCls: 'whitespace-nowrap' },
  );
}

const LIMIT_COLS: Array<[keyof ServiceLimitRow, string]> = [
  ['slots', 'Active slots'],
  ['maxSize', 'Max size'],
  ['caps', 'Traffic caps'],
  ['ipPolicy', 'IP / VPN'],
  ['freeTier', 'Free tier'],
  ['apiLimits', 'API limits'],
];

export function initLimitsTable(slot: HTMLElement | null): void {
  renderTable(
    slot,
    'Service limits',
    ['Service', ...LIMIT_COLS.map(([, l]) => l)],
    SERVICE_LIMITS.map((r) => ({
      head: SERVICES[r.service].name,
      cells: LIMIT_COLS.map(([k]) => text(r[k])),
    })),
    { cellCls: 'text-muted-foreground align-top' },
  );
}

export function initUsenetTable(slot: HTMLElement | null): void {
  renderTable(
    slot,
    'Usenet support',
    ['Service', ...USENET_SUPPORT.map((u) => SERVICES[u.service].name)],
    [
      {
        head: 'Usenet',
        cells: USENET_SUPPORT.map((u): Cell => {
          const name = SERVICES[u.service].name;
          return { k: 'bool', yes: u.supported ? `${name} supports Usenet` : '', no: u.supported ? '' : `${name} does not support Usenet` };
        }),
      },
    ],
    { center: true },
  );
}

export function initPoliciesTable(slot: HTMLElement | null): void {
  const doc = (d: Doc): Cell => ({ k: 'doc', doc: d });
  renderTable(
    slot,
    'Policies and legal information',
    ['Service', 'Terms', 'Privacy', 'Refund', 'Support'],
    POLICY_ROWS.map((r) => ({
      head: SERVICES[r.service].name,
      cells: [doc(r.terms), doc(r.privacy), doc(r.refund), doc(r.support)],
    })),
  );
}

export function initReferralLinks(slot: HTMLElement | null): void {
  if (!slot) return;
  slot.innerHTML = `<div class="grid grid-cols-1 gap-3 @md:grid-cols-2 @4xl:grid-cols-4">
    ${REFERRAL_LINKS.map((ref) => {
      const name = SERVICES[ref.service].name;
      return `<a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer sponsored" aria-label="Sign up for ${esc(name)} (referral)" class="card card-link justify-between">
        <div class="card-head"><span class="card-title">${esc(name)}</span>${badge('Referral')}</div>
        <div class="mt-4 flex items-end justify-between gap-2">
          <span class="text-xs tabular-nums text-muted-foreground sm:text-sm">${esc(ref.benefit)}</span>
          ${icon('external-link', 'arr h-3.5 w-3.5 shrink-0 text-muted-foreground')}
        </div>
      </a>`;
    }).join('')}
  </div>`;
}
