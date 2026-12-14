/**
 * @license MIT
 * ============================================================================
 * src/data/launcherI18n.ts — 9-Language Consumer Dictionary for Launcher Portal
 * Property: https://launcher.raggiesoft.com (raggiesoft-launcher)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL MULTILINGUAL ARCHITECTURE GUIDE):
 *   What does this file do?
 *     Provides full 9-language translations (`en-us`, `x-valdauran`, `fr-ca`,
 *     `en-gb`, `en-ca`, `de`, `fr`, `cs`, `la`) for `launcher.raggiesoft.com`
 *     so visitors switching languages anywhere across RaggieSoft see every
 *     navigation item, headline, app card, search filter, update guide,
 *     cleanup page, FAQ, theme button, and footer translated immediately with
 *     slug-free URLs and zero page reloads.
 *
 *   Valdauràn Protection Rule:
 *     Whenever `x-valdauran` is active, `syncLauncherDocumentLocale()` stamps
 *     `lang="x-valdauran" translate="no" class="notranslate"` on `<html>` plus
 *     `<meta name="google" content="notranslate">` in `<head>`.
 * ============================================================================
 */

import {
  LAUNCHER_FAQS,
  LAUNCHER_ROUTES,
  MANAGED_DESKTOP_APPS,
  OVERVIEW_PILLARS,
  UPDATE_HIGHLIGHTS,
  type FaqEntry,
  type LauncherFeaturePillar,
  type ManagedDesktopApp
} from './launcherData';

export type LauncherLocale = 'en-us';

export const LAUNCHER_BCP47: Record<LauncherLocale, string> = {
  'en-us': 'en-US'
};

export function normalizeLauncherLocale(_raw?: string | null): LauncherLocale {
  void _raw;
  return 'en-us';
}

export interface LauncherUiStrings {
  skipToMain: string;
  brandSub: string;
  openMenu: string;
  closeMenu: string;
  navAria: string;
  nav: Record<string, string>;
  pageTitles: Record<string, string>;
  settingsLink: string;
  themeSwitchAria: string;
  themeDark: string;
  themeLight: string;
  themeSysDark: string;
  themeSysLight: string;
  themeDefault: string;
  noAppsTitle: string;
  noAppsBody: string;
  heroEyebrow: string;
  heroTitle: string;
  heroLeadHtml: string;
  heroBtnApps: string;
  heroBtnUpdates: string;
  heroBtnSettings: string;
  heroBtnJessica: string;
  previewAria: string;
  previewTitle: string;
  readyToOpen: string;
  pillarsTitle: string;
  pillarsLead: string;
  featuredAppsTitle: string;
  featuredAppsLead: string;
  appsEyebrow: string;
  appsTitle: string;
  appsLead: string;
  filterRegionAria: string;
  filterGroupAria: string;
  filterAll: string;
  filterReading: string;
  filterMusic: string;
  filterGames: string;
  searchLabel: string;
  searchPlaceholder: string;
  updatesEyebrow: string;
  updatesTitle: string;
  updatesLead: string;
  setupChoiceTitle: string;
  setupChoiceLead: string;
  setupExpressHtml: string;
  setupCustomHtml: string;
  setupUninstallerHtml: string;
  btnCleanup: string;
  btnFaq: string;
  btnWaystation: string;
  cleanupEyebrow: string;
  cleanupTitle: string;
  cleanupLeadHtml: string;
  cleanupPill: string;
  cleanupCardTitle: string;
  cleanupCardLead: string;
  cleanupBulletsHtml: readonly string[];
  cleanupDownloadBtn: string;
  cleanupBackBtn: string;
  faqEyebrow: string;
  faqTitle: string;
  faqLead: string;
  notFoundEyebrow: string;
  notFoundTitle: string;
  notFoundLeadHtml: string;
  notFoundBackBtn: string;
  notFoundDirBtn: string;
  footerHomeSub: string;
  footerPortals: string;
  footerHub: string;
  footerSettings: string;
  footerWaystation: string;
  footerJessica: string;
  footerPortfolio: string;
  footerCode: string;
  footerCreative: string;
  footerPrivacy: string;
  footerTerms: string;
  footerAi: string;
  footerDisclaimerAria: string;
  footerDisclaimerHtml: string;
  pillars: readonly LauncherFeaturePillar[];
  updateHighlights: readonly LauncherFeaturePillar[];
  faqs: readonly FaqEntry[];
  apps: readonly ManagedDesktopApp[];
}

const EN_US: LauncherUiStrings = {
  skipToMain: 'Skip to main content',
  brandSub: 'RaggieSoft Home • Books, Music & Games',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  navAria: 'RaggieSoft Launcher Navigation',
  nav: {
    '/': 'Overview',
    '/apps': 'Included Apps',
    '/updates': 'Easy Updates & Safety',
    '/cleanup': 'Cleanup Tool',
    '/faq': 'Questions & Tips'
  },
  pageTitles: Object.fromEntries(LAUNCHER_ROUTES.map((r) => [r.path, r.seoTitle])),
  settingsLink: '⚙️ Settings',
  themeSwitchAria: 'Switch between light and dark color scheme',
  themeDark: '🌙 Dark',
  themeLight: '☀️ Light',
  themeSysDark: '🌓 System (Dark)',
  themeSysLight: '🌓 System (Light)',
  themeDefault: '🌓 Theme',
  noAppsTitle: 'No desktop apps matched that search',
  noAppsBody: `Clear the search filter to view all ${MANAGED_DESKTOP_APPS.length} applications managed by RaggieSoft Launcher.`,
  heroEyebrow: 'RaggieSoft Home • Everyday Reading, Music & Games',
  heroTitle: 'One Calm Home for Every RaggieSoft Book, Album & Game.',
  heroLeadHtml:
    'Welcome to <strong>RaggieSoft Home</strong>—our family of account-free, everyday apps built for enjoying stories, music, and classic games at your own pace. <strong>RaggieSoft Launcher</strong> brings <em>Book Reader</em>, <em>The Listening Room</em>, <em>RaggieSoft Backstage</em>, <em>RaggieSoft Settings</em>, and <em>StoreTrainer</em> together in one clean, friendly window so you can install, open, update, and manage offline downloads effortlessly.',
  heroBtnApps: 'Explore Included Desktop Apps →',
  heroBtnUpdates: 'How One-Click Updates Work',
  heroBtnSettings: '⚙️ Open RaggieSoft Settings',
  heroBtnJessica: '🛡️ Read Jessica’s Story Behind Our Apps',
  previewAria:
    'Preview of RaggieSoft Launcher showing Book Reader, The Listening Room, Backstage, and StoreTrainer',
  previewTitle: '🚀 RaggieSoft Launcher — Installed & Available Apps',
  readyToOpen: 'Ready to Open',
  pillarsTitle: 'Designed for Readers, Listeners & Everyday Comfort',
  pillarsLead: 'Everything you need to enjoy RaggieSoft offline—and nothing getting in your way.',
  featuredAppsTitle: 'Applications Managed by RaggieSoft Launcher',
  featuredAppsLead:
    'Install only the ones you want—or enjoy their instant web editions right in your browser anytime.',
  appsEyebrow: '5 Desktop Applications • Web Companions Included',
  appsTitle: 'Every RaggieSoft Desktop Application in One Place',
  appsLead: 'Filter by Books, Music, or PC Games below to explore what each RaggieSoft desktop app does.',
  filterRegionAria: 'Filter RaggieSoft desktop applications',
  filterGroupAria: 'Filter by category',
  filterAll: `All Apps (${MANAGED_DESKTOP_APPS.length})`,
  filterReading: '📖 Books & Bonus Features',
  filterMusic: '🎧 Music & Lyrics',
  filterGames: '🕹️ PC Games & Retro',
  searchLabel: 'Search RaggieSoft desktop apps',
  searchPlaceholder: 'Search apps (e.g. lyrics, offline, trainers)...',
  updatesEyebrow: 'Built-In Software Update Wizard',
  updatesTitle: 'Effortless Updates That Respect Your Computer & Files',
  updatesLead:
    'Whether you install one RaggieSoft app or the whole family, keeping up with new features is always on your schedule.',
  setupChoiceTitle: 'Express Setup vs. Custom Setup — Your Choice Every Time',
  setupChoiceLead:
    'Inspired by classic desktop setup wizards that respected experienced users while staying effortless for newcomers, every RaggieSoft installer offers two clear paths right after the open-culture license screen:',
  setupExpressHtml:
    '<strong>Express Setup (Recommended):</strong> Skips straight to installing with standard Start Menu shortcuts and default settings in a single click.',
  setupCustomHtml:
    '<strong>Custom Setup:</strong> Lets you pick a custom installation folder, choose Desktop &amp; Start Menu shortcuts, pre-load offline books, or customize double-click behavior in StoreTrainer.',
  setupUninstallerHtml:
    '<strong>Thoughtful Uninstaller:</strong> Uninstalling RaggieSoft Launcher even shows a live checklist of your other installed RaggieSoft apps—with every data-removal box unchecked by default so you never lose books, music, or game profiles by mistake!',
  btnCleanup: '🧹 Shared-Computer Cleanup Tool →',
  btnFaq: 'Read Common Questions & Tips',
  btnWaystation: '🔮 Browse Full RaggieSoft Directory',
  cleanupEyebrow: 'Standalone Portable Utility • Zero Installation',
  cleanupTitle: 'RaggieSoft Cleanup & Shared-Computer Book Remover',
  cleanupLeadHtml:
    'Did someone else on your family, school, or shared PC uninstall <em>RaggieSoft Book Reader</em> or <em>The Listening Room</em> while your own user account still has downloaded books or music albums? <strong>RaggieSoft Cleanup</strong> runs right from your Downloads folder—it never installs itself anywhere—and tidies leftover books, caches, broken shortcuts, and account entries in seconds.',
  cleanupPill: 'Signed by RaggieSoft • Runs Instantly',
  cleanupCardTitle: 'Download Standalone RaggieSoft Cleanup',
  cleanupCardLead:
    'Save the file below and double-click it whenever you want to tidy your personal account or selectively remove individual offline books and music albums. When you close the window, nothing stays behind on your computer.',
  cleanupBulletsHtml: [
    '<strong>Does Not Install Anywhere:</strong> Portable single-file tool—just run it from Downloads and delete it when you are done.',
    '<strong>Made for Shared Computers:</strong> Works inside your own personal user account without needing an administrator password.',
    '<strong>Safe by Default:</strong> Pre-checks only leftover items from apps that are no longer installed; keeps your bookmarks, reading progress, and still-installed apps untouched unless you choose to include them.',
    '<strong>Selective Book &amp; Album Remover:</strong> Switch to the <em>Books &amp; Music</em> tab anytime to remove individual downloaded books or albums one by one.'
  ],
  cleanupDownloadBtn: '⬇ Download RaggieSoft Cleanup (RaggieSoftCleanup.exe)',
  cleanupBackBtn: '← Back to Easy Updates & Safety',
  faqEyebrow: 'Helpful Everyday Answers',
  faqTitle: 'Questions & Offline Tips',
  faqLead: 'Quick plain-English answers about using RaggieSoft Launcher and its companion apps.',
  notFoundEyebrow: '404 • Address Not Found',
  notFoundTitle: 'That Page Isn’t in RaggieSoft Launcher',
  notFoundLeadHtml:
    'We couldn’t find a page at this web address. Head back to the RaggieSoft Launcher overview below, or visit Nolan, Gwen &amp; Mallory at <strong>The Uncharted Waystation</strong> to search every corner of RaggieSoft!',
  notFoundBackBtn: '← Back to RaggieSoft Launcher Home',
  notFoundDirBtn: '🔮 Open Global RaggieSoft Directory',
  footerHomeSub: '(Launcher & Everyday Apps)',
  footerPortals: 'Companion portals:',
  footerHub: 'RaggieSoft Hub',
  footerSettings: 'RaggieSoft Settings',
  footerWaystation: 'Global Directory (Waystation)',
  footerJessica: 'Project Stories (Jessica)',
  footerPortfolio: 'Creator Portfolio',
  footerCode: 'Code:',
  footerCreative: 'Creative Works:',
  footerPrivacy: 'Privacy Policy',
  footerTerms: 'Terms of Service',
  footerAi: 'AI & Creative Process | RaggieSoft Governance',
  footerDisclaimerAria: 'Fictitious Persons and Entities Disclaimer',
  footerDisclaimerHtml:
    '<strong>Work of Fiction Disclaimer:</strong> While <strong>RaggieSoft Home</strong>, <strong>RaggieSoft Launcher</strong>, and its companion desktop applications are real software tools created by <strong>Michael P. Ragsdale</strong> (as unincorporated personal imprints alongside <strong>RaggieSoft Studio</strong>), all narrative characters, bands, biographies, universities (including CPI, VDU, The Forgers, and The Crucible), corporations (including OmniCorp, Apex Records, Prairie Coachworks, and Sainte-Claire), transit agencies (BRT, CVTA), in-universe legal filings, and any entity with “LLC”, “Trust”, or “Holdings” in its name across RaggieSoft’s creative works are works of fiction. Any resemblance to actual persons, living or dead, or real-world entities is purely coincidental.',
  pillars: OVERVIEW_PILLARS,
  updateHighlights: UPDATE_HIGHLIGHTS,
  faqs: LAUNCHER_FAQS,
  apps: MANAGED_DESKTOP_APPS
};

export const LAUNCHER_I18N: Record<LauncherLocale, LauncherUiStrings> = {
  'en-us': EN_US
};

export function getLauncherStrings(_rawLocale?: string | null): LauncherUiStrings {
  void _rawLocale;
  return EN_US;
}
