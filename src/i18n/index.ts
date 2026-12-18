export const locales = ['is', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'is';

/** Top-level pages. `null` means the page does not exist in that language. */
export const routes = {
  home: { is: '/', en: '/en' },
  projects: { is: '/verkefni', en: '/en/projects' },
  solutions: { is: '/lausnir', en: '/en/solutions' },
  news: { is: '/a-dofinni', en: null },
  about: { is: '/um-okkur', en: '/en/about' },
} as const satisfies Record<string, Record<Locale, string | null>>;

export type RouteKey = keyof typeof routes;

export function projectPath(locale: Locale, slug: string) {
  return `${routes.projects[locale]}/${slug}`;
}

export function newsPath(slug: string) {
  return `${routes.news.is}/${slug}`;
}

export const otherLocale = (locale: Locale): Locale => (locale === 'is' ? 'en' : 'is');

const ui = {
  is: {
    siteName: 'Almannarómur',
    siteTagline: 'Miðstöð gervigreindar og máltækni',
    siteDescription:
      'Almannarómur er miðstöð gervigreindar og máltækni. Við sækjum fram fyrir Ísland í stafrænum heimi svo að samfélagið okkar geti fullnýtt tækifæri tækninnar á eigin forsendum.',
    skipToContent: 'Fara beint í efni',
    menu: 'Valmynd',
    nav: {
      projects: 'Verkefni',
      solutions: 'Lausnir',
      news: 'Á döfinni',
      about: 'Um okkur',
      report: 'Staða gervigreindar á Íslandi',
    },
    switchLanguage: 'English',
    newTab: 'opnast í nýjum flipa',
    projectsSubmenu: 'Undirvalmynd: Verkefni',
    videoTranscript: 'Texti myndbandsins',
    readMore: 'Skoða nánar',
    openSite: 'Opna vef',
    flipShow: 'Sýna lýsingu',
    flipHide: 'Fela lýsingu',
    staffShowBio: 'Sýna lýsingu',
    contactHeading: 'Viltu vinna með Almannarómi eða ert með hugmynd?',
    contactCta: 'Sendu okkur tölvupóst',
    newsletterHeading: 'Skráðu þig á póstlista',
    newsletterEmail: 'Sláðu inn netfangið þitt',
    newsletterSubmit: 'Skrá mig',
    // What the signup box says after the address has been sent (Newsletter.astro).
    newsletterSuccess: 'Takk fyrir skráninguna!',
    newsletterConfirm: 'Næstum komið! Við sendum þér tölvupóst til að staðfesta skráninguna.',
    newsletterAlready: 'Þetta netfang er þegar á póstlistanum.',
    newsletterInvalid: 'Athugaðu netfangið og reyndu aftur.',
    newsletterTooMany: 'Of margar tilraunir. Reyndu aftur eftir nokkrar mínútur.',
    newsletterFailed: 'Ekki tókst að skrá netfangið. Reyndu aftur síðar.',
    newsAll: 'Allt',
    newsEmpty: 'Ekkert efni í þessum flokki enn sem komið er.',
    newsMore: 'Sjá fleiri fréttir',
    newsBack: 'Til baka í Á döfinni',
    moreNews: 'Fleira á döfinni',
    notFoundTitle: 'Síða fannst ekki',
    notFoundBody: 'Síðan sem þú leitar að er ekki til eða hefur verið færð.',
    notFoundCta: 'Fara á forsíðu',
    idNumber: 'Kt.',
  },
  // English: the wording of the professional translation (is-to-en, November 2026). The strings it
  // did not cover (skip link, menu and card labels, mailing list messages, page not found, "ID:")
  // were written for the rebuild and approved by Almannarómur on 30 November 2026.
  // A string added later without English keeps the Icelandic and is marked "untranslated".
  en: {
    siteName: 'Almannarómur',
    // The organisation's description from the homepage text. Almannarómur asked for "Artificial
    // Intelligence" first; the translator had "Language Technology" first.
    siteTagline: 'Center for Artificial Intelligence and Language Technology',
    // The homepage introduction, with the same change of order.
    siteDescription:
      "Almannarómur is Iceland's Center for Artificial Intelligence and Language Technology. We make sure Icelandic works in the technology people use every day, and help Iceland put AI to work on its own terms. We are an independent non-profit foundation.",
    skipToContent: 'Skip to content',
    menu: 'Menu',
    nav: {
      projects: 'Projects',
      solutions: 'Solutions',
      news: 'Upcoming',
      about: 'About us',
      report: 'The State of AI in Iceland',
    },
    switchLanguage: 'Íslenska',
    newTab: 'opens in a new tab',
    projectsSubmenu: 'Submenu: Projects',
    videoTranscript: 'Video transcript',
    readMore: 'Learn more',
    openSite: 'Visit website',
    flipShow: 'Show description',
    flipHide: 'Hide description',
    staffShowBio: 'Show description',
    contactHeading: 'Want to work with us, or have an idea to share?',
    contactCta: 'Send us an email',
    newsletterHeading: 'Sign up for our newsletter',
    newsletterEmail: 'Enter your email address',
    newsletterSubmit: 'Subscribe',
    // Left empty, one of these would show the mailing service's own English message instead.
    newsletterSuccess: 'Thank you for signing up!',
    newsletterConfirm: 'Almost there! We have sent you an email to confirm your subscription.',
    newsletterAlready: 'This email address is already on the mailing list.',
    newsletterInvalid: 'Check the email address and try again.',
    newsletterTooMany: 'Too many attempts. Try again in a few minutes.',
    newsletterFailed: 'We could not sign you up. Try again later.',
    // The news pages exist in Icelandic only, so these five are never shown in English.
    newsAll: 'Allt',
    newsEmpty: 'Ekkert efni í þessum flokki enn sem komið er.',
    newsMore: 'Sjá fleiri fréttir',
    newsBack: 'Til baka í Á döfinni',
    moreNews: 'Fleira á döfinni',
    notFoundTitle: 'Page not found',
    notFoundBody: 'The page you are looking for does not exist or has been moved.',
    notFoundCta: 'Go to the homepage',
    idNumber: 'ID:',
  },
} as const;

export type UiStrings = (typeof ui)[Locale];

export function useTranslations(locale: Locale): UiStrings {
  return ui[locale];
}

export const NEWS_CATEGORY_LABELS = {
  frett: 'Frétt',
  verkefni: 'Verkefni',
  vidburdur: 'Viðburður',
  utgefid: 'Útgefið efni',
} as const;

export type NewsCategory = keyof typeof NEWS_CATEGORY_LABELS;

/** The label on a news item's own chip (shorter than the filter's for "Útgefið efni"), and the chip colour. */
export const NEWS_CATEGORY_CHIPS: Record<NewsCategory, { label: string; tone: 'blue' | 'yellow' | 'green' }> = {
  frett: { label: 'Frétt', tone: 'blue' },
  verkefni: { label: 'Verkefni', tone: 'yellow' },
  vidburdur: { label: 'Viðburður', tone: 'blue' },
  utgefid: { label: 'Útgefið', tone: 'green' },
};

const dateFormat = {
  is: new Intl.DateTimeFormat('is-IS', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
  en: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
};

export function formatDate(date: Date, locale: Locale = 'is') {
  return dateFormat[locale].format(date);
}
