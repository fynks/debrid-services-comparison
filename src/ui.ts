// Page chrome: theme toggle, mobile drawer, scroll-spy, back-to-top button,
// hash deep links, and service worker registration. All of these widgets are
// static markup in index.html; this module only wires their behaviour.

const THEME_KEY = 'theme';
const SCROLL_SPY_LINE = 120; // sticky header height + breathing room

export function initThemeToggle(): void {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const use = btn.querySelector('[data-theme-icon] use');

  const paint = (theme: 'light' | 'dark'): void => {
    btn.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    use?.setAttribute('href', theme === 'dark' ? '#i-sun' : '#i-moon');
  };

  paint(getTheme());
  btn.addEventListener('click', () => {
    const next = getTheme() === 'dark' ? 'light' : 'dark';
    setTheme(next);
    paint(next);
  });
}

function getTheme(): 'light' | 'dark' {
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'dark' || attr === 'light') return attr;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function setTheme(theme: 'light' | 'dark'): void {
  document.documentElement.setAttribute('data-theme', theme);
  document.documentElement.style.colorScheme = theme;
  try {
    window.localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* storage unavailable */
  }
}

export function initMobileNav(): void {
  const toggle = document.getElementById('mobile-nav-toggle');
  const drawer = document.getElementById('mobile-nav');
  if (!toggle || !drawer) return;

  toggle.setAttribute('aria-controls', 'mobile-nav');
  const setOpen = (open: boolean): void => {
    drawer.classList.toggle('hidden', !open);
    toggle.setAttribute('aria-expanded', String(open));
  };

  toggle.addEventListener('click', () => setOpen(drawer.classList.contains('hidden')));
  drawer.addEventListener('click', (e) => {
    if ((e.target as Element | null)?.closest?.('a[href^="#"]')) setOpen(false);
  });
  // Escape closes the drawer and returns focus to the toggle so keyboard
  // users are not stranded after dismissing it.
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !drawer.classList.contains('hidden')) {
      setOpen(false);
      toggle.focus();
    }
  });
}

export function initScrollSpy(): void {
  const links = document.querySelectorAll('[data-nav-link]');
  const sections = [
    ...new Set([...links].map((a) => (a as HTMLElement).dataset.navLink)),
  ]
    .map((id) => document.getElementById(id ?? ''))
    .filter((el): el is HTMLElement => el !== null);
  if (!links.length || !sections.length) return;

  /** section id -> has its top edge passed the highlight line? */
  const reached = new Set<string>();
  const paint = (): void => {
    let active = '';
    for (const sec of sections) if (reached.has(sec.id)) active = sec.id;
    for (const a of links) {
      const isActive = (a as HTMLElement).dataset.navLink === active;
      a.classList.toggle('text-foreground', isActive);
      a.classList.toggle('text-muted-foreground', !isActive);
      a.classList.toggle('bg-accent', isActive);
      if (isActive) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    }
  };

  // Shrink the root so it starts at the highlight line; sections above it are
  // reported as not intersecting, but their (negative) top still marks them as
  // reached — which keeps the last-passed section highlighted once it has
  // scrolled out of view.
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.boundingClientRect.top <= SCROLL_SPY_LINE) reached.add(entry.target.id);
        else reached.delete(entry.target.id);
      }
      paint();
    },
    { rootMargin: `-${SCROLL_SPY_LINE}px 0px 0px 0px`, threshold: 0 }
  );
  for (const sec of sections) observer.observe(sec);
}

export function initBackToTop(): void {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  let visible = false;
  const paint = (): void => {
    const next = window.scrollY > 600;
    if (next === visible) return;
    visible = next;
    btn.classList.toggle('opacity-100', next);
    btn.classList.toggle('translate-y-0', next);
    btn.classList.toggle('pointer-events-auto', next);
    btn.classList.toggle('opacity-0', !next);
    btn.classList.toggle('translate-y-2', !next);
    btn.classList.toggle('pointer-events-none', !next);
    btn.tabIndex = next ? 0 : -1;
  };

  btn.addEventListener('click', () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  });
  window.addEventListener('scroll', paint, { passive: true });
  paint();
}

/** Scroll to the section named in the URL hash once components have mounted. */
export function handleDeepLinks(): void {
  if (!window.location.hash) return;
  setTimeout(() => {
    document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 50);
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
