// Card grids: status pages, speed tests, resource groups, disclaimers.

import { esc, icon } from '../dom.ts';
import { SERVICES } from '../data/services.ts';
import { SPEED_TEST_LINKS, STATUS_LINKS } from '../data/policies.ts';
import { RESOURCE_GROUPS } from '../data/resources.ts';
import type { IconName } from '../types.ts';

const GRID = 'grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3';

export function initStatusGrid(slot: HTMLElement | null): void {
  if (!slot) return;
  slot.innerHTML = `
<div class="${GRID}">
  ${STATUS_LINKS.map(({ service, url, description }) => {
    const name = SERVICES[service].name;
    return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer"
      aria-label="Open ${esc(name)} status page"
      class="group flex flex-col rounded-lg border border-border bg-card p-4 transition-colors hover:border-foreground/30 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
      <div class="flex items-center justify-between gap-2">
        <span class="text-sm font-semibold leading-tight text-foreground">${esc(name)}</span>
        <span class="inline-flex items-center rounded-md border border-border bg-muted px-2 py-0.5 text-2xs font-medium text-muted-foreground">Official</span>
      </div>
      <p class="mt-2 text-sm leading-relaxed text-muted-foreground">${esc(description)}</p>
      <span class="mt-3 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground">Open status page${
        icon('arrow-up-right', 'h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5')
      }</span>
    </a>`;
  }).join('')}
</div>`;
}

export function initSpeedTestGrid(slot: HTMLElement | null): void {
  if (!slot) return;
  slot.innerHTML = `
<div class="${GRID}">
  ${SPEED_TEST_LINKS.map(({ service, url, label }) => `
    <a href="${esc(url)}" target="_blank" rel="noopener noreferrer"
      class="group flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-4 transition-colors hover:border-foreground/30 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
      <div class="flex items-center gap-3">
        ${icon('gauge', 'h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground')}
        <div>
          <span class="text-sm font-semibold leading-tight text-foreground">${esc(SERVICES[service].name)}</span>
          <p class="mt-0.5 text-xs text-muted-foreground">${esc(label ?? 'Speed Test')}</p>
        </div>
      </div>
      ${icon('arrow-up-right', 'h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground')}
    </a>`).join('')}
</div>`;
}

const DISCLAIMERS: Array<{ icon: IconName; title: string; body: string }> = [
  {
    icon: 'file-text',
    title: 'Services change frequently',
    body: 'Pricing, host support, refund policies, and features may be updated without notice. Always verify details on the official service websites before purchasing.',
  },
  {
    icon: 'banknote',
    title: 'Final cost may vary',
    body: 'Displayed prices are subject to exchange rates, regional taxes, or payment processing fees. Your actual charge may differ slightly.',
  },
  {
    icon: 'check',
    title: 'Data accuracy',
    body: 'While we strive for completeness, this comparison reflects community reports and public information. We do not guarantee uptime, speed, download success, or feature availability.',
  },
  {
    icon: 'heart',
    title: 'No affiliation',
    body: 'This project is independent and not affiliated with any listed service.',
  },
  {
    icon: 'alert-triangle',
    title: 'Use at your own discretion',
    body: 'Choosing a debrid service involves personal judgment. Test short-term plans first and review terms carefully.',
  },
  {
    icon: 'scale',
    title: 'Legal information',
    body: 'The legal status of a service or a particular use depends on jurisdiction, content, authorization, and other facts. This guide is not legal advice; review local law and provider terms.',
  },
];

export function initDisclaimerCards(slot: HTMLElement | null): void {
  if (!slot) return;
  slot.innerHTML = `
<div class="${GRID}">
  ${DISCLAIMERS.map(
    ({ icon: name, title, body }) => `<article class="rounded-lg border border-border bg-card p-4">
      <div class="flex items-center gap-2">
        ${icon(name, 'h-4 w-4 shrink-0 text-muted-foreground')}
        <h3 class="text-sm font-semibold leading-tight tracking-tight text-foreground">${esc(title)}</h3>
      </div>
      <p class="mt-2 text-sm leading-relaxed text-muted-foreground">${esc(body)}</p>
    </article>`
  ).join('')}
</div>`;
}

export function initResourceGroups(slot: HTMLElement | null): void {
  if (!slot) return;
  slot.innerHTML = RESOURCE_GROUPS.map(
    (group, idx) => `
<details id="${esc(group.id)}" class="group rounded-lg border border-border bg-card open:bg-card"${idx === 0 ? ' open' : ''}>
  <summary class="flex cursor-pointer list-none items-center gap-2 px-4 py-3 transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 [&::-webkit-details-marker]:hidden">
    ${icon(group.icon, 'h-3.5 w-3.5 shrink-0 text-muted-foreground')}
    <h3 class="flex-1 text-2xs font-semibold text-muted-foreground sm:text-xs">${esc(group.title)}</h3>
    <span class="text-2xs tabular-nums text-muted-foreground sm:text-xs">${group.items.length}</span>
    ${icon('chevron-down', 'h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180')}
  </summary>
  <div class="border-t border-border p-3 sm:p-4">
    <div class="${GRID}">${group.items.map(resourceCard).join('')}</div>
  </div>
</details>`
  ).join('');
}

function resourceCard(item: (typeof RESOURCE_GROUPS)[number]['items'][number]): string {
  const extras = item.extraLinks ?? [];
  return `
<div class="group/card relative flex flex-col rounded-lg border border-border bg-background p-4 transition-colors hover:border-foreground/30 hover:bg-muted/40">
  ${extras.length === 0
    ? `<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(item.name)}"
        class="absolute inset-0 z-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><span class="sr-only">${esc(item.name)}</span></a>`
    : ''}
  <div class="relative z-10 flex items-start justify-between gap-2">
    <span class="text-sm font-semibold leading-tight text-foreground">${esc(item.name)}</span>
    ${extras.length === 0 ? icon('arrow-up-right', 'h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-hover/card:-translate-y-0.5 group-hover/card:translate-x-0.5 group-hover/card:text-foreground') : ''}
  </div>
  <p class="relative z-10 mt-2 text-sm leading-relaxed text-muted-foreground">${esc(item.description)}</p>
  <div class="relative z-10 mt-4 flex flex-wrap gap-1.5">
    ${item.tags.map((t) => `<span class="inline-flex items-center rounded-md border border-transparent bg-muted px-2 py-0.5 text-2xs font-medium text-muted-foreground">${esc(t)}</span>`).join('')}
  </div>
  ${extras.length > 0
    ? `<div class="relative z-10 mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs">
        ${extras
          .map(
            (link) =>
              `<a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-0.5 rounded font-medium text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">${esc(link.label)}${icon('arrow-up-right', 'h-3 w-3')}</a>`
          )
          .join('')}
      </div>`
    : ''}
</div>`;
}
