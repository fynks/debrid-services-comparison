// Public pricing grid and referral links.

import type { ServiceId } from './services.ts';

export interface PricingRow {
  /** Display label, e.g. "30 Days". */
  plan: string;
  /** Per-service value; a missing cell means no price is listed for this term. */
  cells: Partial<Record<ServiceId, string>>;
  /** Visually highlighted row. */
  isHighlight?: boolean;
}

export const PRICING_SERVICES: ServiceId[] = [
  'AllDebrid',
  'Premiumize',
  'Real-Debrid',
  'TorBox',
  'Debrid-Link',
  'LinkSnappy',
  'Mega-Debrid',
  'Deepbrid',
  'High-Way',
  'World-Debrid',
  'Torrin',
  'Cocoleech',
];

export const PRICING_ROWS = [
  {
    plan: 'Free / Trial',
    cells: {
      AllDebrid: '7-day trial (SMS required)',
      TorBox: 'Free tier',
      Deepbrid: 'Limited hosts only',
      'High-Way': 'Limited hosts',
      'World-Debrid': 'Free tier (1 link per month)',
      Torrin: '3-day trial',
      Cocoleech: '1 free download / 30 days',
    },
  },
  {
    plan: '7 Days',
    cells: {
      LinkSnappy: '$4.99 USD',
    },
  },
  {
    plan: '14 Days',
    cells: {
      Deepbrid: '€4.50',
    },
  },
  {
    plan: '15 Days',
    cells: {
      AllDebrid: '€2.99 (one-time)',
      'Real-Debrid': '€3.00',
      'Debrid-Link': '€3.00',
      'World-Debrid': '€2.49 (one-time)',
    },
  },
  {
    plan: '30 Days',
    cells: {
      AllDebrid: '€2.99 recurring / €3.99 one-time',
      Premiumize: '€9.99 / US$11.99',
      'Real-Debrid': '€4.00',
      TorBox: 'Essential $3 / Standard $5 / Pro $10',
      'Debrid-Link': '€4.00',
      LinkSnappy: '$12.99 USD',
      'Mega-Debrid': '€4.00',
      Deepbrid: '€4.99',
      'High-Way': 'Basic €6.99 / Pro €9.99 / Unlimited €14.99',
      'World-Debrid': '€2.79 recurring / €3.49 one-time',
      Torrin: '$2.99 / $5.99 / $11.99',
      Cocoleech: '$14.99 (one-time)',
    },
    isHighlight: true,
  },
  {
    plan: '90 Days',
    cells: {
      AllDebrid: '€8.99 (one-time)',
      'Real-Debrid': '€9.00',
      'Debrid-Link': '€9.00',
      LinkSnappy: '$29.99 USD',
      'Mega-Debrid': '€9.00',
      Deepbrid: '€12.99',
      'World-Debrid': '€9.99 (one-time)',
      Cocoleech: '$29.99 (one-time)',
    },
  },
  {
    plan: '180 Days',
    cells: {
      AllDebrid: '€15.99 (one-time)',
      'Real-Debrid': '€16.00',
      'Debrid-Link': '€16.00',
      LinkSnappy: '$54.99 USD',
      'Mega-Debrid': '€16.00',
      Deepbrid: '€19.99',
      'World-Debrid': '€14.99 (one-time)',
    },
  },
  {
    plan: '300 Days',
    cells: {
      AllDebrid: '€24.99 (one-time)',
      'Debrid-Link': '€25.00',
      'World-Debrid': '€23.99 (one-time)',
    },
  },
  {
    plan: '365 Days / 1 Year',
    cells: {
      Premiumize: '€69.99 / US$79.99 (€5.75 / US$6.57 per month)',
      TorBox: 'Essential $33/yr / Standard $55/yr / Pro $110/yr',
      Deepbrid: '€32.99',
      'High-Way': 'Basic €69 / Pro €99 / Unlimited €149',
      Torrin: '$28.70 / $57.50 / $115',
      Cocoleech: '$79.99 (one-time)',
    },
  },
  {
    plan: '730 Days / 2 Years',
    cells: {
      'World-Debrid': '€44.99 (one-time)',
    },
  },
  {
    plan: '3 Years',
    cells: {
      Premiumize: 'US$179.99',
    },
  },
] satisfies PricingRow[];

export const REFERRAL_LINKS: Array<{
  service: ServiceId;
  url: string;
  benefit: string;
}> = [
  { service: 'AllDebrid', url: 'https://alldebrid.com/?uid=3wvya&lang=en', benefit: '€2.99 / 30 days recurring' },
  { service: 'Real-Debrid', url: 'https://real-debrid.com/?id=10990901', benefit: 'Previously listed: €3 / 15 days' },
  { service: 'LinkSnappy', url: 'https://linksnappy.com/?ref=774668', benefit: '$4.99 / 7 days' },
  { service: 'Debrid-Link', url: 'https://debrid-link.com/id/7B3BO', benefit: '€3 / 15 days' },
  { service: 'Deepbrid', url: 'https://www.deepbrid.com/aff/go/upward1971', benefit: '€4.99 / 30 days' },
];
