// Static comparison tables (pricing, limits, usenet, policies) and the
// referral-link cards. Each mounts a single table/grid into its slot.

import { esc, icon, th } from '../dom.ts';
import { SERVICES } from '../data/services.ts';
import { PRICING_ROWS, PRICING_SERVICES, REFERRAL_LINKS } from '../data/pricing.ts';
import { SERVICE_LIMITS } from '../data/limits.ts';
import { POLICY_ROWS, USENET_SUPPORT } from '../data/policies.ts';
import type { Doc } from '../data/policies.ts';
import type { ServiceLimitRow } from '../data/limits.ts';

const TABLE = 'w-full min-w-max text-sm';
const WRAP = 'overflow-x-auto rounded-lg border border-border';

export function initPricingTable(slot: HTMLElement | null): void {
  if (!slot) return;
  const cell = (value: string | undefined, hi: boolean): string =>
    `<td class="${hi ? 'whitespace-nowrap px-3 py-2.5 text-foreground' : 'whitespace-nowrap px-3 py-2 text-muted-foreground'}"${
      value == null ? ' aria-label="No price listed for this term"' : ''
    }>${
      value == null
        ? '<span class="text-muted-foreground" aria-hidden="true" title="No price listed for this term">-</span>'
        : esc(value)
    }</td>`;

  slot.innerHTML = `
<div class="${WRAP}">
  <table class="${TABLE} tabular-nums" aria-label="Pricing comparison">
    <caption class="sr-only">Pricing comparison</caption>
    <thead><tr class="border-b border-border bg-muted/40">
      ${th('Plan', 'sticky left-0 z-20 border-r border-border bg-muted')}
      ${PRICING_SERVICES.map((s) => th(SERVICES[s].name, 'whitespace-nowrap')).join('')}
    </tr></thead>
    <tbody>
      ${PRICING_ROWS.map((row) => {
        const hi = row.isHighlight === true;
        return `<tr class="${hi ? 'group border-b border-border/60 bg-info-muted/30 transition-colors hover:bg-info-muted/50 last:border-0' : 'group border-b border-border/40 transition-colors hover:bg-muted/40 last:border-0'}">
          <th scope="row" class="${hi ? 'sticky left-0 z-10 border-r border-border bg-info-muted px-3 py-2.5 text-left font-medium text-foreground transition-colors group-hover:bg-info-muted/50' : 'sticky left-0 z-10 border-r border-border bg-background px-3 py-2 text-left font-medium text-foreground transition-colors group-hover:bg-muted/40'}">${esc(row.plan)}</th>
          ${PRICING_SERVICES.map((s) => cell(row.cells[s], hi)).join('')}
        </tr>`;
      }).join('')}
    </tbody>
  </table>
</div>`;
}

export function initReferralLinks(slot: HTMLElement | null): void {
  if (!slot) return;
  slot.innerHTML = `
<div class="grid grid-cols-1 gap-3 @md:grid-cols-2 @4xl:grid-cols-4">
  ${REFERRAL_LINKS.map((ref) => {
    const name = SERVICES[ref.service].name;
    return `<a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer sponsored"
      aria-label="Sign up for ${esc(name)} (referral)"
      class="group flex flex-col justify-between rounded-lg border border-border bg-card p-3.5 transition-colors hover:border-foreground/30 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:p-4">
      <div class="flex items-start justify-between gap-2">
        <span class="text-sm font-medium leading-tight">${esc(name)}</span>
        <span class="inline-flex shrink-0 items-center rounded-md border border-transparent bg-muted px-2 py-0.5 text-2xs font-medium text-muted-foreground">Referral</span>
      </div>
      <div class="mt-3 flex items-end justify-between gap-2">
        <span class="text-xs tabular-nums text-muted-foreground sm:text-sm">${esc(ref.benefit)}</span>
        ${icon('external-link', 'h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground')}
      </div>
    </a>`;
  }).join('')}
</div>`;
}

export function initLimitsTable(slot: HTMLElement | null): void {
  if (!slot) return;
  const columns: Array<{ key: keyof ServiceLimitRow; label: string }> = [
    { key: 'slots', label: 'Active slots' },
    { key: 'maxSize', label: 'Max size' },
    { key: 'caps', label: 'Traffic caps' },
    { key: 'ipPolicy', label: 'IP / VPN' },
    { key: 'freeTier', label: 'Free tier' },
    { key: 'apiLimits', label: 'API limits' },
  ];
  const headCell = (label: string, sticky: boolean): string =>
    `<th scope="col" class="${sticky ? 'sticky left-0 z-20 border-r border-border bg-muted ' : ''}px-3 py-2 text-left text-xs font-medium text-muted-foreground">${esc(label)}</th>`;

  slot.innerHTML = `
<div class="${WRAP}">
  <table class="${TABLE}" aria-label="Debrid service limits and restrictions comparison">
    <caption class="sr-only">Debrid service limits and restrictions comparison</caption>
    <thead><tr class="border-b border-border">
      ${headCell('Service', true)}
      ${columns.map((c) => headCell(c.label, false)).join('')}
    </tr></thead>
    <tbody>
      ${SERVICE_LIMITS.map((row) => `<tr class="border-b border-border/70 last:border-b-0">
        <th scope="row" class="sticky left-0 z-10 border-r border-border bg-background px-3 py-3 text-left font-medium">${esc(SERVICES[row.service].name)}</th>
        ${columns.map((c) => `<td class="px-3 py-3 text-left align-top text-muted-foreground">${esc(row[c.key])}</td>`).join('')}
      </tr>`).join('')}
    </tbody>
  </table>
</div>`;
}

export function initUsenetTable(slot: HTMLElement | null): void {
  if (!slot) return;
  slot.innerHTML = `
<div class="${WRAP}">
  <table class="${TABLE}" aria-label="Usenet support comparison">
    <caption class="sr-only">Usenet support comparison</caption>
    <thead><tr class="border-b border-border">
      <th scope="col" class="sticky left-0 z-20 border-r border-border bg-muted px-3 py-2 text-left text-xs font-medium text-muted-foreground">Service</th>
      ${USENET_SUPPORT.map((u) => `<th scope="col" class="px-3 py-2 text-center text-xs font-medium text-muted-foreground">${esc(SERVICES[u.service].name)}</th>`).join('')}
    </tr></thead>
    <tbody><tr>
      <th scope="row" class="sticky left-0 z-10 border-r border-border bg-background px-3 py-3 text-left font-medium">Usenet</th>
      ${USENET_SUPPORT.map((u) => {
        const name = SERVICES[u.service].name;
        return `<td class="px-3 py-3 text-center">${
          u.supported
            ? icon('check', 'mx-auto h-4 w-4 text-success', `${name} supports Usenet`)
            : icon('x', 'mx-auto h-4 w-4 text-muted-foreground', `${name} does not support Usenet`)
        }</td>`;
      }).join('')}
    </tr></tbody>
  </table>
</div>`;
}

export function initPoliciesTable(slot: HTMLElement | null): void {
  if (!slot) return;
  const docCell = (doc: Doc): string => {
    const inner =
      doc.kind === 'link'
        ? `<a href="${esc(doc.href)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-foreground underline-offset-4 hover:underline">${esc(doc.label)}${icon('external-link', 'h-3 w-3')}</a>`
        : `<span class="text-muted-foreground">${esc(doc.kind === 'note' ? doc.text : '-')}</span>`;
    return `<td class="px-3 py-2">${inner}</td>`;
  };

  slot.innerHTML = `
<div class="${WRAP}">
  <table class="${TABLE}" aria-label="Policies and legal information">
    <caption class="sr-only">Policies and legal information</caption>
    <thead><tr class="border-b border-border">
      ${th('Service', 'sticky left-0 z-20 border-r border-border bg-muted')}
      ${['Terms', 'Privacy', 'Refund', 'Support'].map((label) => th(label)).join('')}
    </tr></thead>
    <tbody>
      ${POLICY_ROWS.map((row) => `<tr class="group border-b border-border/40 last:border-0 transition-colors hover:bg-muted/30">
        <th scope="row" class="sticky left-0 z-10 border-r border-border bg-background px-3 py-2 text-left font-medium transition-colors group-hover:bg-muted/30">${esc(SERVICES[row.service].name)}</th>
        ${docCell(row.terms)}${docCell(row.privacy)}${docCell(row.refund)}${docCell(row.support)}
      </tr>`).join('')}
    </tbody>
  </table>
</div>`;
}
