// Canonical service roster. `id` and `name` are identical strings kept once
// here; every other data file references services by these IDs.

export type ServiceId =
  | 'AllDebrid'
  | 'Real-Debrid'
  | 'TorBox'
  | 'Premiumize'
  | 'Debrid-Link'
  | 'LinkSnappy'
  | 'Mega-Debrid'
  | 'Deepbrid'
  | 'High-Way'
  | 'World-Debrid'
  | 'Torrin'
  | 'Cocoleech';

export interface Service {
  name: string;
  /** Live status page linked from supported-host checkmarks. */
  statusPage?: string;
}

export const SERVICES: Record<ServiceId, Service> = {
  AllDebrid: {
    name: 'AllDebrid',
    statusPage: 'https://alldebrid.com/status/',
  },
  'Real-Debrid': {
    name: 'Real-Debrid',
    statusPage: 'https://real-debrid.com/compare',
  },
  TorBox: {
    name: 'TorBox',
    statusPage: 'https://torbox.app/hosters',
  },
  Premiumize: {
    name: 'Premiumize',
    statusPage: 'https://www.premiumize.me/services',
  },
  'Debrid-Link': {
    name: 'Debrid-Link',
    statusPage: 'https://debrid-link.com/webapp/status',
  },
  LinkSnappy: {
    name: 'LinkSnappy',
    statusPage: 'https://linksnappy.com/myaccount/status',
  },
  'Mega-Debrid': {
    name: 'Mega-Debrid',
    statusPage: 'https://www.mega-debrid.eu/index.php?page=hebergeurs',
  },
  Deepbrid: {
    name: 'Deepbrid',
    statusPage: 'https://www.deepbrid.com/status',
  },
  'High-Way': {
    name: 'High-Way',
    statusPage: 'https://cloud.high-way.me/service-status.php',
  },
  'World-Debrid': {
    name: 'World-Debrid',
    statusPage: 'https://world-debrid.com/en/statut',
  },
  Torrin: {
    name: 'Torrin',
  },
  Cocoleech: {
    name: 'Cocoleech',
  },
};

/** Default display order of services across the site. */
export const SERVICE_ORDER = [
  'AllDebrid',
  'Real-Debrid',
  'TorBox',
  'Premiumize',
  'Debrid-Link',
  'LinkSnappy',
  'Mega-Debrid',
  'Deepbrid',
  'High-Way',
  'World-Debrid',
  'Torrin',
  'Cocoleech',
] as const satisfies readonly ServiceId[];
