// Shared rendering helpers: escaping, sprite icons, table scaffolding,
// support checkmarks, badges, alerts, storage, and strict element lookup.

import type { IconName } from './types.ts';
import { SERVICES, type ServiceId } from './data/services.ts';

const ESCAPES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

/** Escape a string for safe interpolation into HTML text or attributes. */
export function esc(value: string): string {
  return value.replace(/[&<>"]/g, (c) => ESCAPES[c] ?? c);
}

/** `<svg><use/></svg>` reference to the `#i-*` sprite in index.html. */
export function icon(name: IconName, cls: string, label?: string): string {
  return label === undefined
    ? `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`
    : `<svg class="${cls}" role="img" aria-label="${esc(label)}"><use href="#i-${name}"></use></svg>`;
}

/** Query an element that must exist; fail loudly instead of null-checking. */
export function qs<T extends Element>(root: ParentNode, selector: string): T {
  const el = root.querySelector<T>(selector);
  if (!el) throw new Error(`Missing element: ${selector}`);
  return el;
}

/** Column header cell (`<th>` styling lives in globals.css). */
export function th(label: string, cls = ''): string {
  return `<th scope="col"${cls ? ` class="${cls}"` : ''}>${esc(label)}</th>`;
}

/** Wrapped data table with a screen-reader name. `head` is the header row HTML. */
export function table(label: string, head: string, body: string, cls = ''): string {
  return `<div class="tbl-wrap"><table class="data-table${cls ? ` ${cls}` : ''}" aria-label="${esc(label)}"><caption class="sr-only">${esc(label)}</caption><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
}

/** External link (new tab, no referrer). */
export function ext(url: string, label: string, cls = ''): string {
  return `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer"${cls ? ` class="${cls}"` : ''}>${esc(label)}</a>`;
}

export type Tone = 'muted' | 'success' | 'info' | 'warning';

/** Small pill label (see `.badge` in globals.css). */
export function badge(text: string, tone: Tone = 'muted'): string {
  return `<span class="badge badge-${tone}">${esc(text)}</span>`;
}

export type AlertKind = 'info' | 'warn' | 'tip';

/** Alert box; `body` is trusted HTML built by the caller. */
export function alert(kind: AlertKind, body: string, iconName: IconName): string {
  const role = kind === 'warn' ? 'alert' : 'status';
  return `<div role="${role}" class="alert alert-${kind}">${icon(iconName, 'h-5 w-5 shrink-0')}<div class="alert-body">${body}</div></div>`;
}

/**
 * Host-support cell shared by the host matrix and the comparison table:
 * a checkmark (linked to the service status page when one is known)
 * or a muted dash when unsupported.
 */
export function supportCell(service: ServiceId, host: string, supported: boolean): string {
  const name = SERVICES[service].name;
  if (!supported) {
    return `<td class="center text-muted-foreground select-none" aria-label="${esc(host)} not supported by ${esc(name)}">-</td>`;
  }
  const check = icon('check', 'h-4 w-4 text-success');
  const url = SERVICES[service].statusPage;
  if (!url) {
    return `<td class="center">${icon('check', 'h-4 w-4 text-success', `${host} supported by ${name}`)}</td>`;
  }
  return `<td class="center"><a href="${esc(url)}" target="_blank" rel="noopener noreferrer" class="check-link" title="Check live status for ${esc(name)}" aria-label="${esc(host)} supported by ${esc(name)}. Open status page">${check}</a></td>`;
}

/** Web Storage wrappers: storage can throw (private mode, QuotaExceeded). */
export function lsGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}
export function lsSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
}
export function ssGet(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}
export function ssSet(key: string, value: string): void {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
}
