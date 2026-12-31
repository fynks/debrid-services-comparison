// Policy/legal links, Usenet support, and status/speed-test card data.

import type { ServiceId } from './services.ts';

/** A rendered table cell: an outbound link, a plain note, or an empty cell. */
export type Doc =
  | { kind: 'link'; href: string; label: string }
  | { kind: 'note'; text: string }
  | { kind: 'none' };

export interface PolicyRow {
  service: ServiceId;
  terms: Doc;
  privacy: Doc;
  refund: Doc;
  support: Doc;
}

const link = (href: string, label: string): Doc => ({ kind: 'link', href, label });
const note = (text: string): Doc => ({ kind: 'note', text });

export const POLICY_ROWS = [
  {
    service: 'AllDebrid',
    terms: link('https://alldebrid.com/tos/', 'Terms'),
    privacy: link('https://alldebrid.com/privacy/', 'Privacy'),
    refund: link('https://alldebrid.com/tos/', 'Within 14 days if no data was downloaded'),
    support: link('https://alldebrid.com/contact/', 'Contact'),
  },
  {
    service: 'Real-Debrid',
    terms: link('https://real-debrid.com/terms', 'Terms'),
    privacy: link('https://real-debrid.com/privacy', 'Privacy'),
    refund: link('https://real-debrid.com/terms', 'Unused accounts: up to 7 days'),
    support: link('https://real-debrid.com/support', 'Support'),
  },
  {
    service: 'LinkSnappy',
    terms: link('https://linksnappy.com/tos', 'Terms'),
    privacy: link('https://linksnappy.com/privacy-policy', 'Privacy'),
    refund: link('https://linksnappy.com/refund-policy', 'Refund policy'),
    support: link('https://support.linksnappy.com/support/tickets/new', 'Support'),
  },
  {
    service: 'TorBox',
    terms: link('https://torbox.app/policies/terms', 'Current Terms'),
    privacy: link('https://torbox.app/policies/privacy', 'Current Privacy Policy'),
    refund: link('https://torbox.app/policies/terms', 'Terms / refund provisions'),
    support: link('https://support.torbox.app/', 'Support'),
  },
  {
    service: 'Debrid-Link',
    terms: link('https://debrid-link.com/tos', 'Terms'),
    privacy: link('https://debrid-link.com/privacy', 'Privacy'),
    refund: link('https://debrid-link.com/tos', 'Unused accounts: up to 14 days'),
    support: link('https://debrid-link.com/contact', 'Contact'),
  },
  {
    service: 'Premiumize',
    terms: link('https://www.premiumize.me/legal#tos', 'Legal'),
    privacy: link('https://www.premiumize.me/privacy', 'Privacy'),
    refund: link('https://www.premiumize.me/legal#refund', 'All sales final; new-customer goodwill refund within 14 days'),
    support: link('https://www.premiumize.me/help', 'Help'),
  },
  {
    service: 'Mega-Debrid',
    terms: link('https://www.mega-debrid.eu/index.php?page=conditionsutilisation&lang=en', 'Conditions'),
    privacy: link('https://www.mega-debrid.eu/index.php?page=privacy', 'Privacy'),
    refund: note('No public refund terms verified'),
    support: link('https://help.mega-debrid.eu/', 'Help'),
  },
  {
    service: 'Deepbrid',
    terms: link('https://www.deepbrid.com/page/terms', 'Terms'),
    privacy: link('https://www.deepbrid.com/page/privacy', 'Privacy'),
    refund: link('https://www.deepbrid.com/page/refund-policy', 'Refund policy'),
    support: link('https://www.deepbrid.com/helpdesk', 'Helpdesk (login required)'),
  },
  {
    service: 'High-Way',
    terms: link('https://high-way.me/help/terms', 'Terms'),
    privacy: link('https://high-way.me/help/privacy-policy', 'Privacy'),
    refund: link('https://high-way.me/help/widerrufsbelehrung/', '14-day withdrawal information'),
    support: link('https://high-way.me/help/contact/', 'Contact'),
  },
  {
    service: 'World-Debrid',
    terms: link('https://world-debrid.com/en/terms', 'Terms'),
    privacy: link('https://world-debrid.com/en/privacy', 'Privacy'),
    refund: link('https://world-debrid.com/en/terms', 'Within 14 days if no link was unlocked'),
    support: link('https://world-debrid.com/en/support', 'Support'),
  },
  {
    service: 'Torrin',
    terms: link('https://torrin.app/terms', 'Terms'),
    privacy: link('https://torrin.app/privacy', 'Privacy'),
    refund: link('https://torrin.app/terms', 'No refunds (all sales final)'),
    support: link('mailto:contact@torrin.app', 'Email'),
  },
  {
    service: 'Cocoleech',
    terms: link('https://members.cocoleech.com/terms', 'Terms'),
    privacy: link('https://members.cocoleech.com/privacy', 'Privacy'),
    refund: link('https://members.cocoleech.com/refund-policy', 'No refund after use; unused purchases reviewed'),
    support: link('https://members.cocoleech.com/support', 'Support'),
  },
] satisfies PolicyRow[];

export const USENET_SUPPORT: Array<{ service: ServiceId; supported: boolean }> = [
  { service: 'AllDebrid', supported: false },
  { service: 'TorBox', supported: true },
  { service: 'Premiumize', supported: true },
  { service: 'Real-Debrid', supported: false },
  { service: 'Debrid-Link', supported: false },
  { service: 'LinkSnappy', supported: false },
  { service: 'Mega-Debrid', supported: false },
  { service: 'Deepbrid', supported: true },
  { service: 'High-Way', supported: true },
  { service: 'World-Debrid', supported: false },
  { service: 'Torrin', supported: true },
  { service: 'Cocoleech', supported: false },
];

export const STATUS_LINKS: Array<{
  service: ServiceId;
  url: string;
  description: string;
}> = [
  { service: 'AllDebrid', url: 'https://alldebrid.com/status/', description: 'View live status and supported hosts' },
  { service: 'Real-Debrid', url: 'https://real-debrid.com/compare', description: 'Check service status and host comparison' },
  { service: 'TorBox', url: 'https://torbox.app/hosters', description: 'View supported hosters and status' },
  { service: 'Premiumize', url: 'https://www.premiumize.me/services', description: 'Check service availability and features' },
  { service: 'LinkSnappy', url: 'https://linksnappy.com/myaccount/status', description: 'Monitor service status and hosts' },
  { service: 'Debrid-Link', url: 'https://debrid-link.com/webapp/status', description: 'View current status and host list' },
  { service: 'Mega-Debrid', url: 'https://www.mega-debrid.eu/index.php?page=hosters', description: 'Check supported file hosts' },
  { service: 'Torrin', url: 'https://status.torrin.app', description: 'Official Torrin status page' },
  { service: 'Cocoleech', url: 'https://members.cocoleech.com/hosts', description: 'Host availability and daily quotas' },
];

export const SPEED_TEST_LINKS: Array<{
  service: ServiceId;
  url: string;
  label?: string;
}> = [
  { service: 'Real-Debrid', url: 'https://real-debrid.com/speedtest' },
  { service: 'Premiumize', url: 'https://www.premiumize.me/speedtest' },
  { service: 'TorBox', url: 'https://www.torbox.app/speedtest' },
  { service: 'Debrid-Link', url: 'https://debrid-link.com/webapp/speedtest' },
  { service: 'Mega-Debrid', url: 'https://www.mega-debrid.eu/index.php?page=network', label: 'Network Test' },
];
