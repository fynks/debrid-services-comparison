// Rendering helpers. Components build trusted HTML strings from the typed
// data files and commit them with one innerHTML/replaceChildren call.

import type { IconName } from './types.ts';

/** Escape a string for safe interpolation into HTML text or attributes. */
export function esc(value: string): string {
  return value.replace(
    /[&<>"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] as string
  );
}

/** `<svg><use/></svg>` reference to the `#i-*` sprite in index.html. */
export function icon(name: IconName, cls: string, label?: string): string {
  return label === undefined
    ? `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`
    : `<svg class="${cls}" role="img" aria-label="${esc(label)}"><use href="#i-${name}"></use></svg>`;
}

/** Column header cell. */
export function th(label: string, extra = ''): string {
  return `<th scope="col" class="${['px-3 py-2 text-left text-xs font-medium text-muted-foreground', extra].filter(Boolean).join(' ')}">${esc(label)}</th>`;
}
