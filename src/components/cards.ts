// Card grids: status pages, speed tests, resource groups, disclaimers.
// Link cards share one template; resource entries render by union kind.

import { badge, esc, icon } from '../dom.ts';
import { SERVICES } from '../data/services.ts';
import { SPEED_TEST_LINKS, STATUS_LINKS } from '../data/policies.ts';
import { RESOURCE_GROUPS, type ResourceEntry } from '../data/resources.ts';
import type { IconName } from '../types.ts';

interface LinkCard {
  url: string;
  aria: string;
  title: string;
  badgeText?: string;
  body?: string;
  foot?: string;
}

function linkCard(c: LinkCard): string {
  return `<a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(c.aria)}" class="card card-link">
    <div class="card-head"><span class="card-title">${esc(c.title)}</span>${c.badgeText ? badge(c.badgeText) : icon('arrow-up-right', 'arr h-4 w-4 shrink-0 text-muted-foreground')}</div>
    ${c.body ? `<p class="card-body">${esc(c.body)}</p>` : ''}
    ${c.foot ? `<span class="card-foot">${esc(c.foot)}${icon('arrow-up-right', 'arr h-3 w-3')}</span>` : ''}
  </a>`;
}

export function initStatusGrid(slot: HTMLElement | null): void {
  if (!slot) return;
  slot.innerHTML = `<div class="cards">${STATUS_LINKS.map(({ service, url, description }) => {
    const name = SERVICES[service].name;
    return linkCard({ url, aria: `Open ${name} status page`, title: name, badgeText: 'Official', body: description, foot: 'Open status page' });
  }).join('')}</div>`;
}

export function initSpeedTestGrid(slot: HTMLElement | null): void {
  if (!slot) return;
  slot.innerHTML = `<div class="cards">${SPEED_TEST_LINKS.map(({ service, url, label }) =>
    linkCard({ url, aria: `${SERVICES[service].name} speed test`, title: SERVICES[service].name, body: label ?? 'Speed Test' }),
  ).join('')}</div>`;
}

const DISCLAIMERS: Array<{ icon: IconName; title: string; body: string }> = [
  { icon: 'file-text', title: 'Services change often', body: 'Pricing, hosts, refunds and features change without notice. Check official sites before buying.' },
  { icon: 'banknote', title: 'Final cost may vary', body: 'Taxes, payment fees and exchange rates can change what you pay.' },
  { icon: 'check', title: 'Data accuracy', body: 'Built from community reports and public sources. Uptime, speed and availability are not guaranteed.' },
  { icon: 'heart', title: 'No affiliation', body: 'Independent project. Not affiliated with any listed service.' },
  { icon: 'alert-triangle', title: 'Use your own judgment', body: 'Try a short plan first. Read the terms before committing.' },
  { icon: 'scale', title: 'Not legal advice', body: 'Legality depends on jurisdiction, content and authorization. Check local law and the provider terms.' },
];

export function initDisclaimerCards(slot: HTMLElement | null): void {
  if (!slot) return;
  slot.innerHTML = `<div class="cards">${DISCLAIMERS.map(
    ({ icon: name, title, body }) => `<article class="card">
      <div class="flex items-center gap-2">${icon(name, 'h-4 w-4 shrink-0 text-muted-foreground')}<h3 class="card-title">${esc(title)}</h3></div>
      <p class="card-body">${esc(body)}</p>
    </article>`,
  ).join('')}</div>`;
}

function resourceCard(item: ResourceEntry): string {
  const shell = (extra: string): string => `<div class="card card-link relative">
    <div class="card-head relative z-10"><span class="card-title">${esc(item.name)}</span>${item.kind === 'link' ? icon('arrow-up-right', 'arr h-3.5 w-3.5 shrink-0 text-muted-foreground') : ''}</div>
    <p class="card-body relative z-10">${esc(item.description)}</p>
    <div class="relative z-10 mt-4 flex flex-wrap gap-1.5">${item.tags.map((t) => badge(t)).join('')}</div>
    ${extra}
  </div>`;
  if (item.kind === 'multi') {
    const links = item.links
      .map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" class="lnk lnk-p inline-flex items-center gap-0.5">${esc(l.label)}${icon('arrow-up-right', 'h-3 w-3')}</a>`)
      .join('');
    return shell(`<div class="relative z-10 mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs">${links}</div>`);
  }
  return shell(`<a href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(item.name)}" class="stretch absolute inset-0 z-0 rounded-lg"><span class="sr-only">${esc(item.name)}</span></a>`);
}

export function initResourceGroups(slot: HTMLElement | null): void {
  if (!slot) return;
  slot.innerHTML = RESOURCE_GROUPS.map(
    (group, i) => `<details id="${esc(group.id)}" class="card card-plain group"${i === 0 ? ' open' : ''}>
      <summary class="flex cursor-pointer items-center gap-2 px-4 py-3 transition-colors hover:bg-muted/40">
        ${icon(group.icon, 'h-3.5 w-3.5 shrink-0 text-muted-foreground')}
        <h3 class="flex-1 text-2xs font-semibold text-muted-foreground sm:text-xs">${esc(group.title)}</h3>
        <span class="text-2xs tabular-nums text-muted-foreground sm:text-xs">${group.items.length}</span>
        ${icon('chevron-down', 'h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180')}
      </summary>
      <div class="border-t border-border p-3 sm:p-4"><div class="cards">${group.items.map(resourceCard).join('')}</div></div>
    </details>`,
  ).join('');
}
