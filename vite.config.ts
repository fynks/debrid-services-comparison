// Vite config + build pipeline. The plugin keeps `src/json/*-optimized.json`
// in sync with `data/*.json` (with HMR on source edits), compacts the HTML in
// production builds, inlines the stylesheet for a single-request first paint,
// preloads the entry chunk from the top of <head>, and emits a self-contained
// `dist/sw.js` keyed by the build's content hash.

import { defineConfig, type Plugin } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { DEFAULT_TARGETS, optimizeAllHosts, optimizeHostsFile } from './scripts/optimize-json.ts';

const HTML_COMMENT_RE = /<!--[\s\S]*?-->/g;
const JSON_LD_SCRIPT_RE = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
const LEADING_INDENT_RE = /^[ \t]+/gm;
const BLANK_LINES_RE = /\n{2,}/g;
const ENTRY_SCRIPT_RE = /<script type="module"[^>]*src="([^"]+)"[^>]*>/;
const FONT_PRELOAD_RE = /<link rel="preload" as="font"[^>]*>/;
const CROSSORIGIN_RE = /\bcrossorigin\b/;
const STYLE_CLOSE_RE = /<\/style/i;
const APP_STYLES_RE = /<meta name="app-styles"[^>]*>/;

/** Remove the tag containing `needle` without building a per-file RegExp. */
function removeTagContaining(html: string, needle: string): string {
  const at = html.indexOf(needle);
  if (at === -1) return html;
  const start = html.lastIndexOf('<', at);
  const end = html.indexOf('>', at);
  if (start === -1 || end === -1 || start > at) return html;
  return html.slice(0, start) + html.slice(end + 1);
}

function buildPipelinePlugin(): Plugin {
  const inputToOutput = new Map(
    DEFAULT_TARGETS.map(({ input, output }) => [path.resolve(input), path.resolve(output)])
  );
  let isBuild = false;

  return {
    name: 'debrid-build-pipeline',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    buildStart() {
      return optimizeAllHosts();
    },
    configureServer(server) {
      for (const inputPath of inputToOutput.keys()) server.watcher.add(inputPath);
      server.watcher.on('change', (changedPath) => {
        const outputPath = inputToOutput.get(path.resolve(changedPath));
        if (outputPath) {
          optimizeHostsFile(path.resolve(changedPath), outputPath).catch((error: unknown) => {
            console.error('[optimize-json]', error);
          });
        }
      });
    },
    transformIndexHtml(html) {
      if (!isBuild) return html;
      return html
        .replace(HTML_COMMENT_RE, '')
        .replace(JSON_LD_SCRIPT_RE, (_, json) => `<script type="application/ld+json">${JSON.stringify(JSON.parse(json))}</script>`)
        .replace(LEADING_INDENT_RE, '')
        .replace(BLANK_LINES_RE, '\n')
        .trim();
    },
    closeBundle() {
      if (!isBuild) return;
      const distDir = path.resolve(process.cwd(), 'dist');
      if (!existsSync(distDir)) return;

      const hash = createHash('sha256');
      for (const sub of ['assets/js', 'assets/css']) {
        const dir = path.join(distDir, sub);
        if (existsSync(dir)) for (const f of readdirSync(dir).sort()) hash.update(f);
      }
      writeFileSync(path.join(distDir, 'sw.js'), swSource(hash.digest('hex').slice(0, 8)), 'utf8');
      preloadEntryScript(distDir);
      inlineStylesheets(distDir);
    },
  };
}

/** Cache-first service worker with a network-first HTML fallback. */
function swSource(version: string): string {
  return `const CACHE_VERSION='debrid-v-${version}';
const STATIC_CACHE=CACHE_VERSION+'-static';
const HTML_CACHE=CACHE_VERSION+'-html';
const STATIC_EXT_RE=/\\.(?:png|jpg|jpeg|gif|webp|svg|ico|woff2?|ttf|otf)$/i;
const FALLBACK_ICON_RE=/\\.(?:png|jpg|jpeg|gif|webp|svg|ico)$/i;
function respondWithHtml(e,req){
  e.respondWith((async()=>{
    const cachePromise=caches.open(HTML_CACHE);
    try{
      const ctrl=new AbortController();
      const timer=setTimeout(()=>ctrl.abort(),3000);
      const res=await fetch(req,{signal:ctrl.signal});
      clearTimeout(timer);
      if(res&&res.ok)(await cachePromise).put(req,res.clone());
      return res;
    }catch{
      const cache=await cachePromise;
      return (await cache.match(req))||(await cache.match('/'))||Response.error();
    }
  })());
}
self.addEventListener('install',()=>{self.skipWaiting()});
self.addEventListener('activate',e=>{
  e.waitUntil(
    caches.keys().then(keys=>Promise.all(
      keys.filter(k=>!k.startsWith(CACHE_VERSION)).map(k=>caches.delete(k))
    )).then(()=>self.clients.claim())
  );
});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET')return;
  if(req.mode==='navigate'){
    respondWithHtml(e,req);
    return;
  }
  const url=new URL(req.url);
  if(url.pathname.endsWith('.html')){
    respondWithHtml(e,req);
    return;
  }
  const isStatic=
    url.pathname.startsWith('/assets/')||
    url.pathname.startsWith('/fonts/')||
    STATIC_EXT_RE.test(url.pathname);
  if(isStatic){
    // Stale-while-revalidate: cached assets answer immediately, and a
    // background revalidation refreshes the cache for the next visit.
    e.waitUntil(caches.open(STATIC_CACHE).then(async cache=>{
      if(!(await cache.match(req)))return;
      try{
        const res=await fetch(req);
        if(res&&(res.ok||res.type==='opaque'))cache.put(req,res.clone());
      }catch{}
    }));
    e.respondWith((async()=>{
      const cache=await caches.open(STATIC_CACHE);
      const cached=await cache.match(req);
      if(cached)return cached;
      try{
        const res=await fetch(req);
        if(res&&(res.ok||res.type==='opaque'))cache.put(req,res.clone());
        return res;
      }catch{
        if(FALLBACK_ICON_RE.test(url.pathname)){
          return (await cache.match('/favicon.svg'))||Response.error();
        }
        return Response.error();
      }
    })());
  }
});
`;
}

/**
 * Add a `<link rel="modulepreload">` for the entry chunk at the very top of
 * `<head>`, so the bundle starts fetching before the parser has consumed the
 * whole (stylesheet-inlined) head. Credentials mode must match the script tag
 * or the preload is discarded and the module is fetched twice.
 */
function preloadEntryScript(distDir: string): void {
  const htmlPath = path.join(distDir, 'index.html');
  if (!existsSync(htmlPath)) return;
  const html = readFileSync(htmlPath, 'utf8');
  if (html.includes('rel="modulepreload"')) return;
  const entry = html.match(ENTRY_SCRIPT_RE);
  if (!entry || !FONT_PRELOAD_RE.test(html)) return;
  const crossorigin = CROSSORIGIN_RE.test(entry[0]) ? ' crossorigin' : '';
  writeFileSync(
    htmlPath,
    html.replace(FONT_PRELOAD_RE, (match) => match + `<link rel="modulepreload"${crossorigin} href="${entry[1]}">`),
    'utf8'
  );
  console.log(`[modulepreload] ${entry[1]} → preloaded from the top of <head>`);
}

/**
 * Inline every emitted stylesheet into `<head>` and drop the standalone files:
 * the whole critical path collapses to a single request and brotli/gzip
 * compresses CSS better alongside the HTML.
 */
function inlineStylesheets(distDir: string): void {
  const htmlPath = path.join(distDir, 'index.html');
  const cssDir = path.join(distDir, 'assets', 'css');
  if (!existsSync(htmlPath) || !existsSync(cssDir)) return;

  let html = readFileSync(htmlPath, 'utf8');
  for (const file of readdirSync(cssDir).filter((f) => f.endsWith('.css')).sort()) {
    const hrefNeedle = `href="/assets/css/${file}"`;
    if (!html.includes(hrefNeedle)) continue;
    const css = readFileSync(path.join(cssDir, file), 'utf8');
    if (STYLE_CLOSE_RE.test(css)) {
      throw new Error(`[inline-css] ${file} contains "</style", which cannot be inlined safely.`);
    }
    html = removeTagContaining(html, hrefNeedle);
    // Inline at the `<meta name="app-styles">` marker right after the font
    // preload and entry script, keeping those requests at the top of <head>.
    if (!APP_STYLES_RE.test(html)) {
      throw new Error('[inline-css] could not find <meta name="app-styles"> to inline the stylesheet into.');
    }
    html = html.replace(APP_STYLES_RE, `<style>${css}</style>`);
    rmSync(path.join(cssDir, file));
    console.log(`[inline-css] ${file} → inlined into index.html (${css.length.toLocaleString()}B raw)`);
  }
  writeFileSync(htmlPath, html, 'utf8');
  if (existsSync(cssDir) && readdirSync(cssDir).length === 0) rmSync(cssDir, { recursive: true });
}

export default defineConfig({
  root: '.',
  base: '/',
  publicDir: 'public',

  plugins: [buildPipelinePlugin(), tailwindcss()],

  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    cssCodeSplit: true,
    target: 'es2025',
    modulePreload: false,
    rolldownOptions: {
      output: {
        entryFileNames: 'assets/js/[name]-[hash].js',
        chunkFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: ({ name }: { name?: string }) =>
          name?.endsWith('.css') ? 'assets/css/[name]-[hash][extname]' : 'assets/[name]-[hash][extname]',
      },
    },
  },

  server: {
    open: false,
    host: true,
    allowedHosts: true,
  },
});
