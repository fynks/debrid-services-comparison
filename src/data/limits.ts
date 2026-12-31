// Per-service limits and restrictions. "Not stated" means the provider does
// not publish a figure on a page we could verify, not that no limit exists.
// See the source links in README.md and CONTRIBUTING.md before changing values.

import type { ServiceId } from './services.ts';

export interface ServiceLimitRow {
  service: ServiceId;
  slots: string;
  maxSize: string;
  caps: string;
  ipPolicy: string;
  freeTier: string;
  apiLimits: string;
}

export const SERVICE_LIMITS = [
  {
    service: 'AllDebrid',
    slots: '30 active magnets (1,000 total)',
    maxSize: 'Not stated',
    caps: '18 hosts have daily quotas, for example Mega 250 GB',
    ipPolicy: 'Any IP; datacenter blocked, VPN needs approval',
    freeTier: '7 days or 25 GB, SMS verification',
    apiLimits: '12 requests/s, 600 requests/min',
  },
  {
    service: 'Real-Debrid',
    slots: '100 active torrents',
    maxSize: '2 TB',
    caps: '72 hours to finish; no bandwidth cap',
    ipPolicy: 'IP tracked, sharing flagged; VPS needs Remote Traffic',
    freeTier: 'None',
    apiLimits: 'Not stated',
  },
  {
    service: 'TorBox',
    slots: '1 / 3 / 5 / 10 by tier',
    maxSize: '10 GB / 200 GB / 200 GB / 1 TB',
    caps: 'Abuse floors 5 / 10 / 20 / 30 TB per month',
    ipPolicy: 'No IP restrictions',
    freeTier: '10 downloads/month, 24h cooldown',
    apiLimits: 'Not stated',
  },
  {
    service: 'Premiumize',
    slots: 'Not stated',
    maxSize: '1 TB cloud storage',
    caps: '1,000 points max (1 point = 1 GB), +100 points/day',
    ipPolicy: 'API keys and links work from any IP',
    freeTier: 'None',
    apiLimits: 'Not stated',
  },
  {
    service: 'Debrid-Link',
    slots: '20 active torrents',
    maxSize: '1 TB per torrent, 2,500 files',
    caps: '50 uncached torrents/day, 400 GB/day',
    ipPolicy: 'Any IP',
    freeTier: 'None',
    apiLimits: 'Not stated',
  },
  {
    service: 'LinkSnappy',
    slots: 'Not stated',
    maxSize: 'Not stated',
    caps: 'Data limits on a few hosts only',
    ipPolicy: 'Links locked to generating IP; VPN allowed',
    freeTier: 'None',
    apiLimits: 'Not stated',
  },
  {
    service: 'Mega-Debrid',
    slots: '20 simultaneous downloads',
    maxSize: '500 GB (auto-split at 200 GB)',
    caps: '100 downloads/day',
    ipPolicy: 'Not stated',
    freeTier: 'Test quota on signup',
    apiLimits: 'Not stated',
  },
  {
    service: 'Deepbrid',
    slots: '50 active torrents',
    maxSize: '200 GB max download',
    caps: 'Unlimited bandwidth',
    ipPolicy: 'VPN allowed on premium',
    freeTier: '5 links/day',
    apiLimits: 'Not stated',
  },
  {
    service: 'High-Way',
    slots: '20 / 40 / 80 by tier, 10 without a plan',
    maxSize: '300 GB torrent',
    caps: '200 GB / 1 TB / fair-use host traffic (unused rolls over to 400 GB / 2 TB)',
    ipPolicy: 'Not stated',
    freeTier: 'Limited hosts',
    apiLimits: 'Not stated',
  },
  {
    service: 'World-Debrid',
    slots: 'Not stated',
    maxSize: 'Not stated',
    caps: 'Not stated',
    ipPolicy: 'Not stated',
    freeTier: '1 link/month',
    apiLimits: 'Not stated',
  },
  {
    service: 'Torrin',
    slots: '1 / 2 / 4 / 8 by tier',
    maxSize: '50 GB / 100 GB / 250 GB / 1 TB',
    caps: '500 GB / 2 TB / 4 TB / 8 TB uncached ingest per month',
    ipPolicy: 'Server-side VPN, IP never exposed',
    freeTier: '3-day trial',
    apiLimits: 'Not published for the hosted service',
  },
  {
    service: 'Cocoleech',
    slots: 'Not stated',
    maxSize: 'Not stated',
    caps: 'Per-hoster daily quotas, 2 GB to unlimited',
    ipPolicy: 'VPN included; no account sharing',
    freeTier: '1 download per 30 days for eligible accounts',
    apiLimits: 'Not published',
  },
] satisfies ServiceLimitRow[];
