// App entry: fills the static HTML shell (index.html) with data-driven
// components, then wires the page chrome. Boot order matters: counts and
// components first, chrome last, so the scroll-spy measures final layout.

import './styles/globals.css';

import fileHostsJson from './json/file-hosts-optimized.json';
import adultHostsJson from './json/adult-hosts-optimized.json';
import type { OptimizedHostsData } from './types.ts';

import { initServiceComparison } from './components/compare.ts';
import { initHostTable } from './components/host-table.ts';
import { initDisclaimerCards, initResourceGroups, initSpeedTestGrid, initStatusGrid } from './components/cards.ts';
import { initLimitsTable, initPoliciesTable, initPricingTable, initReferralLinks, initUsenetTable } from './components/tables.ts';
import { initChrome } from './ui.ts';

const fileHosts = fileHostsJson as OptimizedHostsData;
const adultHosts = adultHostsJson as OptimizedHostsData;

for (const el of document.querySelectorAll('[data-mount="hero-host-count"]')) {
  el.textContent = String(fileHosts.hostCount);
}
const yearEl = document.querySelector('[data-current-year]');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const mount = (name: string): HTMLElement | null =>
  document.querySelector<HTMLElement>(`[data-mount="${name}"]`);

initHostTable(
  document.querySelector<HTMLElement>('[data-mount="host-support-table"][data-host-source="file"]'),
  { source: 'file', data: fileHosts },
);
for (const slot of document.querySelectorAll<HTMLElement>('[data-mount="host-support-table"][data-host-source="adult"]')) {
  initHostTable(slot, { source: 'adult', data: adultHosts, initialLimit: 20 });
}

initServiceComparison(mount('service-comparison'), fileHosts);
initPricingTable(mount('pricing-table'));
initReferralLinks(mount('referral-links'));
initLimitsTable(mount('limits-table'));
initUsenetTable(mount('usenet-table'));
initPoliciesTable(mount('policies-table'));
initStatusGrid(mount('status-grid'));
initSpeedTestGrid(mount('speed-test-grid'));
initResourceGroups(mount('resource-groups'));
initDisclaimerCards(mount('disclaimer-cards'));

initChrome();
