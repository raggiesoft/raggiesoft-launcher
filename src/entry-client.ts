/**
 * @license MIT
 * ============================================================================
 * src/entry-client.ts — Fluent UI Web Components, Router & 9-Language Sync
 * Property: https://launcher.raggiesoft.com (raggiesoft-launcher)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL FLUENT WEB COMPONENTS & I18N GUIDE):
 *   What happens when this script loads in a visitor's browser?
 *     1. Registers Microsoft's official Fluent UI Web Components (`<fluent-card>`,
 *        `<fluent-button>`, `<fluent-badge>`, `<fluent-divider>`) powered by
 *        `@microsoft/fast-element`.
 *     2. Reads the visitor's remembered RaggieSoft language (`rs_valdaura_locale`)
 *        across all 9 supported consumer languages (`en-us`, `x-valdauran`,
 *        `fr-ca`, `en-gb`, `en-ca`, `de`, `fr`, `cs`, `la`), re-rendering the
 *        current route immediately if non-`en-us` and listening to
 *        `rs:locale-change` for instant zero-reload language switching!
 *     3. Synchronizes Fluent's `baseLayerLuminance` design token (`LightMode` vs.
 *        `DarkMode`) with `prefers-color-scheme` and our two-state theme toggle.
 *     4. Wires instant client-side navigation between `/`, `/apps`, `/updates`,
 *        `/cleanup`, and `/faq` plus live category & keyword filtering on `/apps`.
 * ============================================================================
 */

import {
  baseLayerLuminance,
  fluentBadge,
  fluentButton,
  fluentCard,
  fluentDivider,
  provideFluentDesignSystem,
  StandardLuminance
} from '@fluentui/web-components';
import { LAUNCHER_ROUTES, type AppCategory } from './data/launcherData';
import {
  getLauncherStrings,
  LAUNCHER_BCP47,
  normalizeLauncherLocale,
  type LauncherLocale
} from './data/launcherI18n';
import { normalizeLauncherPath, renderAppsGridHtml, renderRoute } from './entry-server';

// Step 1: Register Fluent UI Web Components once with the browser's CustomElementRegistry.
provideFluentDesignSystem().register(
  fluentCard(),
  fluentButton(),
  fluentBadge(),
  fluentDivider()
);

// Step 2: Detect & Synchronize Active 9-Language Network Locale.
function detectActiveLocale(): LauncherLocale {
  const win = window as unknown as {
    RaggieSoftI18n?: { getLocale?: () => string };
  };
  if (win.RaggieSoftI18n && typeof win.RaggieSoftI18n.getLocale === 'function') {
    return normalizeLauncherLocale(win.RaggieSoftI18n.getLocale());
  }
  try {
    const m = (document.cookie || '').match(/(?:^|;\s*)rs_valdaura_locale=([^;]+)/);
    if (m && m[1]) return normalizeLauncherLocale(decodeURIComponent(m[1]));
  } catch {}
  try {
    const ls = localStorage.getItem('rs_valdaura_locale');
    if (ls) return normalizeLauncherLocale(ls);
  } catch {}
  return 'en-us';
}

let activeLocale: LauncherLocale = detectActiveLocale();

function syncDocumentLocale(locale: LauncherLocale, normalizedPath: string): void {
  const root = document.documentElement;
  root.setAttribute('lang', LAUNCHER_BCP47[locale] || 'en-US');
  root.setAttribute('data-site-locale', locale);
  const existingMeta = document.querySelector('meta[name="google"][data-rs-valdauran-notranslate]');
  if (locale === 'x-valdauran') {
    root.setAttribute('translate', 'no');
    root.classList.add('notranslate');
    if (!existingMeta && document.head) {
      const meta = document.createElement('meta');
      meta.setAttribute('name', 'google');
      meta.setAttribute('content', 'notranslate');
      meta.setAttribute('data-rs-valdauran-notranslate', '1');
      document.head.appendChild(meta);
    }
  } else {
    if (root.getAttribute('translate') === 'no') root.removeAttribute('translate');
    root.classList.remove('notranslate');
    existingMeta?.parentNode?.removeChild(existingMeta);
  }

  const s = getLauncherStrings(locale);
  const skipEl = document.querySelector<HTMLAnchorElement>('a.fl-skip-link[href="#main-content"]');
  if (skipEl) {
    skipEl.textContent = s.skipToMain;
  }
  const meta = LAUNCHER_ROUTES.find((r) => r.path === normalizedPath);
  document.title = s.pageTitles[normalizedPath] || meta?.seoTitle || 'RaggieSoft Launcher';
}

// Step 3: Color-Scheme & Fluent Luminance Synchronizer (`modern-web-guidance` two-state toggle).
function getSystemScheme(): 'light' | 'dark' {
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

function getEffectiveScheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem('color-scheme');
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage privacy restrictions
  }
  return getSystemScheme();
}

function syncFluentLuminanceAndThemeLabel(): void {
  const effective = getEffectiveScheme();
  const s = getLauncherStrings(activeLocale);
  baseLayerLuminance.setValueFor(
    document.body,
    effective === 'dark' ? StandardLuminance.DarkMode : StandardLuminance.LightMode
  );

  const labelEl = document.getElementById('fl-theme-label');
  if (labelEl) {
    let saved: string | null = null;
    try {
      saved = localStorage.getItem('color-scheme');
    } catch {}
    if (saved === 'light' || saved === 'dark') {
      labelEl.textContent = effective === 'dark' ? s.themeDark : s.themeLight;
    } else {
      labelEl.textContent = effective === 'dark' ? s.themeSysDark : s.themeSysLight;
    }
  }
}

function toggleTwoStateTheme(): void {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) return;

  const current = getEffectiveScheme();
  const target: 'light' | 'dark' = current === 'dark' ? 'light' : 'dark';
  const sys = getSystemScheme();

  try {
    if (target === sys) {
      localStorage.removeItem('color-scheme');
      meta.content = 'light dark';
    } else {
      localStorage.setItem('color-scheme', target);
      meta.content = target;
    }
  } catch {
    meta.content = target;
  }

  syncFluentLuminanceAndThemeLabel();
}

// Step 4: Interactive Wire-Up for the Current Route (`/apps` filter + theme button + local nav).
let activeCat: AppCategory = 'all';
let activeQuery = '';

function bindInteractiveControls(): void {
  syncFluentLuminanceAndThemeLabel();

  const themeBtn = document.getElementById('fl-theme-toggle');
  themeBtn?.addEventListener('click', toggleTwoStateTheme);

  const resultsHost = document.getElementById('fl-apps-results');
  const searchInput = document.getElementById('fl-app-search') as HTMLInputElement | null;
  const catButtons = document.querySelectorAll<HTMLButtonElement>('.fl-filter-pill[data-cat]');

  if (resultsHost) {
    if (searchInput && activeQuery) {
      searchInput.value = activeQuery;
    }
    catButtons.forEach((b) => {
      const cat = (b.getAttribute('data-cat') as AppCategory) || 'all';
      b.setAttribute('aria-pressed', cat === activeCat ? 'true' : 'false');
    });

    const refreshResults = () => {
      resultsHost.innerHTML = renderAppsGridHtml(activeCat, activeQuery, activeLocale);
    };

    if (activeCat !== 'all' || activeQuery) {
      refreshResults();
    }

    catButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCat = (btn.getAttribute('data-cat') as AppCategory) || 'all';
        catButtons.forEach((b) =>
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false')
        );
        refreshResults();
      });
    });

    searchInput?.addEventListener('input', () => {
      activeQuery = searchInput.value;
      refreshResults();
    });
  }
}

function navigateToRoute(targetPath: string, pushHistory: boolean, preserveFilters = false): void {
  const host = document.getElementById('launcher-app');
  if (!host) return;

  if (!preserveFilters) {
    activeCat = 'all';
    activeQuery = '';
  }

  const { html, normalizedPath } = renderRoute(targetPath, activeLocale);
  host.innerHTML = html;

  if (pushHistory) {
    window.history.pushState({}, '', normalizedPath);
  }

  syncDocumentLocale(activeLocale, normalizedPath);
  bindInteractiveControls();

  const win = window as unknown as { initRaggieSoftNetworkMenu?: () => void };
  win.initRaggieSoftNetworkMenu?.();

  if (pushHistory) {
    const mainEl = document.getElementById('main-content');
    mainEl?.focus();
  }
}

document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
    return;
  }
  const target = e.target as HTMLElement | null;
  const link = target?.closest<HTMLAnchorElement>('a[data-local-nav="true"]');
  if (!link) return;

  const href = link.getAttribute('href');
  if (!href || !href.startsWith('/')) return;

  e.preventDefault();
  navigateToRoute(href, true);
});

window.addEventListener('popstate', () => {
  navigateToRoute(normalizeLauncherPath(window.location.pathname), false);
});

if (window.matchMedia) {
  window
    .matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', syncFluentLuminanceAndThemeLabel);
}

window.addEventListener('storage', (ev) => {
  if (ev.key === 'color-scheme') {
    const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
    if (meta) {
      meta.content = ev.newValue === 'light' || ev.newValue === 'dark' ? ev.newValue : 'light dark';
    }
    syncFluentLuminanceAndThemeLabel();
  }
});

// Listen for live language changes from `.rs-network-bar` or `raggiesoft-settings.js`
window.addEventListener('rs:locale-change', (ev: Event) => {
  const customEv = ev as CustomEvent<{ locale?: string }>;
  const nextLocale = normalizeLauncherLocale(customEv.detail?.locale || detectActiveLocale());
  if (nextLocale !== activeLocale) {
    activeLocale = nextLocale;
    navigateToRoute(normalizeLauncherPath(window.location.pathname), false, true);
  }
});

// Initialize on boot: if visitor's remembered locale is non-`en-us`, immediately re-render in their language!
const initialPath = normalizeLauncherPath(window.location.pathname);
if (activeLocale !== 'en-us') {
  navigateToRoute(initialPath, false, false);
} else {
  syncDocumentLocale(activeLocale, initialPath);
  bindInteractiveControls();
}
