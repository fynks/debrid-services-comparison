// Page chrome: theme toggle, mobile nav drawer, scroll-spy, back-to-top,
// and service-worker registration. Markup lives in index.html; this only
// wires behavior.

import { lsGet, lsSet } from './dom.ts';

type Theme = 'light' | 'dark';

const THEME_KEY = 'theme';
const SPY_LINE = 120; // sticky header height + breathing room

function storedTheme(): Theme | null {
  const v = lsGet(THEME_KEY);
  return v === 'light' || v === 'dark' ? v : null;
}

function currentTheme(): Theme {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'light' || attr === 'dark') return attr;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function setTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
  lsSet(THEME_KEY, theme);
  setThemeColorMeta(theme);
}

// The media-scoped theme-color metas follow the OS scheme; an unqualified
// meta is added only when the user explicitly overrides the theme.
function setThemeColorMeta(theme: Theme | null): void {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]:not([media])');
  if (!theme) {
    meta?.remove();
    return;
  }
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.append(meta);
  }
  meta.content = theme === 'dark' ? '#0b1220' : '#ffffff';
}

function initThemeToggle(): void {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const use = btn.querySelector<SVGUseElement>('[data-theme-icon] use');

  const paint = (theme: Theme): void => {
    btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    use?.setAttribute('href', theme === 'dark' ? '#i-sun' : '#i-moon');
  };
  paint(currentTheme());
  if (storedTheme()) setThemeColorMeta(currentTheme());

  btn.addEventListener('click', () => {
    const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
    const commit = (): void => {
      setTheme(next);
      paint(next);
    };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduced && typeof document.startViewTransition === 'function') {
      document.startViewTransition(commit);
    } else {
      commit();
    }
  });

  // Follow OS scheme changes unless the user picked a theme explicitly.
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (storedTheme()) return;
    const theme: Theme = e.matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    paint(theme);
    setThemeColorMeta(null);
  });
}

function initMobileNav(): void {
  const toggle = document.getElementById('mobile-nav-toggle');
  const drawer = document.getElementById('mobile-nav') as HTMLDialogElement | null;
  if (!toggle || !drawer) return;

  toggle.setAttribute('aria-controls', 'mobile-nav');
  toggle.setAttribute('aria-expanded', 'false');
  const close = (): void => {
    if (drawer.open) drawer.close();
  };

  toggle.addEventListener('click', () => {
    if (drawer.open) {
      close();
      return;
    }
    if (typeof drawer.showModal === 'function') drawer.showModal();
    else drawer.setAttribute('open', '');
    toggle.setAttribute('aria-expanded', 'true');
  });
  // Native <dialog> handles focus trap and Escape; backdrop/link clicks close.
  drawer.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    if (target === drawer || target?.closest?.('a[href^="#"]')) close();
  });
  drawer.addEventListener('close', () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  });
}

function initScrollSpy(): void {
  const links = [...document.querySelectorAll<HTMLElement>('[data-nav-link]')];
  const ids = [...new Set(links.map((a) => a.dataset.navLink ?? ''))];
  const sections = ids
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);
  if (links.length === 0 || sections.length === 0) return;

  let activeId = '';
  const paint = (): void => {
    let active = '';
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= SPY_LINE) active = sec.id;
    }
    if (active === activeId) return;
    activeId = active;
    for (const link of links) {
      const on = link.dataset.navLink === active;
      link.classList.toggle('active', on);
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
  };

  let raf = 0;
  const onScroll = (): void => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      paint();
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  window.addEventListener('hashchange', onScroll);
  paint();
}

function initBackToTop(): void {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  // Visibility is a CSS scroll-driven animation; only the click needs JS.
  btn.addEventListener('click', () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });
}

/** Progressive enhancement: silent on failure. */
function registerServiceWorker(): void {
  if (import.meta.env.DEV || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch((err) => console.warn('SW registration failed:', err));
  });
}

/** Wire all page chrome. Call after sections are mounted. */
export function initChrome(): void {
  initThemeToggle();
  initMobileNav();
  initScrollSpy();
  initBackToTop();
  registerServiceWorker();
}
