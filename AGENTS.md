# debrid-services-comparison

Static, backend-free Vite site comparing debrid services. `index.html` is the shell; `src/main.ts` fills its `[data-mount]` slots with components and wires up interactions.

## Commands

- `bun install`: install deps; commit the regenerated `bun.lock` when dependencies change (CI installs with `--frozen-lockfile`)
- `bun run dev`: local dev server
- `bun test`: Bun's built-in test runner
- `bun lint`: Bun 1.5's built-in linter (zero config, also wired into `verify`)
- `bun run typecheck`: `bun check`, Bun's built-in type checker
- `bun run typecheck:tsc`: the `typescript` package's native `tsc` (same errors, cross-check)
- `bun run verify`: typecheck + lint + tests + build; run before any PR
- `bun run build` / `bun run preview`: production build and preview

Bun is the package manager. Use `bun run <script>` for anything in `package.json`. Toolchain versions are pinned in `.bun-version` and `.nvmrc` / `.node-version`. TypeScript 7.x (the native Go compiler) ships as the `typescript` devDependency for editors and the `tsc` cross-check; `bun check` is Bun's built-in checker and doesn't need the package installed. Vite runs on Bun's runtime via `bun run --bun`, because the `vite` bin's `node` shebang would otherwise pick up Node.

## Where things live

- `index.html`: static copy, SEO metadata, inline `#i-*` SVG sprite, `[data-mount]` slots.
- `src/main.ts`: mount order matters. Counts and components mount before scroll spy measures offsets.
- `src/data/*.ts`: typed source for service metadata, pricing, limits, policies, resources. Types live next to their data; `src/types.ts` holds only the shared ones (`OptimizedHostsData`, `IconName`).
- `data/*.json` → `scripts/optimize-json.ts` → `src/json/*-optimized.json`. Edit the raw `data/` files only; the optimized files are generated before `typecheck`.
- `src/dom.ts` (escaping, `#i-*` sprite icons, shared table/badge/alert renderers, storage), `src/search.ts` (fuzzy host matching), `src/ui.ts` (theme, nav, scroll spy, back-to-top, deep links, service worker).
- `src/components/`: `host-table.ts` (searchable host matrix), `compare.ts` (side-by-side), `tables.ts` (pricing/limits/usenet/policies), `cards.ts` (status/speed/resources/disclaimers).
- `src/styles/globals.css`: Tailwind 4 + theme tokens; theme flips via `data-theme` on `<html>`. Shared component classes (`.btn`, `.card`, `.badge`, `.field`, `.alert`, `.data-table`, `.lnk`, `.nav-link`) live in `@layer components` at the end — prefer them over per-element utilities.
- `README.md`, `Adult-hosts.md`: hand-maintained tables. Keep them in sync with `src/data/` and `data/`, and update the "Last updated" line.
- `dist/`: generated output, never edit directly.

## Conventions

- Stay factual and neutral. Back every price, host, or policy change with an official source; prices change often, so recheck before editing.
- Report user-reported problems as a `role="alert"` warning linking to the GitHub issue (see the Deepbrid/issue #43 warning), not as established fact.
- Reuse the `#i-*` icons and the component classes in `globals.css` instead of inventing new per-element styling.
- Components render trusted HTML strings from the typed data files and commit them in one shot; escape every interpolated value with `esc()` and wire behaviour through delegated listeners.
- Adding or renaming a service means updating `src/data/services.ts` (`SERVICE_ORDER`), the raw host JSON, the pricing/limits/policy data, and the README/Adult-hosts tables, then running `bun run verify`.
- Service IDs are canonical strings; the alias map in `optimize-json.ts` handles legacy names from raw data.
