/**
 * @license MIT
 * ============================================================================
 * src/entry-server.ts — Isomorphic Route HTML Renderer for RaggieSoft Launcher
 * Property: https://launcher.raggiesoft.com (raggiesoft-launcher)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL STATIC SSG & 9-LANGUAGE RENDERER GUIDE):
 *   What does this module do?
 *     Both `scripts/prerender.mjs` (at build time on Node.js) and `entry-client.ts`
 *     (when clicking between `/`, `/apps`, `/updates`, `/cleanup`, and `/faq`
 *     OR when switching between any of the 9 supported RaggieSoft languages)
 *     call `renderRoute(pathname, locale)` here!
 *
 *   How Fluent UI Web Components (`<fluent-card>`, `<fluent-badge>`, `<fluent-divider>`)
 *   work with Static Pre-Rendering:
 *     - Build Time: `renderRoute()` emits clean semantic HTML5 (`<header>`, `<main>`,
 *       `<section>`, `<details>`) wrapped inside `<fluent-card class="fl-card">`
 *       and `<fluent-divider>` custom element tags so search engines, screen readers,
 *       and no-JS browsers get 100% of the content immediately!
 *     - Browser Time: `entry-client.ts` registers `@fluentui/web-components` with
 *       the browser's `CustomElementRegistry`, upgrading those `<fluent-*>` elements
 *       with Fluent Design System tokens and keyboard behaviors seamlessly!
 * ============================================================================
 */

import {
  CLEANUP_DOWNLOAD_URL,
  LAUNCHER_IMAGES,
  LAUNCHER_ROUTES,
  type AppCategory
} from './data/launcherData';
import {
  getLauncherStrings,
  normalizeLauncherLocale,
  type LauncherLocale,
  type LauncherUiStrings
} from './data/launcherI18n';

export { LAUNCHER_ROUTES };

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function normalizeLauncherPath(rawPath: string): string {
  if (!rawPath || rawPath === '/' || rawPath === '/index.html') return '/';
  const cleaned = rawPath.replace(/\.html$/i, '').replace(/\/+$/, '');
  return LAUNCHER_ROUTES.some((r) => r.path === cleaned) ? cleaned : '/404';
}

export function renderAppsGridHtml(
  categoryFilter: AppCategory = 'all',
  query = '',
  rawLocale: LauncherLocale | string = 'en-us'
): string {
  const s = getLauncherStrings(rawLocale);
  const q = query.trim().toLowerCase();
  const filtered = s.apps.filter((app) => {
    const catOk = categoryFilter === 'all' || app.category === categoryFilter;
    if (!catOk) return false;
    if (!q) return true;
    return (
      app.title.toLowerCase().includes(q) ||
      app.imprint.toLowerCase().includes(q) ||
      app.summary.toLowerCase().includes(q)
    );
  });

  if (filtered.length === 0) {
    return `
      <fluent-card class="fl-card">
        <div>
          <h3>${esc(s.noAppsTitle)}</h3>
          <p>${esc(s.noAppsBody)}</p>
        </div>
      </fluent-card>`;
  }

  return `
    <div class="fl-grid-2">
      ${filtered
        .map(
          (app) => `
        <fluent-card class="fl-card" data-app-category="${esc(app.category)}">
          <div>
            <span class="fl-status-pill">${esc(app.categoryBadge)}</span>
            <h3><span aria-hidden="true">${esc(app.icon)} </span>${esc(app.title)}</h3>
            <p><strong>${esc(app.imprint)}.</strong> ${esc(app.summary)}</p>
            <ul class="fl-feature-list">
              ${app.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}
            </ul>
          </div>
          <div class="fl-btn-row">
            <a href="${esc(app.webUrl)}" class="fl-btn-primary">${esc(app.webLabel)} →</a>
            ${
              app.secondaryUrl && app.secondaryLabel
                ? `<a href="${esc(app.secondaryUrl)}" class="fl-btn-secondary">${esc(app.secondaryLabel)}</a>`
                : ''
            }
          </div>
        </fluent-card>`
        )
        .join('\n')}
    </div>`;
}

function renderOverviewPage(s: LauncherUiStrings, locale: LauncherLocale): string {
  return `
    <section class="fl-hero" aria-labelledby="hero-heading">
      <div>
        <span class="fl-eyebrow"><span aria-hidden="true">🏠</span> ${esc(s.heroEyebrow)}</span>
        <h1 id="hero-heading">${esc(s.heroTitle)}</h1>
        <p class="fl-lead">${s.heroLeadHtml}</p>
        <div class="fl-btn-row">
          <a href="/apps" data-local-nav="true" class="fl-btn-primary">${esc(s.heroBtnApps)}</a>
          <a href="/updates" data-local-nav="true" class="fl-btn-secondary">${esc(s.heroBtnUpdates)}</a>
          <a href="https://settings.raggiesoft.com" class="fl-btn-secondary">${esc(s.heroBtnSettings)}</a>
          <a href="https://jessica.raggiesoft.com" class="fl-btn-secondary">${esc(s.heroBtnJessica)}</a>
        </div>
      </div>

      <div class="fl-window-preview" role="img" aria-label="${esc(s.previewAria)}">
        <div class="fl-window-titlebar">
          <span>${esc(s.previewTitle)}</span>
          <span class="fl-window-dots" aria-hidden="true">_ □ ×</span>
        </div>
        <div class="fl-window-body">
          ${s.apps
            .slice(0, 4)
            .map(
              (app) => `
            <div class="fl-mini-app-row">
              <div>
                <div class="fl-mini-app-title"><span aria-hidden="true">${esc(app.icon)} </span>${esc(app.title)}</div>
                <div class="fl-mini-app-sub">${esc(app.imprint)}</div>
              </div>
              <span class="fl-status-pill">${esc(s.readyToOpen)}</span>
            </div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="fl-section" aria-labelledby="pillars-heading">
      <div class="fl-section-head">
        <h2 id="pillars-heading">${esc(s.pillarsTitle)}</h2>
        <p>${esc(s.pillarsLead)}</p>
      </div>
      <div class="fl-grid-3">
        ${s.pillars
          .map(
            (p) => `
          <fluent-card class="fl-card">
            <div>
              <h3><span aria-hidden="true">${esc(p.icon)} </span>${esc(p.title)}</h3>
              <p>${esc(p.body)}</p>
            </div>
          </fluent-card>`
          )
          .join('\n')}
      </div>
    </section>

    <fluent-divider role="separator"></fluent-divider>

    <section class="fl-section" style="margin-top: 2rem;" aria-labelledby="featured-apps-heading">
      <div class="fl-section-head">
        <h2 id="featured-apps-heading">${esc(s.featuredAppsTitle)}</h2>
        <p>${esc(s.featuredAppsLead)}</p>
      </div>
      ${renderAppsGridHtml('all', '', locale)}
    </section>`;
}

function renderAppsPage(s: LauncherUiStrings, locale: LauncherLocale): string {
  return `
    <section class="fl-section" aria-labelledby="apps-page-heading">
      <div class="fl-section-head">
        <span class="fl-eyebrow"><span aria-hidden="true">📦</span> ${esc(s.appsEyebrow)}</span>
        <h1 id="apps-page-heading" style="margin: 0 0 0.4rem; font-size: clamp(1.75rem, 3vw, 2.3rem);">${esc(s.appsTitle)}</h1>
        <p>${esc(s.appsLead)}</p>
      </div>

      <div class="fl-filter-panel" role="region" aria-label="${esc(s.filterRegionAria)}">
        <div class="fl-pill-row" role="group" aria-label="${esc(s.filterGroupAria)}">
          <button type="button" class="fl-filter-pill" data-cat="all" aria-pressed="true">${esc(s.filterAll)}</button>
          <button type="button" class="fl-filter-pill" data-cat="reading" aria-pressed="false">${esc(s.filterReading)}</button>
          <button type="button" class="fl-filter-pill" data-cat="music" aria-pressed="false">${esc(s.filterMusic)}</button>
          <button type="button" class="fl-filter-pill" data-cat="games" aria-pressed="false">${esc(s.filterGames)}</button>
        </div>
        <div>
          <label for="fl-app-search" class="fl-skip-link">${esc(s.searchLabel)}</label>
          <input id="fl-app-search" type="search" class="fl-search-input" placeholder="${esc(s.searchPlaceholder)}" aria-label="${esc(s.searchLabel)}" />
        </div>
      </div>

      <div id="fl-apps-results">
        ${renderAppsGridHtml('all', '', locale)}
      </div>
    </section>`;
}

function renderUpdatesPage(s: LauncherUiStrings): string {
  return `
    <section class="fl-section" aria-labelledby="updates-heading">
      <div class="fl-section-head">
        <span class="fl-eyebrow"><span aria-hidden="true">🔄</span> ${esc(s.updatesEyebrow)}</span>
        <h1 id="updates-heading" style="margin: 0 0 0.4rem; font-size: clamp(1.75rem, 3vw, 2.3rem);">${esc(s.updatesTitle)}</h1>
        <p>${esc(s.updatesLead)}</p>
      </div>

      <div class="fl-grid-3" style="margin-bottom: 2rem;">
        ${s.updateHighlights
          .map(
            (u) => `
          <fluent-card class="fl-card">
            <div>
              <h3><span aria-hidden="true">${esc(u.icon)} </span>${esc(u.title)}</h3>
              <p>${esc(u.body)}</p>
            </div>
          </fluent-card>`
          )
          .join('\n')}
      </div>

      <fluent-card class="fl-card">
        <div>
          <h2>${esc(s.setupChoiceTitle)}</h2>
          <p>${esc(s.setupChoiceLead)}</p>
          <ul class="fl-feature-list">
            <li>${s.setupExpressHtml}</li>
            <li>${s.setupCustomHtml}</li>
            <li>${s.setupUninstallerHtml}</li>
          </ul>
        </div>
        <div class="fl-btn-row">
          <a href="/cleanup" data-local-nav="true" class="fl-btn-primary">${esc(s.btnCleanup)}</a>
          <a href="/faq" data-local-nav="true" class="fl-btn-secondary">${esc(s.btnFaq)}</a>
          <a href="https://waystation.raggiesoft.com/realms" class="fl-btn-secondary">${esc(s.btnWaystation)}</a>
        </div>
      </fluent-card>
    </section>`;
}

function renderCleanupPage(s: LauncherUiStrings): string {
  return `
    <section class="fl-section" aria-labelledby="cleanup-heading">
      <div class="fl-section-head">
        <span class="fl-eyebrow"><span aria-hidden="true">🧹</span> ${esc(s.cleanupEyebrow)}</span>
        <h1 id="cleanup-heading" style="margin: 0 0 0.4rem; font-size: clamp(1.75rem, 3vw, 2.3rem);">${esc(s.cleanupTitle)}</h1>
        <p>${s.cleanupLeadHtml}</p>
      </div>

      <fluent-card class="fl-card" style="margin-bottom: 2rem;">
        <div>
          <span class="fl-status-pill">${esc(s.cleanupPill)}</span>
          <h2>${esc(s.cleanupCardTitle)}</h2>
          <p>${esc(s.cleanupCardLead)}</p>
          <ul class="fl-feature-list">
            ${s.cleanupBulletsHtml.map((b) => `<li>${b}</li>`).join('\n            ')}
          </ul>
        </div>
        <div class="fl-btn-row">
          <a href="${esc(CLEANUP_DOWNLOAD_URL)}" download="RaggieSoftCleanup.exe" class="fl-btn-primary">${esc(s.cleanupDownloadBtn)}</a>
          <a href="/updates" data-local-nav="true" class="fl-btn-secondary">${esc(s.cleanupBackBtn)}</a>
        </div>
      </fluent-card>
    </section>`;
}

function renderFaqPage(s: LauncherUiStrings): string {
  return `
    <section class="fl-section" aria-labelledby="faq-heading">
      <div class="fl-section-head">
        <span class="fl-eyebrow"><span aria-hidden="true">💡</span> ${esc(s.faqEyebrow)}</span>
        <h1 id="faq-heading" style="margin: 0 0 0.4rem; font-size: clamp(1.75rem, 3vw, 2.3rem);">${esc(s.faqTitle)}</h1>
        <p>${esc(s.faqLead)}</p>
      </div>

      <div>
        ${s.faqs
          .map(
            (item, idx) => `
          <details class="fl-faq-item"${idx === 0 ? ' open' : ''}>
            <summary>${esc(item.question)}</summary>
            <p>${esc(item.answer)}</p>
          </details>`
          )
          .join('\n')}
      </div>
    </section>`;
}

function render404Page(s: LauncherUiStrings): string {
  return `
    <section class="fl-section" aria-labelledby="not-found-heading">
      <fluent-card class="fl-card">
        <div>
          <span class="fl-eyebrow">${esc(s.notFoundEyebrow)}</span>
          <h1 id="not-found-heading" style="margin: 0.35rem 0 0.6rem;">${esc(s.notFoundTitle)}</h1>
          <p>${s.notFoundLeadHtml}</p>
        </div>
        <div class="fl-btn-row">
          <a href="/" data-local-nav="true" class="fl-btn-primary">${esc(s.notFoundBackBtn)}</a>
          <a href="https://waystation.raggiesoft.com" class="fl-btn-secondary">${esc(s.notFoundDirBtn)}</a>
        </div>
      </fluent-card>
    </section>`;
}

export function renderRoute(
  rawPath: string,
  rawLocale: LauncherLocale | string = 'en-us'
): { html: string; normalizedPath: string } {
  const path = normalizeLauncherPath(rawPath);
  const locale = normalizeLauncherLocale(rawLocale);
  const s = getLauncherStrings(locale);

  const navItemsHtml = LAUNCHER_ROUTES.filter((r) => r.inMainNav)
    .map((r) => {
      const active = path === r.path;
      const label = s.nav[r.path] || r.navLabel;
      return `<li><a href="${esc(r.path)}" data-local-nav="true" class="fl-nav-link"${
        active ? ' aria-current="page"' : ''
      }>${esc(label)}</a></li>`;
    })
    .join('\n              ');

  const viewHtml =
    path === '/'
      ? renderOverviewPage(s, locale)
      : path === '/apps'
        ? renderAppsPage(s, locale)
        : path === '/updates'
          ? renderUpdatesPage(s)
          : path === '/cleanup'
            ? renderCleanupPage(s)
            : path === '/faq'
              ? renderFaqPage(s)
              : render404Page(s);

  const shellHtml = `
    <header class="fl-header">
      <div class="fl-container fl-header-inner">
        <a href="/" data-local-nav="true" class="fl-brand">
          <img src="${esc(LAUNCHER_IMAGES.logoSvg)}" alt="" width="40" height="40" class="fl-brand-icon" />
          <span>
            <span class="fl-brand-title">RaggieSoft Launcher</span>
            <span class="fl-brand-sub">${esc(s.brandSub)}</span>
          </span>
        </a>

        <button
          type="button"
          class="rs-mobile-header-toggle"
          data-rs-mobile-toggle
          data-open-label="${esc(s.openMenu)}"
          data-close-label="${esc(s.closeMenu)}"
          aria-expanded="false"
          aria-controls="header-navigation-panel"
          aria-label="${esc(s.openMenu)}"
        >
          <svg class="rs-icon-bars" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false">
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
          <svg class="rs-icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true" focusable="false">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>

        <div id="header-navigation-panel" class="fl-nav-cluster" data-rs-collapsible="true">
          <nav aria-label="${esc(s.navAria)}">
            <ul class="fl-nav-list">
              ${navItemsHtml}
              <li><a href="https://settings.raggiesoft.com" class="fl-nav-link">${esc(s.settingsLink)}</a></li>
            </ul>
          </nav>
          <button type="button" id="fl-theme-toggle" class="fl-theme-btn" aria-label="${esc(s.themeSwitchAria)}">
            <span id="fl-theme-label">${esc(s.themeDefault)}</span>
          </button>
        </div>
      </div>
    </header>

    <main id="main-content" class="fl-main" tabindex="-1">
      <div class="fl-container">
        ${viewHtml}
      </div>
    </main>

    <footer class="fl-footer">
      <div class="fl-container">
        <div class="fl-btn-row" style="justify-content: space-between;">
          <div>
            <strong>RaggieSoft Home</strong> ${esc(s.footerHomeSub)} • ${esc(s.footerPortals)}
            <a href="https://raggiesoft.com">${esc(s.footerHub)}</a> •
            <a href="https://settings.raggiesoft.com">${esc(s.footerSettings)}</a> •
            <a href="https://raggiesoftstudio.com">RaggieSoft Studio</a> •
            <a href="https://waystation.raggiesoft.com/realms">${esc(s.footerWaystation)}</a> •
            <a href="https://jessica.raggiesoft.com">${esc(s.footerJessica)}</a> •
            <a href="https://michaelpragsdale.com">${esc(s.footerPortfolio)}</a>
          </div>
          <div>
            ${esc(s.footerCode)} <a href="https://opensource.org/licenses/MIT">MIT</a> •
            ${esc(s.footerCreative)} <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> •
            <a href="https://raggiesoft.com/about/privacy">${esc(s.footerPrivacy)}</a> •
            <a href="https://raggiesoft.com/about/terms">${esc(s.footerTerms)}</a> •
            <a href="https://raggiesoft.com/about/ai-disclaimer">${esc(s.footerAi)}</a>
          </div>
        </div>

        <div class="fl-disclaimer" role="note" aria-label="${esc(s.footerDisclaimerAria)}">
          ${s.footerDisclaimerHtml}
        </div>
      </div>
    </footer>`;

  return { html: shellHtml, normalizedPath: path };
}
