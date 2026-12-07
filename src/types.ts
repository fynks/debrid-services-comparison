// Shared types for the build-time host matrix and DOM icon names.

import type { ServiceId } from './data/services.ts';

/** Every icon name available from the inline `#i-*` sprite in index.html. */
export type IconName =
  | 'alert-triangle'
  | 'arrow-up-right'
  | 'banknote'
  | 'check'
  | 'chevron-down'
  | 'database'
  | 'download'
  | 'external-link'
  | 'file-text'
  | 'gauge'
  | 'globe'
  | 'heart'
  | 'network'
  | 'play'
  | 'rotate-ccw'
  | 'scale'
  | 'search'
  | 'smartphone'
  | 'star'
  | 'tv'
  | 'users'
  | 'x';

/** Optimized JSON produced by scripts/optimize-json.ts. In `supported`, bit `i`
 *  (`1 << i`) is set when `services[i]` supports the host. */
export interface OptimizedHostsData {
  services: ServiceId[];
  hostCount: number;
  supported: Record<string, number>;
}
