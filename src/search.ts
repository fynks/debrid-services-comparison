// Hostname extraction and fuzzy matching for the host-table search box.
// Handles pasted URLs ("https://rapidgator.net/file/abc") and bare domains.

const MULTI_LEVEL_TLDS = new Set([
  'co.uk',
  'com.au',
  'co.nz',
  'co.za',
  'com.br',
  'co.jp',
]);

const SCHEME_RE = /^https?:\/\//i;
const DOMAIN_RE = /([a-z0-9-]+\.(?:[a-z]{2,}\.)?[a-z]{2,})/i;
const WWW_RE = /^www\d*\./i;
const NON_ALNUM_RE = /[^a-z0-9]/g;
const HOST_PREFIX_RE = /^(www|ftp|cdn|dl|download|file|files|upload|uploads)\d*/g;
const TRAILING_DIGITS_RE = /\d+$/g;

/**
 * Extract the bare registrable label (lowercased, no TLD, no `www.`) from a
 * URL or hostname. Returns null if no recognizable domain is present.
 *
 *   extractHostnameFromURL('https://www.rapidgator.net/file/abc') // 'rapidgator'
 *   extractHostnameFromURL('rapidgator.net')                      // 'rapidgator'
 */
export function extractHostnameFromURL(input: string): string | null {
  const raw = input.trim();
  const candidate = SCHEME_RE.test(raw) ? raw : raw.match(DOMAIN_RE)?.[0];
  if (!candidate) return null;

  let hostname: string;
  try {
    hostname = new URL(SCHEME_RE.test(candidate) ? candidate : `https://${candidate}`).hostname;
  } catch {
    return null;
  }
  hostname = hostname.toLowerCase().replace(WWW_RE, '');

  const parts = hostname.split('.');
  if (parts.length < 2) return parts[0] ?? null;
  if (MULTI_LEVEL_TLDS.has(parts.slice(-2).join('.'))) {
    return parts.at(-3) ?? parts[0] ?? null;
  }
  return parts.at(-2) ?? null;
}

/** Case-fold and strip diacritics so "Méga" matches "mega". */
export function normalizeText(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase();
}

/** Strip non-alphanumerics, common host prefixes, and trailing digits. */
export function normalizeHostname(hostname: string): string {
  return normalizeText(hostname)
    .replace(NON_ALNUM_RE, '')
    .replace(HOST_PREFIX_RE, '')
    .replace(TRAILING_DIGITS_RE, '');
}

/** Iterative Levenshtein distance, O(n) space. */
export function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;

  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  let curr = new Array<number>(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      curr[j] =
        a.charCodeAt(i - 1) === b.charCodeAt(j - 1)
          ? prev[j - 1]!
          : Math.min(prev[j - 1]!, curr[j - 1]!, prev[j]!) + 1;
    }
    [prev, curr] = [curr, prev];
  }
  return prev[b.length]!;
}

/** Score 0–100 on already-normalized hostnames; higher means more likely a match. */
export function similarityScore(host: string, needle: string): number {
  if (!needle) return 100;
  if (!host || !needle) return 0;
  if (host === needle) return 100;
  const longer = Math.max(host.length, needle.length);
  if (host.includes(needle) || needle.includes(host)) {
    return Math.round((Math.min(host.length, needle.length) / longer) * 95);
  }
  let matching = 0;
  const min = Math.min(host.length, needle.length);
  while (matching < min && host[matching] === needle[matching]) matching++;
  if (matching >= 3) {
    return Math.round((matching / longer) * 85);
  }
  return Math.max(
    0,
    Math.round((1 - levenshteinDistance(host, needle) / longer) * 80)
  );
}
