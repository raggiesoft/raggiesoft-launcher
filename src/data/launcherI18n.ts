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

export type LauncherLocale =
  | 'en-us'
  | 'x-valdauran'
  | 'fr-ca'
  | 'en-gb'
  | 'en-ca'
  | 'de'
  | 'fr'
  | 'cs'
  | 'la';

export const LAUNCHER_BCP47: Record<LauncherLocale, string> = {
  'en-us': 'en-US',
  'x-valdauran': 'x-valdauran',
  'fr-ca': 'fr-CA',
  'en-gb': 'en-GB',
  'en-ca': 'en-CA',
  de: 'de',
  fr: 'fr',
  cs: 'cs',
  la: 'la'
};

export function normalizeLauncherLocale(raw?: string | null): LauncherLocale {
  if (!raw) return 'en-us';
  const cleaned = String(raw).trim().toLowerCase().replace(/_/g, '-');
  if (cleaned in LAUNCHER_BCP47) return cleaned as LauncherLocale;
  if (cleaned === 'valdauran') return 'x-valdauran';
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

function localizeApps(
  overrides: Record<
    string,
    Partial<Pick<ManagedDesktopApp, 'title' | 'imprint' | 'categoryBadge' | 'summary' | 'highlights' | 'webLabel' | 'secondaryLabel'>>
  >
): readonly ManagedDesktopApp[] {
  return MANAGED_DESKTOP_APPS.map((app) => ({
    ...app,
    ...(overrides[app.id] || {})
  }));
}

export const LAUNCHER_I18N: Record<LauncherLocale, LauncherUiStrings> = {
  'en-us': EN_US,
  'en-gb': {
    ...EN_US,
    themeSwitchAria: 'Switch between light and dark colour scheme',
    setupCustomHtml:
      '<strong>Custom Setup:</strong> Lets you pick a custom installation folder, choose Desktop &amp; Start Menu shortcuts, pre-load offline books, or customise double-click behaviour in StoreTrainer.',
    apps: localizeApps({
      'book-reader': {
        summary:
          'Read every Ocean View Archives novel and interactive Story Crossroads adventure offline on your computer with adjustable font sizes, warm reading themes, full-colour illustrations, and one-click chapter soundtracks.',
        highlights: [
          'Download complete novels with artwork for aeroplane, commuter, or cabin offline reading.',
          'Customise text size, line spacing, and Daylight, Sepia, or Night reading palettes.',
          'Jump straight into chapter songs in The Listening Room or bonus notes in Backstage without losing your page.'
        ]
      },
      'listening-room': {
        highlights: [
          'Save favourite albums from The Stardust Engine, Crimson Node, Firelight, and more for offline listening.',
          'Watch lyrics highlight in time with the vocals—or jump to any verse by clicking a line.',
          'Plays seamlessly alongside RaggieSoft Book Reader when exploring soundtrack-paired chapters.'
        ]
      },
      backstage: {
        summary:
          'Like the bonus-features disc inside a favourite box set: explore behind-the-scenes essays, character correspondence, curated multi-book Story Arcs, and standalone alternate-path stories.'
      },
      storetrainer: {
        imprint: 'PC Game & Trainer Organiser'
      }
    })
  },
  'en-ca': {
    ...EN_US,
    themeSwitchAria: 'Switch between light and dark colour scheme',
    setupCustomHtml:
      '<strong>Custom Setup:</strong> Lets you pick a custom installation folder, choose Desktop &amp; Start Menu shortcuts, pre-load offline books, or customize double-click behaviour in StoreTrainer.',
    apps: localizeApps({
      'book-reader': {
        summary:
          'Read every Ocean View Archives novel and interactive Story Crossroads adventure offline on your computer with adjustable font sizes, warm reading themes, full-colour illustrations, and one-click chapter soundtracks.'
      },
      'listening-room': {
        highlights: [
          'Save favourite albums from The Stardust Engine, Crimson Node, Firelight, and more for offline listening.',
          'Watch lyrics highlight in time with the vocals—or jump to any verse by clicking a line.',
          'Plays seamlessly alongside RaggieSoft Book Reader when exploring soundtrack-paired chapters.'
        ]
      },
      backstage: {
        summary:
          'Like the bonus-features disc inside a favourite box set: explore behind-the-scenes essays, character correspondence, curated multi-book Story Arcs, and standalone alternate-path stories.'
      }
    })
  },
  'x-valdauran': {
    skipToMain: 'Saltar al contengut principau',
    brandSub: 'RaggieSoft Home • Libres, Musica & Jòcs',
    openMenu: 'Dobrir lo menut',
    closeMenu: 'Tampar lo menut',
    navAria: 'Navigacion del Lançador RaggieSoft',
    nav: {
      '/': 'Vista d’Ensemble',
      '/apps': 'Aplicacions Inclusas',
      '/updates': 'Mesas a Jorn & Seguretat',
      '/cleanup': 'Aisina de Netejatge',
      '/faq': 'Questions & Conselhs'
    },
    pageTitles: {
      '/': 'Lançador RaggieSoft | Aplicacions per Libres & Musica',
      '/apps': 'Aplicacions dins lo Lançador RaggieSoft',
      '/updates': 'Mesas a Jorn en Un Clic | Lançador RaggieSoft',
      '/cleanup': 'RaggieSoft Cleanup | Aisina Portabla de Netejatge',
      '/faq': 'Questions & Conselhs Fòra Linha | Lançador RaggieSoft',
      '/404': 'Pagina Pas Trobada | Lançador RaggieSoft'
    },
    settingsLink: '⚙️ Preferéncias',
    themeSwitchAria: 'Cambiar entre lo mòde clar e escur',
    themeDark: '🌙 Escur',
    themeLight: '☀️ Clar',
    themeSysDark: '🌓 Aparelh (Escur)',
    themeSysLight: '🌓 Aparelh (Clar)',
    themeDefault: '🌓 Tèma',
    noAppsTitle: 'Cap d’aplicacion correspond pas a cista recèrca',
    noAppsBody: `Escafatz lo filtre per veire las ${MANAGED_DESKTOP_APPS.length} aplicacions geridas pel Lançador RaggieSoft.`,
    heroEyebrow: 'RaggieSoft Home • Lectura, Musica & Jòcs de Cada Jorn',
    heroTitle: 'Un Ostau Suau per Cada Libre, Album e Jòc RaggieSoft.',
    heroLeadHtml:
      'Benvenguda a <strong>RaggieSoft Home</strong> — nòstra familha d’aplicacions sens compte concebudas per aprofiechar las istòrias, la musica e los jòcs classics a vòstre ritme. Lo <strong>Lançador RaggieSoft</strong> acampa lo <em>Lector de Libres</em>, la <em>Sala d’Escota</em>, <em>RaggieSoft Backstage</em>, <em>Preferéncias RaggieSoft</em> e <em>StoreTrainer</em> dins una fenèstra clara e acolhenta.',
    heroBtnApps: 'Explorar las Aplicacions Inclusas →',
    heroBtnUpdates: 'Cossí Foncionan las Mesas a Jorn',
    heroBtnSettings: '⚙️ Dobrir Preferéncias RaggieSoft',
    heroBtnJessica: '🛡️ Legir l’Istòria de Jessica Darrièr Nòstras Aplicacions',
    previewAria: 'Apercebut del Lançador RaggieSoft amb lo Lector de Libres, la Sala d’Escota, Backstage e StoreTrainer',
    previewTitle: '🚀 Lançador RaggieSoft — Aplicacions Installadas & Disponiblas',
    readyToOpen: 'Prèst a Dobrir',
    pillarsTitle: 'Concebut pels Lectors, los Auditors & lo Confort Quotidian',
    pillarsLead: 'Tot çò que vos cau per aprofiechar RaggieSoft fòra linha — sens res per vos destorbar.',
    featuredAppsTitle: 'Aplicacions Geridas pel Lançador RaggieSoft',
    featuredAppsLead: 'Installatz solament las que volètz — o aprofiechatz lors edicions web instantanèas dins vòstre navigador.',
    appsEyebrow: '5 Aplicacions d’Ordenador • Edicions Web Inclusas',
    appsTitle: 'Totas las Aplicacions RaggieSoft al Meteis Endrech',
    appsLead: 'Filtratz per Libres, Musica o Jòcs çai-jos per descobrir cada aplicacion RaggieSoft.',
    filterRegionAria: 'Filtrar las aplicacions RaggieSoft',
    filterGroupAria: 'Filtrar per categoria',
    filterAll: `Totas (${MANAGED_DESKTOP_APPS.length})`,
    filterReading: '📖 Libres & Bonus',
    filterMusic: '🎧 Musica & Paraulas',
    filterGames: '🕹️ Jòcs & Retro',
    searchLabel: 'Cercar dins las aplicacions RaggieSoft',
    searchPlaceholder: 'Cercar (ex. paraulas, fòra linha, trainers)...',
    updatesEyebrow: 'Assistent Integrat de Mesa a Jorn',
    updatesTitle: 'De Mesas a Jorn Simplas que Respèctan Vòstres Fichièrs',
    updatesLead: 'Que n’installetz una o tota la familha, las novetats se fan totjorn segon vòstre orari.',
    setupChoiceTitle: 'Installacion Rapida o Personalizada — Vòstra Causida Cada Còp',
    setupChoiceLead: 'Cada installador RaggieSoft propausa dos camins clars tre l’ecran de licéncia :',
    setupExpressHtml: '<strong>Installacion Rapida (Recomandat) :</strong> Installa amb los acorchis acostumats e las valors per defaut en un sol clic.',
    setupCustomHtml: '<strong>Installacion Personalizada :</strong> Permet de causir lo dorsièr, los acorchis de Burèu, los libres fòra linha o lo doble-clic dins StoreTrainer.',
    setupUninstallerHtml: '<strong>Desinstallador Respectuós :</strong> Cada casa d’escafament de donadas es decochada per defaut per pas jamai pèrdre vòstres libres, albums o perfils de jòc !',
    btnCleanup: '🧹 Aisina de Netejatge per Ordenador Partejat →',
    btnFaq: 'Legir las Questions & Conselhs',
    btnWaystation: '🔮 Explorar l’Annuari Complet RaggieSoft',
    cleanupEyebrow: 'Aisina Portabla Autonòma • Zèro Installacion',
    cleanupTitle: 'RaggieSoft Cleanup & Netejador per Ordenador Partejat',
    cleanupLeadHtml: 'Qualqu’un mai a desinstallat lo <em>Lector de Libres</em> o la <em>Sala d’Escota</em> su un ordenador familial o escolar mentre que vòstra session garda encara de libres o d’albums ? <strong>RaggieSoft Cleanup</strong> s’avida dirèctament dempuèi vòstres Telecargaments sens s’installar enluòc.',
    cleanupPill: 'Signat per RaggieSoft • S’Avida sul Còp',
    cleanupCardTitle: 'Telecargar RaggieSoft Cleanup Autonòm',
    cleanupCardLead: 'Enregistratz lo fichièr çai-jos e fasètz un doble-clic quand volètz netejar vòstra session o levar de libres e albums fòra linha.',
    cleanupBulletsHtml: [
      '<strong>S’Installa Enluòc :</strong> Fichièr unic portable — avidatz-lo dempuèi Telecargaments e escafatz-lo un còp acabat.',
      '<strong>Fach pels Ordenadors Partejats :</strong> Fonciona dins vòstra session personala sens mot de passa d’administrator.',
      '<strong>Segur per Defaut :</strong> Marca solament los restes d’aplicacions levadas e protegís vòstres signets e avançament de lectura.',
      '<strong>Supression Selectiva :</strong> Passatz a l’onglet <em>Libres &amp; Musica</em> per levar de libres o d’albums un per un.'
    ],
    cleanupDownloadBtn: '⬇ Telecargar RaggieSoft Cleanup (RaggieSoftCleanup.exe)',
    cleanupBackBtn: '← Tornar a Mesas a Jorn & Seguretat',
    faqEyebrow: 'Responsas Claras de Cada Jorn',
    faqTitle: 'Questions & Conselhs Fòra Linha',
    faqLead: 'Responsas claras en lengatge corrent sul Lançador RaggieSoft e sas aplicacions companhas.',
    notFoundEyebrow: '404 • Adreça Pas Trobada',
    notFoundTitle: 'Cista Pagina Es Pas dins lo Lançador RaggieSoft',
    notFoundLeadHtml: 'Avèm pas trobat de pagina a cista adreça. Tornatz a l’acuèlh çai-jos o visitatz <strong>The Uncharted Waystation</strong> per cercar dins tot RaggieSoft !',
    notFoundBackBtn: '← Tornar a l’Acuèlh del Lançador RaggieSoft',
    notFoundDirBtn: '🔮 Dobrir l’Annuari Globau RaggieSoft',
    footerHomeSub: '(Lançador & Aplicacions Quotidianas)',
    footerPortals: 'Portaus companhons :',
    footerHub: 'Portau RaggieSoft',
    footerSettings: 'Preferéncias RaggieSoft',
    footerWaystation: 'Annuari Globau (Waystation)',
    footerJessica: 'Istòrias dels Projèctes (Jessica)',
    footerPortfolio: 'Pòrtfòlio del Creator',
    footerCode: 'Còdi :',
    footerCreative: 'Òbras Creativas :',
    footerPrivacy: 'Politica de Confidencialitat',
    footerTerms: 'Condicions d’Utilizacion',
    footerAi: 'IA & Procès Creatiu | Governança RaggieSoft',
    footerDisclaimerAria: 'Avís d’Òbra de Ficcion',
    footerDisclaimerHtml:
      '<strong>Avís d’Òbra de Ficcion :</strong> Mentre que <strong>RaggieSoft Home</strong>, lo <strong>Lançador RaggieSoft</strong> e sas aplicacions companhas son d’aisinas realas creadas per <strong>Michael P. Ragsdale</strong>, tots los personatges, gropes, universitats (CPI, VDU), entrepresas (OmniCorp, Apex Records, Prairie Coachworks, Sainte-Claire), malhums de transpòrt e entitats amb « LLC », « Trust » o « Holdings » dins las òbras creativas RaggieSoft son d’òbras de ficcion.',
    pillars: [
      {
        icon: '🔓',
        title: 'Zèro Compte, Zèro Encombrament',
        body: 'Lo Lançador RaggieSoft fonciona solament quand lo dobrissètz — sens demorar en rèire-plan, sens demandar de corric e sens fenèstras intrusivas.'
      },
      {
        icon: '⚡',
        title: 'Installacion Rapida o Sus Mesura',
        body: 'Causissètz l’Installacion Rapida en un clic o l’Installacion Personalizada per definir vòstre dorsièr e vòstres acorchis.'
      },
      {
        icon: '🛡️',
        title: 'Vòstra Bibliotèca Fòra Linha Demòra Protegida',
        body: 'Metre a jorn o levar una aplicacion escafa pas jamai vòstres libres telecargats, albums, preferéncias de lectura o perfils de jòc.'
      }
    ],
    updateHighlights: [
      {
        icon: '🔄',
        title: 'Assistent Partejat de Mesa a Jorn',
        body: 'Clicatz « Verificar las mesas a jorn » dins lo Lançador o dins la fenèstra A prepaus de quina aplicacion RaggieSoft que siá.'
      },
      {
        icon: '🎛️',
        title: 'Pas a Pas o Mòde Rapide en Un Clic',
        body: 'Activatz l’Installacion Rapida dins lo Lançador per de mesas a jorn doças en un sol clic, o gardatz cada etapa a l’ecran.'
      },
      {
        icon: '👤',
        title: 'Amb o Sens Acès d’Administrator',
        body: 'Installatz per tot l’ordenador familial o causissètz « Installar per ieu solament » dins vòstre dorsièr personau sens mot de passa.'
      }
    ],
    faqs: [
      {
        question: 'Me cau crear un compte o demorar connectat a Internet ?',
        answer: 'Jamai ! Cap de nòstras aplicacions ni sits demanda de compte o d’abonament. Un còp un libre o un album telecargat, podètz legir e escotar completament fòra linha.'
      },
      {
        question: 'Pòdi encara legir e escotar dins mon navigador web sens res installar ?',
        answer: 'Òc ! Cada aplicacion a son besson web complet — books.raggiesoft.com, music.raggiesoft.com e backstage.raggiesoft.com — su telefonet, tauleta, Mac, Linux e PC.'
      },
      {
        question: 'Qué se passa amb mos libres, ma musica e mos perfils StoreTrainer pendent una mesa a jorn ?',
        answer: 'Demòran 100 % intactes. Quitament se desinstallatz una aplicacion, vòstres telecargaments fòra linha e preferéncias demòran protegits per defaut.'
      },
      {
        question: 'Cossí veire quant d’espaci utilizan mos libres e albums fòra linha ?',
        answer: 'La barra inferiora del Lançador RaggieSoft aficha la talha exacta de vòstra bibliotèca fòra linha amb de botons per dobrir lo dorsièr o netejar la memòria.'
      },
      {
        question: 'E se qualqu’un mai a levat una aplicacion RaggieSoft sus nòstre ordenador partejat ?',
        answer: 'Telecargatz nòstra aisina autonòma RaggieSoft Cleanup ! S’avida dempuèi Telecargaments sens installacion e neteja vòstra session sens mot de passa d’administrator.'
      },
      {
        question: 'Ont pòdi veire la carta completa de tots los sits e monds RaggieSoft ?',
        answer: 'Visitatz The Uncharted Waystation (waystation.raggiesoft.com) per l’annuari complet o l’Estudi de Jessica (jessica.raggiesoft.com) per l’istòria darrièr cada projècte !'
      }
    ],
    apps: localizeApps({
      'book-reader': {
        title: 'Lector de Libres RaggieSoft',
        categoryBadge: 'Libres & Romans Interactius',
        summary: 'Legissètz cada roman Ocean View Archives e cada aventura Story Crossroads fòra linha amb de talhas de tèxte ajustablas, de tèmas cauds, d’illustracions en color e de bandas sonòras.',
        highlights: [
          'Telecargatz de romans complets amb las illustracions per legir en avion, en tren o fòra linha.',
          'Personalizatz la talha del tèxte, l’interlinha e las paletas Jorn, Sèpia o Nuèch.',
          'Passatz dirèctament a las cançons dins la Sala d’Escota o als dossièrs Backstage sens pèrdre vòstra pagina.'
        ],
        webLabel: 'Dobrir l’Edicion Web (books.raggiesoft.com)',
        secondaryLabel: 'Explorar Story Crossroads'
      },
      'listening-room': {
        title: 'La Sala d’Escota',
        categoryBadge: 'Musica & Paraulas Sincronizadas',
        summary: 'Escotatz o gardatz los albums complets d’Engine Room Records amb lectura continua, paraulas linha per linha e nòtas d’album.',
        highlights: [
          'Gardatz vòstres albums preferits de The Stardust Engine, Crimson Node, Firelight e mai per l’escota fòra linha.',
          'Seguissètz las paraulas illuminadas en temps reau o clicatz un vèrs per i saltar.',
          'S’acòrda naturalament amb lo Lector de Libres RaggieSoft.'
        ],
        webLabel: 'Dobrir l’Edicion Web (music.raggiesoft.com)',
        secondaryLabel: 'Rencontrar los 7 Gropes'
      },
      backstage: {
        imprint: 'Bonus & Colissas RaggieSoft Media',
        categoryBadge: 'Entre Colissas & Arcs Narratius',
        summary: 'Coma lo disc bonus d’un cofre : exploratz los dossièrs entre colissas, las correspondéncias dels personatges e los Arcs Narratius.',
        highlights: [
          'Percorrètz los comentaris e istòrias de produccion classats per libre e epòca musicala.',
          'Seguissètz d’Arcs Narratius guidats dins l’òrdre cronologic.',
          'Se dobrís sul còp dempuèi una carta Bonus dins lo Lector de Libres.'
        ],
        webLabel: 'Dobrir l’Edicion Web (backstage.raggiesoft.com)'
      },
      storetrainer: {
        imprint: 'Organizador de Jòcs PC & Trainers',
        categoryBadge: 'Jòcs PC & Trainers',
        summary: 'Gardatz vòstres jòcs PC classics e modèrnes associats a lors trainers, còpias de salvagarda automaticas e fichas d’acorchis.',
        highlights: [
          'Avidatz amb vòstre trainer — o clicatz « Avidar lo jòc sol » a tot moment.',
          'Descomprimissètz las archivas ZIP, consultatz las nòtas e afichatz una Ficha d’Acorchis.',
          'Inclutz un assistent que transpòrta los perfils StoreTrainer 1.0 e 1.1 sens tocar los originaus.'
        ],
        webLabel: 'Visitar lo Portau StoreTrainer',
        secondaryLabel: 'Veire lo Còdi Dubèrt'
      },
      'storetrainer-classic': {
        title: 'StoreTrainer Classic (Edicion Retro v1.1)',
        imprint: 'Preservacion dels Ordenadors Classics 1995 – 2000',
        categoryBadge: 'Preservacion PC Retro',
        summary: 'Concebut pels colleccionaires d’ordenadors de jòcs d’epòca e reconegut automaticament pel Lançador RaggieSoft.',
        highlights: [
          'Presèrva lo dessenh classic leugièr bastit a l’origina per Michael.',
          'Garda de perfils My StoreFiles 100 % compatibles entre v1.0 e v1.1.',
          'Desactiva automaticament las verificacions Internet suls ordenadors fòra linha.'
        ],
        webLabel: 'Explorar l’Edicion Retro'
      }
    })
  },
  'fr-ca': {
    skipToMain: 'Passer au contenu principal',
    brandSub: 'RaggieSoft Home • Livres, musique et jeux',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    navAria: 'Navigation du Lanceur RaggieSoft',
    nav: {
      '/': 'Aperçu',
      '/apps': 'Applis incluses',
      '/updates': 'Mises à jour et sécurité',
      '/cleanup': 'Outil de nettoyage',
      '/faq': 'Questions et astuces'
    },
    pageTitles: {
      '/': 'Lanceur RaggieSoft | Vos applis de livres et musique',
      '/apps': 'Applis incluses dans le Lanceur RaggieSoft',
      '/updates': 'Mises à jour en un clic | Lanceur RaggieSoft',
      '/cleanup': 'RaggieSoft Cleanup | Outil portable de nettoyage',
      '/faq': 'Questions et astuces hors ligne | Lanceur RaggieSoft',
      '/404': 'Page introuvable | Lanceur RaggieSoft'
    },
    settingsLink: '⚙️ Paramètres',
    themeSwitchAria: 'Basculer entre le thème clair et sombre',
    themeDark: '🌙 Sombre',
    themeLight: '☀️ Clair',
    themeSysDark: '🌓 Appareil (Sombre)',
    themeSysLight: '🌓 Appareil (Clair)',
    themeDefault: '🌓 Thème',
    noAppsTitle: 'Aucune application ne correspond à cette recherche',
    noAppsBody: `Effacez le filtre pour afficher les ${MANAGED_DESKTOP_APPS.length} applications gérées par le Lanceur RaggieSoft.`,
    heroEyebrow: 'RaggieSoft Home • Lecture, musique et jeux au quotidien',
    heroTitle: 'Un foyer paisible pour chaque livre, album et jeu RaggieSoft.',
    heroLeadHtml:
      'Bienvenue dans <strong>RaggieSoft Home</strong> — notre famille d’applications sans compte conçues pour savourer des histoires, de la musique et des jeux classiques à votre rythme. Le <strong>Lanceur RaggieSoft</strong> réunit le <em>Lecteur de livres</em>, <em>La Salle d’écoute</em>, <em>RaggieSoft Backstage</em>, les <em>Paramètres RaggieSoft</em> et <em>StoreTrainer</em> dans une seule fenêtre claire et conviviale.',
    heroBtnApps: 'Explorer les applis incluses →',
    heroBtnUpdates: 'Fonctionnement des mises à jour en un clic',
    heroBtnSettings: '⚙️ Ouvrir les Paramètres RaggieSoft',
    heroBtnJessica: '🛡️ Lire l’histoire de Jessica derrière nos applis',
    previewAria: 'Aperçu du Lanceur RaggieSoft présentant le Lecteur de livres, La Salle d’écoute, Backstage et StoreTrainer',
    previewTitle: '🚀 Lanceur RaggieSoft — Applis installées et offertes',
    readyToOpen: 'Prêt à ouvrir',
    pillarsTitle: 'Conçu pour les lecteurs, les mélomanes et le confort quotidien',
    pillarsLead: 'Tout ce qu’il vous faut pour profiter de RaggieSoft hors ligne — sans rien dans vos jambes.',
    featuredAppsTitle: 'Applications gérées par le Lanceur RaggieSoft',
    featuredAppsLead: 'Installez uniquement celles que vous désirez — ou profitez de leurs versions Web instantanées dans votre navigateur.',
    appsEyebrow: '5 applications de bureau • Versions Web incluses',
    appsTitle: 'Toutes les applications RaggieSoft au même endroit',
    appsLead: 'Filtrez par livres, musique ou jeux PC ci-dessous pour découvrir chaque application RaggieSoft.',
    filterRegionAria: 'Filtrer les applications RaggieSoft',
    filterGroupAria: 'Filtrer par catégorie',
    filterAll: `Toutes (${MANAGED_DESKTOP_APPS.length})`,
    filterReading: '📖 Livres et suppléments',
    filterMusic: '🎧 Musique et paroles',
    filterGames: '🕹️ Jeux PC et rétro',
    searchLabel: 'Rechercher dans les applications RaggieSoft',
    searchPlaceholder: 'Rechercher une appli (ex. paroles, hors ligne, trainers)...',
    updatesEyebrow: 'Assistant de mise à jour intégré',
    updatesTitle: 'Des mises à jour simples qui respectent votre ordinateur et vos fichiers',
    updatesLead: 'Que vous installiez une seule application RaggieSoft ou toute la famille, les nouveautés suivent toujours votre horaire.',
    setupChoiceTitle: 'Installation rapide ou personnalisée — votre choix à chaque fois',
    setupChoiceLead: 'Chaque installateur RaggieSoft propose deux parcours clairs dès l’écran de licence :',
    setupExpressHtml: '<strong>Installation rapide (recommandée) :</strong> Installe en un seul clic avec les raccourcis habituels et les réglages par défaut.',
    setupCustomHtml: '<strong>Installation personnalisée :</strong> Vous laisse choisir le dossier, les raccourcis, les livres hors ligne ou le double-clic dans StoreTrainer.',
    setupUninstallerHtml: '<strong>Désinstallateur attentionné :</strong> Chaque case de suppression de données est décochée par défaut afin que vous ne perdiez jamais vos livres, votre musique ou vos profils de jeu par erreur !',
    btnCleanup: '🧹 Outil de nettoyage pour ordinateur partagé →',
    btnFaq: 'Lire les questions fréquentes et astuces',
    btnWaystation: '🔮 Parcourir le répertoire complet RaggieSoft',
    cleanupEyebrow: 'Utilitaire portable autonome • Aucune installation',
    cleanupTitle: 'RaggieSoft Cleanup et retrait de livres sur ordinateur partagé',
    cleanupLeadHtml: 'Quelqu’un d’autre sur votre ordinateur familial ou scolaire a désinstallé le <em>Lecteur de livres RaggieSoft</em> ou <em>La Salle d’écoute</em> alors que votre propre session conserve encore des livres ou des albums ? <strong>RaggieSoft Cleanup</strong> s’exécute directement depuis votre dossier Téléchargements sans rien installer.',
    cleanupPill: 'Signé par RaggieSoft • S’exécute instantanément',
    cleanupCardTitle: 'Télécharger RaggieSoft Cleanup autonome',
    cleanupCardLead: 'Enregistrez le fichier ci-dessous et double-cliquez dessus lorsque vous souhaitez nettoyer votre session ou retirer certains livres et albums hors ligne.',
    cleanupBulletsHtml: [
      '<strong>Ne s’installe nulle part :</strong> Outil portable en un seul fichier — lancez-le depuis Téléchargements et supprimez-le une fois terminé.',
      '<strong>Conçu pour les ordinateurs partagés :</strong> Fonctionne dans votre session personnelle sans mot de passe d’administrateur.',
      '<strong>Sûr par défaut :</strong> Coche uniquement les éléments restants des applis retirées et protège vos signets et votre progression de lecture.',
      '<strong>Retrait sélectif de livres et d’albums :</strong> Passez à l’onglet <em>Livres et musique</em> pour retirer des livres ou des albums un par un.'
    ],
    cleanupDownloadBtn: '⬇ Télécharger RaggieSoft Cleanup (RaggieSoftCleanup.exe)',
    cleanupBackBtn: '← Retour aux mises à jour et à la sécurité',
    faqEyebrow: 'Réponses simples au quotidien',
    faqTitle: 'Questions et astuces hors ligne',
    faqLead: 'Des réponses claires sur le Lanceur RaggieSoft et ses applications compagnes.',
    notFoundEyebrow: '404 • Adresse introuvable',
    notFoundTitle: 'Cette page ne figure pas dans le Lanceur RaggieSoft',
    notFoundLeadHtml: 'Nous n’avons trouvé aucune page à cette adresse. Revenez à l’accueil ci-dessous ou visitez <strong>The Uncharted Waystation</strong> pour explorer tout RaggieSoft !',
    notFoundBackBtn: '← Retour à l’accueil du Lanceur RaggieSoft',
    notFoundDirBtn: '🔮 Ouvrir le répertoire global RaggieSoft',
    footerHomeSub: '(Lanceur et applis du quotidien)',
    footerPortals: 'Portails compagnons :',
    footerHub: 'Portail RaggieSoft',
    footerSettings: 'Paramètres RaggieSoft',
    footerWaystation: 'Répertoire global (Waystation)',
    footerJessica: 'Histoires des projets (Jessica)',
    footerPortfolio: 'Portfolio du créateur',
    footerCode: 'Code :',
    footerCreative: 'Œuvres créatives :',
    footerPrivacy: 'Politique de confidentialité',
    footerTerms: 'Conditions d’utilisation',
    footerAi: 'IA et démarche créative | Gouvernance RaggieSoft',
    footerDisclaimerAria: 'Avis d’œuvre de fiction',
    footerDisclaimerHtml:
      '<strong>Avis d’œuvre de fiction :</strong> Bien que <strong>RaggieSoft Home</strong>, le <strong>Lanceur RaggieSoft</strong> et ses applications de bureau soient de véritables logiciels créés par <strong>Michael P. Ragsdale</strong>, tous les personnages, groupes, universités (CPI, VDU), sociétés (OmniCorp, Apex Records, Prairie Coachworks, Sainte-Claire), réseaux de transport et entités comportant « LLC », « Trust » ou « Holdings » dans les œuvres créatives RaggieSoft relèvent entièrement de la fiction.',
    pillars: [
      {
        icon: '🔓',
        title: 'Zéro compte, zéro lourdeur en arrière-plan',
        body: 'Le Lanceur RaggieSoft ne s’exécute que lorsque vous l’ouvrez — jamais caché dans la barre système, sans courriel requis et sans fenêtres importunes.'
      },
      {
        icon: '⚡',
        title: 'Installation rapide ou sur mesure',
        body: 'Chaque assistant vous offre l’installation rapide en un clic ou l’installation personnalisée pour choisir votre dossier et vos raccourcis.'
      },
      {
        icon: '🛡️',
        title: 'Votre bibliothèque hors ligne reste protégée',
        body: 'Mettre à jour ou retirer une application n’efface jamais vos livres téléchargés, vos albums, vos préférences de lecture ou vos profils de jeu.'
      }
    ],
    updateHighlights: [
      {
        icon: '🔄',
        title: 'Assistant partagé de mise à jour',
        body: 'Cliquez sur « Vérifier les mises à jour » dans le Lanceur ou dans la fenêtre À propos de n’importe quelle application RaggieSoft.'
      },
      {
        icon: '🎛️',
        title: 'Étape par étape ou mode rapide en un clic',
        body: 'Activez l’installation rapide dans le Lanceur pour des mises à jour fluides en un seul clic, ou conservez chaque écran détaillé.'
      },
      {
        icon: '👤',
        title: 'Avec ou sans accès administrateur',
        body: 'Installez pour tout l’ordinateur familial ou choisissez « Installer pour moi seulement » dans votre dossier personnel sans mot de passe.'
      }
    ],
    faqs: [
      {
        question: 'Dois-je créer un compte ou rester connecté à Internet ?',
        answer: 'Jamais ! Aucune de nos applications ni aucun de nos sites n’utilise de compte ou d’abonnement. Une fois un livre ou un album téléchargé, vous pouvez lire et écouter complètement hors ligne.'
      },
      {
        question: 'Puis-je quand même lire et écouter dans mon navigateur Web sans rien installer ?',
        answer: 'Oui ! Chaque application possède son jumeau Web complet — books.raggiesoft.com, music.raggiesoft.com et backstage.raggiesoft.com — sur téléphone, tablette, Mac, Linux et PC.'
      },
      {
        question: 'Qu’arrive-t-il à mes livres, ma musique et mes profils StoreTrainer lors d’une mise à jour ?',
        answer: 'Ils demeurent 100 % intacts. Même si vous désinstallez une application, vos téléchargements hors ligne et vos préférences restent protégés par défaut.'
      },
      {
        question: 'Comment vérifier l’espace disque utilisé par mes livres et mes albums hors ligne ?',
        answer: 'La barre inférieure du Lanceur RaggieSoft indique la taille exacte de votre bibliothèque hors ligne avec des boutons pour ouvrir le dossier ou vider le cache.'
      },
      {
        question: 'Que faire si quelqu’un d’autre a retiré une application RaggieSoft sur notre ordinateur partagé ?',
        answer: 'Téléchargez notre outil autonome RaggieSoft Cleanup ! Il s’exécute depuis Téléchargements sans installation et nettoie votre session sans mot de passe d’administrateur.'
      },
      {
        question: 'Où puis-je consulter la carte complète de tous les sites et univers RaggieSoft ?',
        answer: 'Visitez The Uncharted Waystation (waystation.raggiesoft.com) pour le répertoire complet ou le Bureau de Jessica (jessica.raggiesoft.com) pour découvrir l’histoire derrière chaque projet !'
      }
    ],
    apps: localizeApps({
      'book-reader': {
        title: 'Lecteur de livres RaggieSoft',
        categoryBadge: 'Livres et romans interactifs',
        summary: 'Lisez chaque roman Ocean View Archives et chaque aventure Story Crossroads hors ligne avec taille de police réglable, thèmes chaleureux, illustrations couleur et bandes sonores.',
        highlights: [
          'Téléchargez des romans complets avec illustrations pour lire en avion, en train ou au chalet.',
          'Personnalisez la taille du texte, l’interligne et les palettes Jour, Sépia ou Nuit.',
          'Passez directement aux chansons dans La Salle d’écoute ou aux notes Backstage sans perdre votre page.'
        ],
        webLabel: 'Ouvrir la version Web (books.raggiesoft.com)',
        secondaryLabel: 'Explorer Story Crossroads'
      },
      'listening-room': {
        title: 'La Salle d’écoute',
        categoryBadge: 'Musique et paroles synchronisées',
        summary: 'Écoutez ou enregistrez les albums complets d’Engine Room Records avec lecture continue, paroles synchronisées ligne par ligne et livrets d’album.',
        highlights: [
          'Enregistrez vos albums favoris de The Stardust Engine, Crimson Node, Firelight et plus pour l’écoute hors ligne.',
          'Suivez les paroles illuminées en rythme avec la voix ou cliquez sur un couplet.',
          'Fonctionne en harmonie avec le Lecteur de livres RaggieSoft.'
        ],
        webLabel: 'Ouvrir la version Web (music.raggiesoft.com)',
        secondaryLabel: 'Découvrir les 7 groupes'
      },
      backstage: {
        imprint: 'Suppléments RaggieSoft Media',
        categoryBadge: 'En coulisses et arcs narratifs',
        summary: 'Comme le disque bonus d’un coffret : explorez les dossiers en coulisses, les correspondances des personnages et les arcs narratifs.',
        highlights: [
          'Parcourez les commentaires et récits de création classés par livre et époque musicale.',
          'Suivez des arcs narratifs guidés dans l’ordre chronologique.',
          'S’ouvre instantanément depuis une carte Supplément dans le Lecteur de livres.'
        ],
        webLabel: 'Ouvrir la version Web (backstage.raggiesoft.com)'
      },
      storetrainer: {
        imprint: 'Organisateur de jeux PC et trainers',
        categoryBadge: 'Jeux PC et trainers',
        summary: 'Gardez vos jeux PC classiques et modernes associés à leurs trainers, sauvegardes automatiques et fiches de raccourcis.',
        highlights: [
          'Lancez avec votre trainer — ou cliquez sur « Lancer le jeu seul » en tout temps.',
          'Extrayez vos archives ZIP, lisez les notes classiques et affichez une fiche de raccourcis.',
          'Comprend un assistant qui importe les profils StoreTrainer 1.0 et 1.1 sans modifier vos originaux.'
        ],
        webLabel: 'Visiter le portail StoreTrainer',
        secondaryLabel: 'Voir le code libre'
      },
      'storetrainer-classic': {
        title: 'StoreTrainer Classic (Édition rétro v1.1)',
        imprint: 'Préservation des PC classiques 1995 – 2000',
        categoryBadge: 'Préservation PC rétro',
        summary: 'Conçu pour les collectionneurs de PC de jeu d’époque et reconnu automatiquement par le Lanceur RaggieSoft.',
        highlights: [
          'Préserve la conception légère classique bâtie à l’origine par Michael.',
          'Enregistre des profils My StoreFiles 100 % compatibles entre v1.0 et v1.1.',
          'Désactive automatiquement les vérifications Internet sur les PC hors ligne.'
        ],
        webLabel: 'Explorer l’édition rétro'
      }
    })
  },
  de: {
    skipToMain: 'Zum Hauptinhalt springen',
    brandSub: 'RaggieSoft Home • Bücher, Musik & Spiele',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    navAria: 'RaggieSoft Launcher-Navigation',
    nav: {
      '/': 'Übersicht',
      '/apps': 'Enthaltene Apps',
      '/updates': 'Einfache Updates & Schutz',
      '/cleanup': 'Bereinigung',
      '/faq': 'Fragen & Tipps'
    },
    pageTitles: {
      '/': 'RaggieSoft Launcher | Zentrale für Bücher & Musik',
      '/apps': 'Enthaltene Apps im RaggieSoft Launcher',
      '/updates': 'Ein-Klick-Updates & Schutz | RaggieSoft Launcher',
      '/cleanup': 'RaggieSoft Cleanup | Tragbares Bereinigungswerkzeug',
      '/faq': 'Fragen & Offline-Tipps | RaggieSoft Launcher',
      '/404': 'Seite nicht gefunden | RaggieSoft Launcher'
    },
    settingsLink: '⚙️ Einstellungen',
    themeSwitchAria: 'Zwischen hellem und dunklem Farbschema wechseln',
    themeDark: '🌙 Dunkel',
    themeLight: '☀️ Hell',
    themeSysDark: '🌓 Gerät (Dunkel)',
    themeSysLight: '🌓 Gerät (Hell)',
    themeDefault: '🌓 Design',
    noAppsTitle: 'Keine Anwendung entspricht dieser Suche',
    noAppsBody: `Setzen Sie den Suchfilter zurück, um alle ${MANAGED_DESKTOP_APPS.length} Anwendungen im RaggieSoft Launcher anzuzeigen.`,
    heroEyebrow: 'RaggieSoft Home • Lesen, Musik & Spiele für jeden Tag',
    heroTitle: 'Ein ruhiges Zuhause für jedes Buch, Album & Spiel von RaggieSoft.',
    heroLeadHtml:
      'Willkommen bei <strong>RaggieSoft Home</strong> — unserer Familie kontofreier Alltagsanwendungen für Geschichten, Musik und klassische Spiele im eigenen Tempo. Der <strong>RaggieSoft Launcher</strong> vereint <em>Buchleser</em>, <em>Hörraum</em>, <em>RaggieSoft Backstage</em>, <em>RaggieSoft-Einstellungen</em> und <em>StoreTrainer</em> in einem übersichtlichen, freundlichen Fenster.',
    heroBtnApps: 'Enthaltene Anwendungen entdecken →',
    heroBtnUpdates: 'So funktionieren Ein-Klick-Updates',
    heroBtnSettings: '⚙️ RaggieSoft-Einstellungen öffnen',
    heroBtnJessica: '🛡️ Jessicas Geschichte hinter unseren Apps lesen',
    previewAria: 'Vorschau auf den RaggieSoft Launcher mit Buchleser, Hörraum, Backstage und StoreTrainer',
    previewTitle: '🚀 RaggieSoft Launcher — Installierte & verfügbare Apps',
    readyToOpen: 'Bereit zum Öffnen',
    pillarsTitle: 'Entwickelt für Leser, Hörer & entspannten Komfort',
    pillarsLead: 'Alles, was Sie für RaggieSoft offline brauchen — und nichts, was Ihnen im Weg steht.',
    featuredAppsTitle: 'Vom RaggieSoft Launcher verwaltete Anwendungen',
    featuredAppsLead: 'Installieren Sie nur, was Sie möchten — oder nutzen Sie jederzeit die Web-Ausgaben direkt im Browser.',
    appsEyebrow: '5 Desktop-Anwendungen • Web-Begleiter inklusive',
    appsTitle: 'Alle RaggieSoft-Anwendungen an einem Ort',
    appsLead: 'Filtern Sie unten nach Büchern, Musik oder PC-Spielen, um jede Anwendung kennenzulernen.',
    filterRegionAria: 'RaggieSoft-Anwendungen filtern',
    filterGroupAria: 'Nach Kategorie filtern',
    filterAll: `Alle Apps (${MANAGED_DESKTOP_APPS.length})`,
    filterReading: '📖 Bücher & Extras',
    filterMusic: '🎧 Musik & Liedtexte',
    filterGames: '🕹️ PC-Spiele & Retro',
    searchLabel: 'RaggieSoft-Anwendungen durchsuchen',
    searchPlaceholder: 'Apps suchen (z. B. Liedtexte, offline, Trainer)...',
    updatesEyebrow: 'Integrierter Update-Assistent',
    updatesTitle: 'Mühelose Updates mit Respekt für Computer & Dateien',
    updatesLead: 'Ob eine einzelne App oder die ganze Sammlung — Aktualisierungen richten sich immer nach Ihrem Zeitplan.',
    setupChoiceTitle: 'Schnellinstallation oder Benutzerdefiniert — jederzeit Ihre Wahl',
    setupChoiceLead: 'Jedes RaggieSoft-Installationsprogramm bietet direkt nach der Lizenzseite zwei klare Wege:',
    setupExpressHtml: '<strong>Schnellinstallation (Empfohlen):</strong> Installiert mit einem einzigen Klick samt gewohnten Verknüpfungen und Standardeinstellungen.',
    setupCustomHtml: '<strong>Benutzerdefinierte Installation:</strong> Wählen Sie Ordner, Verknüpfungen, vorab geladene Offline-Bücher oder das Doppelklick-Verhalten in StoreTrainer.',
    setupUninstallerHtml: '<strong>Umsichtige Deinstallation:</strong> Jedes Kontrollkästchen zum Löschen persönlicher Daten ist standardmäßig deaktiviert, damit Bücher, Musik oder Spielprofile nie versehentlich verloren gehen!',
    btnCleanup: '🧹 Bereinigungswerkzeug für geteilte Computer →',
    btnFaq: 'Häufige Fragen & Tipps lesen',
    btnWaystation: '🔮 Gesamtes RaggieSoft-Verzeichnis öffnen',
    cleanupEyebrow: 'Eigenständiges tragbares Werkzeug • Keine Installation',
    cleanupTitle: 'RaggieSoft Cleanup & Buch-Entferner für geteilte Computer',
    cleanupLeadHtml: 'Hat jemand anderes am Familien- oder Schulcomputer den <em>RaggieSoft Buchleser</em> oder den <em>Hörraum</em> entfernt, während in Ihrem eigenen Benutzerkonto noch Bücher oder Alben liegen? <strong>RaggieSoft Cleanup</strong> startet direkt aus dem Download-Ordner ohne Installation.',
    cleanupPill: 'Signiert von RaggieSoft • Startet sofort',
    cleanupCardTitle: 'Eigenständiges RaggieSoft Cleanup herunterladen',
    cleanupCardLead: 'Speichern Sie die Datei unten und starten Sie sie per Doppelklick, um Ihr persönliches Konto aufzuräumen oder einzelne Offline-Bücher und Alben zu entfernen.',
    cleanupBulletsHtml: [
      '<strong>Keine Installation nötig:</strong> Tragbare Einzeldatei — einfach aus Downloads starten und danach löschen.',
      '<strong>Für geteilte Computer gebaut:</strong> Funktioniert im eigenen Benutzerkonto ohne Administratorkennwort.',
      '<strong>Standardmäßig sicher:</strong> Markiert nur Reste bereits entfernter Apps und schützt Lesezeichen sowie Lesefortschritt.',
      '<strong>Gezieltes Entfernen:</strong> Wechseln Sie zum Reiter <em>Bücher &amp; Musik</em>, um einzelne Bücher oder Alben zu entfernen.'
    ],
    cleanupDownloadBtn: '⬇ RaggieSoft Cleanup herunterladen (RaggieSoftCleanup.exe)',
    cleanupBackBtn: '← Zurück zu Updates & Schutz',
    faqEyebrow: 'Hilfreiche Antworten für jeden Tag',
    faqTitle: 'Fragen & Offline-Tipps',
    faqLead: 'Verständliche Antworten rund um den RaggieSoft Launcher und seine Begleit-Apps.',
    notFoundEyebrow: '404 • Adresse nicht gefunden',
    notFoundTitle: 'Diese Seite gibt es im RaggieSoft Launcher nicht',
    notFoundLeadHtml: 'Unter dieser Adresse wurde keine Seite gefunden. Kehren Sie unten zur Übersicht zurück oder besuchen Sie <strong>The Uncharted Waystation</strong>!',
    notFoundBackBtn: '← Zurück zur Launcher-Startseite',
    notFoundDirBtn: '🔮 Globales RaggieSoft-Verzeichnis öffnen',
    footerHomeSub: '(Launcher & Alltags-Apps)',
    footerPortals: 'Begleitportale:',
    footerHub: 'RaggieSoft-Portal',
    footerSettings: 'RaggieSoft-Einstellungen',
    footerWaystation: 'Gesamtverzeichnis (Waystation)',
    footerJessica: 'Projektgeschichten (Jessica)',
    footerPortfolio: 'Portfolio des Entwicklers',
    footerCode: 'Quelltext:',
    footerCreative: 'Kreative Werke:',
    footerPrivacy: 'Datenschutz',
    footerTerms: 'Nutzungsbedingungen',
    footerAi: 'KI & Kreativprozess | RaggieSoft-Richtlinien',
    footerDisclaimerAria: 'Hinweis zu fiktiven Werken',
    footerDisclaimerHtml:
      '<strong>Hinweis zu fiktiven Werken:</strong> Während <strong>RaggieSoft Home</strong>, der <strong>RaggieSoft Launcher</strong> und seine Desktop-Anwendungen reale Softwarewerkzeuge von <strong>Michael P. Ragsdale</strong> sind, sind sämtliche Figuren, Bands, Universitäten (CPI, VDU), Unternehmen (OmniCorp, Apex Records, Prairie Coachworks, Sainte-Claire), Verkehrsbetriebe sowie Bezeichnungen mit „LLC“, „Trust“ oder „Holdings“ in den kreativen Werken von RaggieSoft frei erfunden.',
    pillars: [
      {
        icon: '🔓',
        title: 'Ohne Anmeldung, ohne Hintergrundlast',
        body: 'Der RaggieSoft Launcher läuft nur, wenn Sie ihn öffnen — ohne E-Mail-Konto, ohne Hintergrunddienst und ohne störende Einblendungen.'
      },
      {
        icon: '⚡',
        title: 'Schnellinstallation oder volle Auswahl',
        body: 'Wählen Sie die Ein-Klick-Schnellinstallation oder legen Sie Ordner und Verknüpfungen individuell fest.'
      },
      {
        icon: '🛡️',
        title: 'Ihre Offline-Bibliothek bleibt geschützt',
        body: 'Das Aktualisieren oder Entfernen einer App löscht niemals Ihre heruntergeladenen Bücher, Alben, Lesevorlieben oder Spielprofile.'
      }
    ],
    updateHighlights: [
      {
        icon: '🔄',
        title: 'Gemeinsamer Update-Assistent',
        body: 'Klicken Sie im Launcher oder im Info-Fenster einer beliebigen RaggieSoft-App auf „Nach Updates suchen“.'
      },
      {
        icon: '🎛️',
        title: 'Schritt für Schritt oder Ein-Klick-Modus',
        body: 'Aktivieren Sie die Schnellinstallation im Launcher für reibungslose Ein-Klick-Updates oder sehen Sie jeden Schritt einzeln.'
      },
      {
        icon: '👤',
        title: 'Mit oder ohne Administratorrechte',
        body: 'Installieren Sie für den ganzen Familien-PC oder wählen Sie „Nur für mich installieren“ ganz ohne Administratorkennwort.'
      }
    ],
    faqs: [
      {
        question: 'Brauche ich ein Benutzerkonto oder eine ständige Internetverbindung?',
        answer: 'Niemals! Keine unserer Apps oder Websites nutzt Konten oder Abonnements. Sobald ein Buch oder Album heruntergeladen ist, können Sie komplett offline lesen und hören.'
      },
      {
        question: 'Kann ich Bücher und Musik auch direkt im Webbrowser ohne Installation nutzen?',
        answer: 'Ja! Jede Desktop-App hat ein vollwertiges Web-Pendant — books.raggiesoft.com, music.raggiesoft.com und backstage.raggiesoft.com — für Smartphone, Tablet, Mac, Linux und PC.'
      },
      {
        question: 'Was passiert bei einem Update mit meinen Büchern, Alben und StoreTrainer-Profilen?',
        answer: 'Sie bleiben zu 100 % erhalten. Selbst bei einer Deinstallation bleiben Ihre Offline-Inhalte und Einstellungen standardmäßig geschützt.'
      },
      {
        question: 'Wie sehe ich, wie viel Speicherplatz meine Offline-Bibliothek belegt?',
        answer: 'Die untere Leiste des RaggieSoft Launchers zeigt die genaue Größe Ihrer Offline-Sammlung samt Schaltflächen zum Öffnen des Ordners oder Leeren des Zwischenspeichers.'
      },
      {
        question: 'Was tun, wenn jemand anderes eine RaggieSoft-App auf unserem geteilten PC entfernt hat?',
        answer: 'Laden Sie unser eigenständiges Werkzeug RaggieSoft Cleanup herunter! Es läuft ohne Installation direkt aus dem Download-Ordner und räumt Ihr Konto ohne Administratorkennwort auf.'
      },
      {
        question: 'Wo finde ich eine Übersicht aller RaggieSoft-Websites und Geschichtenwelten?',
        answer: 'Besuchen Sie The Uncharted Waystation (waystation.raggiesoft.com) für das Gesamtverzeichnis oder Jessicas Arbeitszimmer (jessica.raggiesoft.com) für die Hintergrundgeschichten!'
      }
    ],
    apps: localizeApps({
      'book-reader': {
        title: 'RaggieSoft Buchleser',
        categoryBadge: 'Bücher & interaktive Romane',
        summary: 'Lesen Sie jeden Roman der Ocean View Archives und jedes interaktive Story-Crossroads-Abenteuer offline mit anpassbarer Schriftgröße, warmen Lesefarben, Illustrationen und Kapitel-Soundtracks.',
        highlights: [
          'Komplette Romane samt Illustrationen für Reisen, Pendelstrecken oder zu Hause offline speichern.',
          'Schriftgröße, Zeilenabstand sowie Tageslicht-, Sepia- oder Nachtfarben frei einstellen.',
          'Direkt zu Kapitelsongs im Hörraum oder zu Bonusnotizen in Backstage wechseln.'
        ],
        webLabel: 'Web-Ausgabe öffnen (books.raggiesoft.com)',
        secondaryLabel: 'Story Crossroads entdecken'
      },
      'listening-room': {
        title: 'Der Hörraum',
        categoryBadge: 'Musik & synchrone Liedtexte',
        summary: 'Streamen oder speichern Sie komplette Alben von Engine Room Records mit unterbrechungsfreier Wiedergabe, zeilensynchronen Liedtexten und Begleitheften.',
        highlights: [
          'Lieblingsalben von The Stardust Engine, Crimson Node, Firelight und weiteren Bands offline speichern.',
          'Liedtexte im Takt zum Gesang mitlesen oder per Klick zu jeder Strophe springen.',
          'Spielt nahtlos mit dem RaggieSoft Buchleser zusammen.'
        ],
        webLabel: 'Web-Ausgabe öffnen (music.raggiesoft.com)',
        secondaryLabel: 'Alle 7 Bands kennenlernen'
      },
      backstage: {
        imprint: 'RaggieSoft Media Bonusinhalte',
        categoryBadge: 'Hinter den Kulissen & Handlungsbögen',
        summary: 'Wie die Bonus-Disc einer Sammlerbox: Hintergrundessays, Briefwechsel der Figuren und buchübergreifende Handlungsbögen.',
        highlights: [
          'Hintergrundgeschichten geordnet nach Buchreihe und Musikära durchstöbern.',
          'Geführten Handlungsbögen in chronologischer Reihenfolge folgen.',
          'Öffnet sich sofort beim Klick auf eine Bonuskarte im Buchleser.'
        ],
        webLabel: 'Web-Ausgabe öffnen (backstage.raggiesoft.com)'
      },
      storetrainer: {
        imprint: 'PC-Spiele- & Trainer-Verwaltung',
        categoryBadge: 'PC-Spiele & Trainer',
        summary: 'Verwalten Sie klassische und moderne PC-Spiele zusammen mit ihren Trainern, Spielstand-Sicherungen und Tastenkürzel-Karten.',
        highlights: [
          'Mit gewähltem Trainer starten — oder jederzeit „Nur Spiel starten“ wählen.',
          'Trainer-Archive entpacken, Begleitinfos lesen und Tastenkürzel-Karte einblenden.',
          'Enthält einen Assistenten zum Übernehmen klassischer StoreTrainer-1.0- und -1.1-Profile.'
        ],
        webLabel: 'StoreTrainer-Portal besuchen',
        secondaryLabel: 'Quelloffenes Archiv ansehen'
      },
      'storetrainer-classic': {
        title: 'StoreTrainer Classic (Retro-Ausgabe v1.1)',
        imprint: 'Bewahrung klassischer Spiele-PCs 1995 – 2000',
        categoryBadge: 'Retro-PC-Bewahrung',
        summary: 'Für Sammler klassischer Spiele-PCs gebaut und auf modernen Computern automatisch vom RaggieSoft Launcher erkannt.',
        highlights: [
          'Bewahrt das schlanke klassische Design aus Michaels ursprünglicher Entwicklung.',
          'Speichert My-StoreFiles-Profile, die zu 100 % zwischen v1.0 und v1.1 kompatibel bleiben.',
          'Schaltet Internetprüfungen auf Offline-Retro-PCs automatisch ab.'
        ],
        webLabel: 'Retro-Ausgabe entdecken'
      }
    })
  },
  fr: {
    ...({} as LauncherUiStrings)
  },
  cs: {
    skipToMain: 'Přeskočit na hlavní obsah',
    brandSub: 'RaggieSoft Home • Knihy, hudba a hry',
    openMenu: 'Otevřít nabídku',
    closeMenu: 'Zavřít nabídku',
    navAria: 'Navigace Spouštěče RaggieSoft',
    nav: {
      '/': 'Přehled',
      '/apps': 'Zahrnuté aplikace',
      '/updates': 'Snadné aktualizace a bezpečí',
      '/cleanup': 'Nástroj čištění',
      '/faq': 'Otázky a tipy'
    },
    pageTitles: {
      '/': 'Spouštěč RaggieSoft | Domov pro knihy a hudbu',
      '/apps': 'Aplikace ve Spouštěči RaggieSoft',
      '/updates': 'Aktualizace jedním kliknutím | Spouštěč RaggieSoft',
      '/cleanup': 'RaggieSoft Cleanup | Přenosný nástroj čištění',
      '/faq': 'Otázky a offline tipy | Spouštěč RaggieSoft',
      '/404': 'Stránka nenalezena | Spouštěč RaggieSoft'
    },
    settingsLink: '⚙️ Nastavení',
    themeSwitchAria: 'Přepnout mezi světlým a tmavým motivem',
    themeDark: '🌙 Tmavý',
    themeLight: '☀️ Světlý',
    themeSysDark: '🌓 Zařízení (Tmavý)',
    themeSysLight: '🌓 Zařízení (Světlý)',
    themeDefault: '🌓 Motiv',
    noAppsTitle: 'Žádná aplikace neodpovídá tomuto hledání',
    noAppsBody: `Vymažte filtr a zobrazte všech ${MANAGED_DESKTOP_APPS.length} aplikací spravovaných Spouštěčem RaggieSoft.`,
    heroEyebrow: 'RaggieSoft Home • Čtení, hudba a hry pro každý den',
    heroTitle: 'Jeden klidný domov pro každou knihu, album i hru RaggieSoft.',
    heroLeadHtml:
      'Vítejte v <strong>RaggieSoft Home</strong> — naší rodině aplikací bez účtů pro čtení příběhů, poslech hudby a klasické hry vlastním tempem. <strong>Spouštěč RaggieSoft</strong> spojuje <em>Čtečku knih</em>, <em>Poslechovou místnost</em>, <em>RaggieSoft Backstage</em>, <em>Nastavení RaggieSoft</em> a <em>StoreTrainer</em> v jednom přehledném okně.',
    heroBtnApps: 'Prozkoumat zahrnuté aplikace →',
    heroBtnUpdates: 'Jak fungují aktualizace jedním kliknutím',
    heroBtnSettings: '⚙️ Otevřít Nastavení RaggieSoft',
    heroBtnJessica: '🛡️ Přečíst příběh Jessicy za našimi aplikacemi',
    previewAria: 'Náhled Spouštěče RaggieSoft se Čtečkou knih, Poslechovou místností, Backstage a StoreTrainerem',
    previewTitle: '🚀 Spouštěč RaggieSoft — Nainstalované a dostupné aplikace',
    readyToOpen: 'Připraveno k otevření',
    pillarsTitle: 'Navrženo pro čtenáře, posluchače a každodenní pohodlí',
    pillarsLead: 'Vše, co potřebujete k užívání RaggieSoftu offline — a nic, co by překáželo.',
    featuredAppsTitle: 'Aplikace spravované Spouštěčem RaggieSoft',
    featuredAppsLead: 'Nainstalujte si jen ty, které chcete — nebo kdykoli využijte jejich webové verze přímo v prohlížeči.',
    appsEyebrow: '5 počítačových aplikací • Webové verze v ceně',
    appsTitle: 'Všechny aplikace RaggieSoft na jednom místě',
    appsLead: 'Filtrujte níže podle knih, hudby nebo PC her a zjistěte, co jednotlivé aplikace umějí.',
    filterRegionAria: 'Filtrovat aplikace RaggieSoft',
    filterGroupAria: 'Filtrovat podle kategorie',
    filterAll: `Všechny aplikace (${MANAGED_DESKTOP_APPS.length})`,
    filterReading: '📖 Knihy a bonusy',
    filterMusic: '🎧 Hudba a texty',
    filterGames: '🕹️ PC hry a retro',
    searchLabel: 'Hledat v aplikacích RaggieSoft',
    searchPlaceholder: 'Hledat aplikace (např. texty, offline, trainery)...',
    updatesEyebrow: 'Vestavěný průvodce aktualizacemi',
    updatesTitle: 'Snadné aktualizace s respektem k vašemu počítači i souborům',
    updatesLead: 'Ať nainstalujete jednu aplikaci nebo celou rodinu, novinky máte vždy pod svou kontrolou.',
    setupChoiceTitle: 'Rychlá instalace, nebo vlastní nastavení — vždy vaše volba',
    setupChoiceLead: 'Každý instalátor RaggieSoft nabízí hned po licenční obrazovce dvě jasné cesty:',
    setupExpressHtml: '<strong>Rychlá instalace (doporučeno):</strong> Nainstaluje jedním kliknutím se standardními zástupci a výchozím nastavením.',
    setupCustomHtml: '<strong>Vlastní instalace:</strong> Umožní vybrat složku, zástupce, předem stažené knihy nebo chování dvojkliku ve StoreTraineru.',
    setupUninstallerHtml: '<strong>Ohleduplný odinstalátor:</strong> Všechna políčka pro smazání dat jsou ve výchozím stavu nezaškrtnutá, abyste nikdy omylem nepřišli o knihy, hudbu či herní profily!',
    btnCleanup: '🧹 Nástroj čištění pro sdílené počítače →',
    btnFaq: 'Časté otázky a tipy',
    btnWaystation: '🔮 Otevřít kompletní rozcestník RaggieSoft',
    cleanupEyebrow: 'Samostatný přenosný nástroj • Bez instalace',
    cleanupTitle: 'RaggieSoft Cleanup a odebrání knih na sdíleném počítači',
    cleanupLeadHtml: 'Odinstaloval někdo jiný na rodinném či školním PC <em>Čtečku knih RaggieSoft</em> nebo <em>Poslechovou místnost</em>, zatímco ve vašem účtu zůstaly stažené knihy či alba? <strong>RaggieSoft Cleanup</strong> se spouští přímo ze složky Stažené soubory bez jakékoliv instalace.',
    cleanupPill: 'Podepsáno RaggieSoftem • Okamžité spuštění',
    cleanupCardTitle: 'Stáhnout samostatný RaggieSoft Cleanup',
    cleanupCardLead: 'Uložte soubor níže a poklepejte na něj, kdykoli budete chtít uklidit svůj osobní účet nebo odebrat vybrané offline knihy a alba.',
    cleanupBulletsHtml: [
      '<strong>Nikam se neinstaluje:</strong> Přenosný jediný soubor — spusťte jej ze Stažených souborů a po dokončení smažte.',
      '<strong>Pro sdílené počítače:</strong> Funguje ve vašem osobním účtu bez hesla správce.',
      '<strong>Bezpečné ve výchozím stavu:</strong> Označí pouze zbytky po odebraných aplikacích a chrání vaše záložky i postup čtení.',
      '<strong>Výběrové odebrání knih a alb:</strong> Na kartě <em>Knihy a hudba</em> můžete odebírat jednotlivé knihy nebo alba po jednom.'
    ],
    cleanupDownloadBtn: '⬇ Stáhnout RaggieSoft Cleanup (RaggieSoftCleanup.exe)',
    cleanupBackBtn: '← Zpět na aktualizace a bezpečí',
    faqEyebrow: 'Užitečné každodenní odpovědi',
    faqTitle: 'Otázky a offline tipy',
    faqLead: 'Srozumitelné odpovědi o Spouštěči RaggieSoft a doprovodných aplikacích.',
    notFoundEyebrow: '404 • Adresa nenalezena',
    notFoundTitle: 'Tato stránka ve Spouštěči RaggieSoft není',
    notFoundLeadHtml: 'Na této adrese jsme nenašli žádnou stránku. Vraťte se na přehled níže nebo navštivte <strong>The Uncharted Waystation</strong>!',
    notFoundBackBtn: '← Zpět na úvod Spouštěče RaggieSoft',
    notFoundDirBtn: '🔮 Otevřít globální rozcestník RaggieSoft',
    footerHomeSub: '(Spouštěč a každodenní aplikace)',
    footerPortals: 'Doprovodné portály:',
    footerHub: 'Portál RaggieSoft',
    footerSettings: 'Nastavení RaggieSoft',
    footerWaystation: 'Globální rozcestník (Waystation)',
    footerJessica: 'Příběhy projektů (Jessica)',
    footerPortfolio: 'Portfolio autora',
    footerCode: 'Kód:',
    footerCreative: 'Tvůrčí díla:',
    footerPrivacy: 'Zásady ochrany soukromí',
    footerTerms: 'Podmínky užití',
    footerAi: 'AI a tvůrčí proces | Správa RaggieSoft',
    footerDisclaimerAria: 'Prohlášení o fiktivním díle',
    footerDisclaimerHtml:
      '<strong>Prohlášení o fiktivním díle:</strong> Zatímco <strong>RaggieSoft Home</strong>, <strong>Spouštěč RaggieSoft</strong> a jeho počítačové aplikace jsou skutečné softwarové nástroje vytvořené <strong>Michaelem P. Ragsdalem</strong>, veškeré postavy, kapely, univerzity (CPI, VDU), společnosti (OmniCorp, Apex Records, Prairie Coachworks, Sainte-Claire), dopravní podniky a subjekty s „LLC“, „Trust“ či „Holdings“ v tvůrčích dílech RaggieSoft jsou fiktivní.',
    pillars: [
      {
        icon: '🔓',
        title: 'Bez přihlašování, bez zátěže na pozadí',
        body: 'Spouštěč RaggieSoft běží jen tehdy, když jej otevřete — nevyžaduje e-mailový účet a neobtěžuje vyskakovacími okny.'
      },
      {
        icon: '⚡',
        title: 'Rychlá instalace, nebo plná kontrola',
        body: 'Zvolte instalaci jedním kliknutím, nebo si vyberte vlastní složku a zástupce.'
      },
      {
        icon: '🛡️',
        title: 'Vaše offline knihovna zůstává v bezpečí',
        body: 'Aktualizace ani odebrání aplikace nikdy nesmaže stažené knihy, alba, předvolby čtení ani herní profily.'
      }
    ],
    updateHighlights: [
      {
        icon: '🔄',
        title: 'Společný průvodce aktualizacemi',
        body: 'Klikněte na „Zkontrolovat aktualizace“ ve Spouštěči nebo v okně O aplikaci libovolného programu RaggieSoft.'
      },
      {
        icon: '🎛️',
        title: 'Krok za krokem, nebo tichý režim jedním kliknutím',
        body: 'Zapněte rychlou instalaci ve Spouštěči pro plynulé aktualizace jedním kliknutím, nebo si projděte každou obrazovku.'
      },
      {
        icon: '👤',
        title: 'S právy správce i bez nich',
        body: 'Instalujte pro celý rodinný počítač, nebo zvolte „Instalovat jen pro mě“ zcela bez hesla správce.'
      }
    ],
    faqs: [
      {
        question: 'Musím si zakládat účet nebo být trvale připojen k internetu?',
        answer: 'Nikdy! Žádná z našich aplikací ani webů nepoužívá účty či předplatné. Po stažení knihy nebo alba můžete číst a poslouchat zcela offline.'
      },
      {
        question: 'Mohu knihy číst a hudbu poslouchat i přímo ve webovém prohlížeči bez instalace?',
        answer: 'Ano! Každá aplikace má své plnohodnotné webové dvojče — books.raggiesoft.com, music.raggiesoft.com a backstage.raggiesoft.com — pro telefony, tablety, Mac, Linux i PC.'
      },
      {
        question: 'Co se stane s mými knihami, hudbou a profily StoreTrainer při aktualizaci?',
        answer: 'Zůstanou 100% nedotčené. I při odinstalaci zůstávají offline stažené soubory a předvolby ve výchozím stavu v bezpečí.'
      },
      {
        question: 'Jak zjistím, kolik místa zabírají mé offline knihy a alba?',
        answer: 'Spodní lišta Spouštěče RaggieSoft ukazuje přesnou velikost offline knihovny spolu s tlačítky pro otevření složky nebo vyčištění mezipaměti.'
      },
      {
        question: 'Co když někdo jiný odebral aplikaci RaggieSoft na našem sdíleném počítači?',
        answer: 'Stáhněte si samostatný nástroj RaggieSoft Cleanup! Spouští se ze Stažených souborů bez instalace a vyčistí váš účet bez hesla správce.'
      },
      {
        question: 'Kde najdu kompletní mapu všech webů a příběhových světů RaggieSoft?',
        answer: 'Navštivte The Uncharted Waystation (waystation.raggiesoft.com) pro úplný katalog nebo Pracovnu Jessicy (jessica.raggiesoft.com) pro příběhy jednotlivých projektů!'
      }
    ],
    apps: localizeApps({
      'book-reader': {
        title: 'Čtečka knih RaggieSoft',
        categoryBadge: 'Knihy a interaktivní romány',
        summary: 'Čtěte každý román Ocean View Archives i interaktivní dobrodružství Story Crossroads offline s nastavitelným písmem, teplými motivy, ilustracemi a hudebním doprovodem.',
        highlights: [
          'Stáhněte si celé romány s ilustracemi na cesty, do vlaku nebo na chatu.',
          'Upravte velikost písma, řádkování a palety Den, Sépie nebo Noc.',
          'Přecházejte přímo k písním v Poslechové místnosti nebo k bonusům v Backstage.'
        ],
        webLabel: 'Otevřít webovou verzi (books.raggiesoft.com)',
        secondaryLabel: 'Prozkoumat Story Crossroads'
      },
      'listening-room': {
        title: 'Poslechová místnost',
        categoryBadge: 'Hudba a synchronizované texty',
        summary: 'Poslouchejte nebo ukládejte celá alba Engine Room Records s plynulým přehráváním, synchronizovanými texty a průvodními brožurami.',
        highlights: [
          'Uložte si oblíbená alba The Stardust Engine, Crimson Node, Firelight a dalších kapel pro offline poslech.',
          'Sledujte zvýrazňování veršů v rytmu zpěvu nebo kliknutím přeskočte na libovolnou sloku.',
          'Spolupracuje plynule se Čtečkou knih RaggieSoft.'
        ],
        webLabel: 'Otevřít webovou verzi (music.raggiesoft.com)',
        secondaryLabel: 'Poznat všech 7 kapel'
      },
      backstage: {
        imprint: 'Bonusové materiály RaggieSoft Media',
        categoryBadge: 'Zákulisí a příběhové oblouky',
        summary: 'Jako bonusový disk oblíbené kolekce: zákulisní spisy, korespondence postav a chronologické příběhové oblouky.',
        highlights: [
          'Procházejte komentáře a příběhy z natáčení seřazené podle knih a hudebních období.',
          'Sledujte vedené příběhové oblouky v chronologickém pořadí.',
          'Otevírá se okamžitě po kliknutí na bonusovou kartu ve Čtečce knih.'
        ],
        webLabel: 'Otevřít webovou verzi (backstage.raggiesoft.com)'
      },
      storetrainer: {
        imprint: 'Správce PC her a trainerů',
        categoryBadge: 'PC hry a trainery',
        summary: 'Mějte své klasické i moderní PC hry spárované s jejich trainery, zálohami uložených pozic a kartami klávesových zkratek.',
        highlights: [
          'Spusťte hru s vybraným trainerem — nebo kdykoli klikněte na „Spustit jen hru“.',
          'Rozbalujte archivy ZIP, prohlížejte informační soubory a otevřete plovoucí kartu zkratek.',
          'Obsahuje průvodce pro převod klasických profilů StoreTrainer 1.0 a 1.1.'
        ],
        webLabel: 'Navštívit portál StoreTrainer',
        secondaryLabel: 'Zobrazit otevřený archiv'
      },
      'storetrainer-classic': {
        title: 'StoreTrainer Classic (Retro edice v1.1)',
        imprint: 'Zachování klasických herních PC 1995 – 2000',
        categoryBadge: 'Zachování retro PC',
        summary: 'Vytvořeno pro sběratele dobových herních počítačů a automaticky rozpoznáváno Spouštěčem RaggieSoft.',
        highlights: [
          'Zachovává lehký klasický vzhled z Michaelova původního návrhu.',
          'Ukládá profily My StoreFiles 100% kompatibilní mezi verzemi 1.0 a 1.1.',
          'Na offline historických počítačích automaticky vypíná kontroly internetu.'
        ],
        webLabel: 'Prozkoumat retro edici'
      }
    })
  },
  la: {
    skipToMain: 'Transi ad materiam principalem',
    brandSub: 'RaggieSoft Home • Libri, Musica et Ludi',
    openMenu: 'Aperi indicem',
    closeMenu: 'Claude indicem',
    navAria: 'Navigatio Emissorii RaggieSoft',
    nav: {
      '/': 'Conspectus',
      '/apps': 'Programmata Inclusa',
      '/updates': 'Renovationes et Tutela',
      '/cleanup': 'Instrumentum Purgandi',
      '/faq': 'Quaestiones et Consilia'
    },
    pageTitles: {
      '/': 'RaggieSoft Launcher | Domus Librorum et Musicae',
      '/apps': 'Programmata in RaggieSoft Launcher',
      '/updates': 'Renovationes Faciles | RaggieSoft Launcher',
      '/cleanup': 'RaggieSoft Cleanup | Instrumentum Purgandi',
      '/faq': 'Quaestiones et Consilia | RaggieSoft Launcher',
      '/404': 'Pagina Non Inventa | RaggieSoft Launcher'
    },
    settingsLink: '⚙️ Optiones',
    themeSwitchAria: 'Permuta inter speciem claram et obscuram',
    themeDark: '🌙 Obscura',
    themeLight: '☀️ Clara',
    themeSysDark: '🌓 Instrumentum (Obscura)',
    themeSysLight: '🌓 Instrumentum (Clara)',
    themeDefault: '🌓 Species',
    noAppsTitle: 'Nullum programma huic inquisitioni respondet',
    noAppsBody: `Dele colum ut omnia ${MANAGED_DESKTOP_APPS.length} programmata a RaggieSoft Launcher curata videas.`,
    heroEyebrow: 'RaggieSoft Home • Lectio, Musica et Ludi Cotidiani',
    heroTitle: 'Una Domus Placida Omni Libro, Albo et Ludo RaggieSoft.',
    heroLeadHtml:
      'Salve in <strong>RaggieSoft Home</strong> — familiam programmatum sine ratione utente ad fabulas, musicam et ludos classicos tuo gradu fruendos. <strong>RaggieSoft Launcher</strong> coniungit <em>Lectorem Librorum</em>, <em>Conclave Auditionis</em>, <em>RaggieSoft Backstage</em>, <em>Optiones RaggieSoft</em> et <em>StoreTrainer</em> in una fenestra nitida.',
    heroBtnApps: 'Explora Programmata Inclusa →',
    heroBtnUpdates: 'Quomodo Renovationes Uno Ictu Fiant',
    heroBtnSettings: '⚙️ Aperi Optiones RaggieSoft',
    heroBtnJessica: '🛡️ Lege Historiam Iessicae Post Programmata Nostra',
    previewAria: 'Conspectus RaggieSoft Launcher cum Lectore Librorum, Conclavi Auditionis, Backstage et StoreTrainer',
    previewTitle: '🚀 RaggieSoft Launcher — Programmata Instructa et Parata',
    readyToOpen: 'Paratum Aperiri',
    pillarsTitle: 'Compositum Lectoribus, Auditoribus et Commoditati Cotidianae',
    pillarsLead: 'Omnia necessaria ad RaggieSoft sine rete fruendum — nihil impedimenti.',
    featuredAppsTitle: 'Programmata a RaggieSoft Launcher Curata',
    featuredAppsLead: 'Instrue tantum quae cupis — aut editionibus interretialibus statim in navigatro utere.',
    appsEyebrow: '5 Programmata Mensalia • Editiones Interretiales Inclusae',
    appsTitle: 'Omnia Programmata RaggieSoft Uno in Loco',
    appsLead: 'Secerne infra per Libros, Musicam aut Ludos ut quidque programma cognoscas.',
    filterRegionAria: 'Secerne programmata RaggieSoft',
    filterGroupAria: 'Secerne per genus',
    filterAll: `Omnia (${MANAGED_DESKTOP_APPS.length})`,
    filterReading: '📖 Libri et Addita',
    filterMusic: '🎧 Musica et Verba',
    filterGames: '🕹️ Ludi et Antiqua',
    searchLabel: 'Quaere programmata RaggieSoft',
    searchPlaceholder: 'Quaere (e.g. verba, sine rete, trainers)...',
    updatesEyebrow: 'Minister Renovationis Insitus',
    updatesTitle: 'Renovationes Faciles Quae Computatrum et Tabulas Tuas Observant',
    updatesLead: 'Sive unum programma sive omnia instruis, novitates semper arbitrio tuo parent.',
    setupChoiceTitle: 'Instructio Celer an Propria — Arbitrium Tuum Semper',
    setupChoiceLead: 'Omne instrumentum instructionis RaggieSoft duas vias claras post paginam licentiae praebet:',
    setupExpressHtml: '<strong>Instructio Celer (Commendata):</strong> Uno ictu cum compendiis solitis et optatis pristinis instruit.',
    setupCustomHtml: '<strong>Instructio Propria:</strong> Sinit eligere capsam, compendia, libros sine rete aut usum duplicis ictus in StoreTrainer.',
    setupUninstallerHtml: '<strong>Sublatio Provida:</strong> Omnis arcula delendi notitias natura vacua manet ne umquam libros, musicam aut ludos casu amittas!',
    btnCleanup: '🧹 Instrumentum Purgandi Computatri Communis →',
    btnFaq: 'Lege Quaestiones et Consilia',
    btnWaystation: '🔮 Lustra Indicem Universum RaggieSoft',
    cleanupEyebrow: 'Instrumentum Portabile Solutum • Nulla Instructio',
    cleanupTitle: 'RaggieSoft Cleanup et Sublatio Librorum in Computatro Communi',
    cleanupLeadHtml: 'Num alius in computatro domestico vel scholastico <em>Lectorem Librorum</em> aut <em>Conclave Auditionis</em> sustulit dum ratio tua adhuc libros vel alba servat? <strong>RaggieSoft Cleanup</strong> recta ex capsa receptorum currit nihil instruens.',
    cleanupPill: 'Signatum a RaggieSoft • Statim Currit',
    cleanupCardTitle: ' sume RaggieSoft Cleanup Solutum',
    cleanupCardLead: 'Serva scapus infra et bis feri quotiens rationem tuam purgare aut singulos libros albaque sine rete removere vis.',
    cleanupBulletsHtml: [
      '<strong>Nusquam Instruitur:</strong> Unus scapus portabilis — ex receptis curre et opere perfecto dele.',
      '<strong>Factum Computatris Communibus:</strong> Intra rationem tuam sine tessera magistri operatur.',
      '<strong>Tutum Natura:</strong> Solas reliquias programmatum sublatorum notat atque signa lectionis servat.',
      '<strong>Sublatio Selecta:</strong> Transi ad paginam <em>Libri et Musica</em> ut singulos libros vel alba removeas.'
    ],
    cleanupDownloadBtn: '⬇ Sume RaggieSoft Cleanup (RaggieSoftCleanup.exe)',
    cleanupBackBtn: '← Redi ad Renovationes et Tutelam',
    faqEyebrow: 'Responsa Utilia Cotidiana',
    faqTitle: 'Quaestiones et Consilia Sine Rete',
    faqLead: 'Responsa dilucida de RaggieSoft Launcher et programmatibus comitantibus.',
    notFoundEyebrow: '404 • Locus Non Inventus',
    notFoundTitle: 'Haec Pagina in RaggieSoft Launcher Non Est',
    notFoundLeadHtml: 'Nullam paginam hoc loco invenimus. Redi ad conspectum infra aut visita <strong>The Uncharted Waystation</strong>!',
    notFoundBackBtn: '← Redi ad Vestibulum RaggieSoft Launcher',
    notFoundDirBtn: '🔮 Aperi Indicem Universum RaggieSoft',
    footerHomeSub: '(Emissorium et Programmata Cotidiana)',
    footerPortals: 'Vestibula comitantia:',
    footerHub: 'Vestibulum RaggieSoft',
    footerSettings: 'Optiones RaggieSoft',
    footerWaystation: 'Index Universus (Waystation)',
    footerJessica: 'Historiae Operum (Jessica)',
    footerPortfolio: 'Index Auctoris',
    footerCode: 'Codex:',
    footerCreative: 'Opera Artis:',
    footerPrivacy: 'Ratio Secreti',
    footerTerms: 'Leges Usus',
    footerAi: 'IA et Ars Creandi | Regimen RaggieSoft',
    footerDisclaimerAria: 'Monitum de Opere Ficto',
    footerDisclaimerHtml:
      '<strong>Monitum de Opere Ficto:</strong> Quamquam <strong>RaggieSoft Home</strong>, <strong>RaggieSoft Launcher</strong> et programmata comitantia vera instrumenta a <strong>Michaele P. Ragsdale</strong> creata sunt, omnes personae, greges musici, academiae (CPI, VDU), societates (OmniCorp, Apex Records, Prairie Coachworks, Sainte-Claire), cursus publici et nomina cum « LLC », « Trust » vel « Holdings » in operibus RaggieSoft ficta sunt.',
    pillars: [
      {
        icon: '🔓',
        title: 'Nulla Ratio Utentis, Nullum Onus Occultum',
        body: 'RaggieSoft Launcher tum solum currit cum aperis — sine inscriptione electronica et sine fenestris molestis.'
      },
      {
        icon: '⚡',
        title: 'Instructio Celer aut Arbitrium Plenum',
        body: 'Elige instructionem unius ictus aut constitue ipse capsam et compendia.'
      },
      {
        icon: '🛡️',
        title: 'Bibliotheca Tua Sine Rete Semper Tuta Manet',
        body: 'Renovatio vel sublatio programmatis numquam libros, alba musica, optata lectionis aut ludos servatos delet.'
      }
    ],
    updateHighlights: [
      {
        icon: '🔄',
        title: 'Minister Renovationis Communis',
        body: 'Preme « Quaere Renovationes » intra RaggieSoft Launcher aut in fenestra De Programmate cuiuslibet operis RaggieSoft.'
      },
      {
        icon: '🎛️',
        title: 'Gradatim aut Uno Ictu Placido',
        body: 'Adhibe Instructionem Celerem ad renovationes lenes unius ictus, aut singulas paginas inspice.'
      },
      {
        icon: '👤',
        title: 'Cum Iure Magistri aut Sine Eo',
        body: 'Instrue omnibus in computatro domestico, aut elige « Instrue mihi soli » sine tessera magistri.'
      }
    ],
    faqs: [
      {
        question: 'Oportetne rationem creare aut reti perpetuo iungi?',
        answer: 'Numquam! Nullum programma nostrum rationem vel stipendium poscit. Libro aut albo recepto, sine rete legere et audire potes.'
      },
      {
        question: 'Possumne libros legere et musicam audire in navigatro nihil instruens?',
        answer: 'Ita! Omne programma geminum interretiale habet — books.raggiesoft.com, music.raggiesoft.com et backstage.raggiesoft.com — in telephonis, tabulis et computatris.'
      },
      {
        question: 'Quid fit libris, musicae et tabulis StoreTrainer cum programma renovatur?',
        answer: 'Omnino integra manent. Etiam sublato programmate, recepta tua et optata natura tuta servantur.'
      },
      {
        question: 'Quomodo cognosco quantum spatii libri et alba sine rete occupent?',
        answer: 'Limbus inferior RaggieSoft Launcher magnitudinem exactam bibliothecae ostendit cum globulis ad capsam aperiendam.'
      },
      {
        question: 'Quid si alius programma RaggieSoft in computatro nostro communi sustulit?',
        answer: 'Sume instrumentum solutum RaggieSoft Cleanup! Ex capsa receptorum nihil instruens currit et rationem tuam purgat.'
      },
      {
        question: 'Ubi tabulam omnium sedium et mundorum RaggieSoft videre possum?',
        answer: 'Visita The Uncharted Waystation (waystation.raggiesoft.com) ad indicem plenum aut Studium Iessicae (jessica.raggiesoft.com)!'
      }
    ],
    apps: localizeApps({
      'book-reader': {
        title: 'Lector Librorum RaggieSoft',
        categoryBadge: 'Libri et Fabulae Biviae',
        summary: 'Lege omnem librum Ocean View Archives et omnem fabulam Story Crossroads sine rete cum litteris mutabilibus, coloribus calidis, imaginibus et carminibus.',
        highlights: [
          'Serva libros integros cum imaginibus ad iter vel otium sine rete.',
          'Apta magnitudinem litterarum, spatia versuum et species Diei, Sepiae aut Noctis.',
          'Transi recta ad carmina in Conclavi Auditionis aut fasciculos Backstage.'
        ],
        webLabel: 'Aperi Editionem Interretialem (books.raggiesoft.com)',
        secondaryLabel: 'Explora Story Crossroads'
      },
      'listening-room': {
        title: 'Conclave Auditionis',
        categoryBadge: 'Musica et Verba Concinentia',
        summary: 'Audi vel serva alba integra Engine Room Records cum cursu continuo, verbis ad vocem respondentibus et libellis.',
        highlights: [
          'Serva alba dilecta The Stardust Engine, Crimson Node, Firelight aliorumque sine rete.',
          'Specta versus cum cantu fulgentes aut preme versum ut eo salias.',
          'Cum Lectore Librorum RaggieSoft concorditer canit.'
        ],
        webLabel: 'Aperi Editionem Interretialem (music.raggiesoft.com)',
        secondaryLabel: 'Cognosce Omnes 7 Greges'
      },
      backstage: {
        imprint: 'Additamenta RaggieSoft Media',
        categoryBadge: 'Post Aulaea et Arcus Fabularum',
        summary: 'Velut orbis additus in capsa dilecta: commentarii post aulaea, epistulae personarum et Arcus Fabularum.',
        highlights: [
          'Lustra commentarios et historias secundum libros et aetates musicas.',
          'Sequere Arcus Fabularum ordine temporum.',
          'Statim ex charta addita intra Lectorem Librorum aperitur.'
        ],
        webLabel: 'Aperi Editionem Interretialem (backstage.raggiesoft.com)'
      },
      storetrainer: {
        imprint: 'Ordinator Ludorum PC et Adiutorum',
        categoryBadge: 'Ludi PC et Trainers',
        summary: 'Coniunge ludos PC classicos recentesque cum adiutoribus, tutelis ludorum servatorum et chartis clavium.',
        highlights: [
          'Incipe cum adiutore — aut preme « Incipe Ludum Solum » quovis tempore.',
          'volve capsas ZIP, lege notas classicas et ostende chartam clavium.',
          'Continet ministrum qui tabulas StoreTrainer 1.0 et 1.1 transfert.'
        ],
        webLabel: 'Visita Vestibulum StoreTrainer',
        secondaryLabel: 'Inspice Tabularium Apertum'
      },
      'storetrainer-classic': {
        title: 'StoreTrainer Classic (Editio Antiqua v1.1)',
        imprint: 'Custodia Computatrorum Classicorum 1995 – 2000',
        categoryBadge: 'Custodia PC Antiquorum',
        summary: 'Factum cultoribus computatrorum antiquorum atque sponte a RaggieSoft Launcher agnitum.',
        highlights: [
          'Servat formam levem classicam quam Michael primum condidit.',
          'Servat tabulas My StoreFiles inter v1.0 et v1.1 congruentes.',
          'Sponte inquisitiones interretiales in computatris sine rete intermittit.'
        ],
        webLabel: 'Explora Editionem Antiquam'
      }
    })
  }
};

// European French shares the clean French localization with Metropolitan phrasing adjustments
LAUNCHER_I18N.fr = {
  ...LAUNCHER_I18N['fr-ca'],
  nav: {
    ...LAUNCHER_I18N['fr-ca'].nav,
    '/apps': 'Applications incluses'
  },
  settingsLink: '⚙️ Réglages',
  heroBtnApps: 'Explorer les applications incluses →',
  heroBtnSettings: '⚙️ Ouvrir les Réglages RaggieSoft',
  heroBtnJessica: '🛡️ Lire l’histoire de Jessica derrière nos applications',
  previewTitle: '🚀 Lanceur RaggieSoft — Applications installées et disponibles',
  footerSettings: 'Réglages RaggieSoft'
};

export function getLauncherStrings(rawLocale?: string | null): LauncherUiStrings {
  return LAUNCHER_I18N[normalizeLauncherLocale(rawLocale)] || EN_US;
}
