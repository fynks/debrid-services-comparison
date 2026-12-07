// App entry: fills the static HTML shell (index.html) with the data-driven
// components and wires the page chrome.
//
// Boot order matters: the counts and mounted components are the page's
// content, so they run first; the scroll observer initialises after them so it
// measures section offsets against the final layout once.

import './styles/globals.css';

import fileHostsJson from './json/file-hosts-optimized.json';
import adultHostsJson from './json/adult-hosts-optimized.json';
import type { OptimizedHostsData } from './types.ts';

import { initHostTable } from './components/host-table.ts';
import { initServiceComparison } from './components/compare.ts';
import {
  initPricingTable,
  initReferralLinks,
  initLimitsTable,
  initUsenetTable,
  initPoliciesTable,
} from './components/tables.ts';
import {
  initStatusGrid,
  initSpeedTestGrid,
  initDisclaimerCards,
  initResourceGroups,
} from './components/cards.ts';
import {
  initThemeToggle,
  initMobileNav,
  initScrollSpy,
  initBackToTop,
  handleDeepLinks,
  registerServiceWorker,
} from './ui.ts';

const fileHosts = fileHostsJson as OptimizedHostsData;
const adultHosts = adultHostsJson as OptimizedHostsData;

// ---- 1. Static counts (hero, hosts heading) ----
for (const el of document.querySelectorAll('[data-mount="hero-host-count"]')) {
  el.textContent = String(fileHosts.hostCount);
}
const yearEl = document.querySelector('[data-current-year]');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// ---- 2. Mount components into their placeholders ----
const mount = (name: string): HTMLElement | null =>
  document.querySelector<HTMLElement>(`[data-mount="${name}"]`);

initHostTable(
  document.querySelector<HTMLElement>(
    '[data-mount="host-support-table"][data-host-source="file"]'
  ),
  { source: 'file', data: fileHosts }
);
for (const slot of document.querySelectorAll<HTMLElement>(
  '[data-mount="host-support-table"][data-host-source="adult"]'
)) {
  initHostTable(slot, {
    source: 'adult',
    data: adultHosts,
    initialLimit: adultHosts.hostCount,
  });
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

// ---- 3. Page chrome ----
initThemeToggle();
initMobileNav();
initScrollSpy();
initBackToTop();

// ---- 4. Hash deep links + service worker ----
handleDeepLinks();
registerServiceWorker();
