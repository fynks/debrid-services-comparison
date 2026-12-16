// Page chrome: theme toggle, mobile drawer, scroll-spy, back-to-top button,
// and service worker registration. All of these widgets are static markup in
// index.html; this module only wires their behaviour. Hash deep links are
// native (sections are static, anchored with scroll-padding-top + smooth).

const THEME_KEY = 'theme';
const SCROLL_SPY_LINE = 120; // sticky header height + breathing room

function storedTheme(): 'light' | 'dark' | null {
  try {
    const value = window.localStorage.getItem(THEME_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

export function initThemeToggle(): void {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const use = btn.querySelector('[data-theme-icon] use');

  const paint = (theme: 'light' | 'dark'): void => {
    btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    use?.setAttribute('href', theme === 'dark' ? '#i-sun' : '#i-moon');
  };

  paint(getTheme());
  if (storedTheme()) setThemeColorMeta(getTheme());
  btn.addEventListener('click', () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    const commit = (): void => {
      setTheme(next);
      paint(next);
      setThemeColorMeta(next);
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
    const theme = e.matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    paint(theme);
    setThemeColorMeta(null);
  });
}

function getTheme(): 'light' | 'dark' {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'dark' || attr === 'light') return attr;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// The media-based theme-color metas follow the OS scheme; add an unqualified
// meta when the user explicitly overrides the theme.
function setThemeColorMeta(theme: 'light' | 'dark' | null): void {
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

function setTheme(theme: 'light' | 'dark'): void {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage unavailable */
  }
}

export function initMobileNav(): void {
  const toggle = document.getElementById('mobile-nav-toggle');
  const drawer = document.getElementById('mobile-nav') as HTMLDialogElement | null;
  if (!toggle || !drawer) return;

  toggle.setAttribute('aria-controls', 'mobile-nav');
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
  // Native <dialog> handles focus trap, Escape, and backdrop; clicking the
  // backdrop (the dialog element itself) or a link closes it.
  drawer.addEventListener('click', (e) => {
    const target = e.target as Element | null;
    if (target === drawer || target?.closest?.('a[href^="#"]')) close();
  });
  drawer.addEventListener('close', () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  });
}

export function initScrollSpy(): void {
  const links = [...document.querySelectorAll<HTMLElement>('[data-nav-link]')];
  const ids = [...new Set(links.map((a) => a.dataset.navLink ?? ''))];
  const sections = ids
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => el !== null);
  if (!links.length || !sections.length) return;

  let activeId: string | null = null;
  const paint = (): void => {
    // Last section whose top edge has crossed the highlight line.
    let active = '';
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= SCROLL_SPY_LINE) active = sec.id;
    }
    if (active === activeId) return;
    activeId = active;
    for (const a of links) {
      const isActive = a.dataset.navLink === active;
      a.classList.toggle('text-foreground', isActive);
      a.classList.toggle('text-muted-foreground', !isActive);
      a.classList.toggle('bg-accent', isActive);
      if (isActive) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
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

export function initBackToTop(): void {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;
  // Visibility is handled by a CSS scroll-driven animation; only the click
  // behaviour needs JS.
  btn.addEventListener('click', () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });
}

/** Register the PWA service worker. Silent on failure — it is a progressive enhancement. */
export function registerServiceWorker(): void {
  if (import.meta.env.DEV || !('serviceWorker' in navigator)) return;
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .catch((err) => console.warn('SW registration failed:', err));
  });
}
