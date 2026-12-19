// Build-time JSON optimizer for host support matrices.
//
// Converts verbose per-host `{ [service]: "✅" | "❌" }` dictionaries in
// `data/*.json` into compact `{ services, hostCount, supported }` payloads in
// `src/json/*-optimized.json`, where `supported[host]` is a bitmask with bit
// `i` set when `services[i]` supports the host.

import { basename, resolve } from 'node:path';
import { SERVICES, SERVICE_ORDER, type ServiceId } from '../src/data/services.ts';
import type { OptimizedHostsData } from '../src/types.ts';

const ROOT = resolve(import.meta.dirname, '..');

/** Known aliases in raw source files mapped to canonical ServiceId. */
const SERVICE_ALIASES: Record<string, ServiceId> = { RealDebrid: 'Real-Debrid' };

export const DEFAULT_TARGETS: Array<{ input: string; output: string }> = [
  { input: resolve(ROOT, 'data/file-hosts.json'), output: resolve(ROOT, 'src/json/file-hosts-optimized.json') },
  { input: resolve(ROOT, 'data/adult-hosts.json'), output: resolve(ROOT, 'src/json/adult-hosts-optimized.json') },
];

function serviceIdOf(rawName: string, sourceFile: string): ServiceId {
  const canonical = (SERVICE_ALIASES[rawName] ?? rawName) as ServiceId;
  if (!(canonical in SERVICES)) {
    throw new Error(
      `Unknown service "${rawName}" in ${sourceFile}. Expected one of: ${SERVICE_ORDER.join(', ')}`
    );
  }
  return canonical;
}

export async function optimizeHostsFile(inputPath: string, outputPath: string): Promise<void> {
  const rawText = await Bun.file(inputPath).text();
  const rawData = JSON.parse(rawText) as Record<string, Record<string, unknown>>;

  const discovered = new Set<ServiceId>();
  for (const row of Object.values(rawData)) {
    for (const key of Object.keys(row)) discovered.add(serviceIdOf(key, inputPath));
  }
  const services: ServiceId[] = [
    ...SERVICE_ORDER.filter((s) => discovered.has(s)),
    ...[...discovered].filter((s) => !SERVICE_ORDER.includes(s)).sort(),
  ];
  const serviceIndex = new Map<ServiceId, number>(services.map((s, i) => [s, i]));

  // Pre-sort hosts with localeCompare so default ascending order is baked in.
  const hosts = Object.keys(rawData).sort((a, b) => a.localeCompare(b));
  const supported: Record<string, number> = {};

  for (const host of hosts) {
    let mask = 0;
    for (const [rawService, value] of Object.entries(rawData[host] ?? {})) {
      if (value === '✅' || value === true || value === 1) {
        mask |= 1 << serviceIndex.get(serviceIdOf(rawService, inputPath))!;
      }
    }
    supported[host] = mask;
  }

  const outputData: OptimizedHostsData = { services, hostCount: hosts.length, supported };
  const serialized = JSON.stringify(outputData);
  // Bun.write creates missing parent directories. Reading the previous payload
  // through Bun.file skips the write entirely when nothing changed, so the
  // dev-server watcher doesn't churn on no-op edits.
  const previous = await Bun.file(outputPath).text().catch(() => null);
  const updated = previous !== serialized;
  if (updated) await Bun.write(outputPath, serialized);

  const originalBytes = Buffer.byteLength(rawText, 'utf8');
  const optimizedBytes = Buffer.byteLength(serialized, 'utf8');
  const reduction = originalBytes > 0 ? (((originalBytes - optimizedBytes) / originalBytes) * 100).toFixed(1) : '0';
  console.log(
    `[optimize-json] ${basename(inputPath)} → ${basename(outputPath)} (${updated ? 'wrote' : 'up-to-date'}): ` +
      `${hosts.length} hosts, ${services.length} services, ` +
      `${originalBytes.toLocaleString()}B → ${optimizedBytes.toLocaleString()}B (-${reduction}%)`
  );
}

export async function optimizeAllHosts(): Promise<void> {
  for (const { input, output } of DEFAULT_TARGETS) await optimizeHostsFile(input, output);
}

if (import.meta.main) await optimizeAllHosts();
