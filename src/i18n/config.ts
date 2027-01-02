import type { Metadata } from 'next';

export const LOCALES = ['ko', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

/** Korean lives at the root; every other locale gets a path prefix. */
export const DEFAULT_LOCALE: Locale = 'ko';

/** What the header switcher prints for each locale. */
export const LOCALE_LABELS: Record<Locale, { short: string; name: string }> = {
  ko: { short: 'KR', name: '한국어' },
  en: { short: 'EN', name: 'English' },
};

/** Pages that exist in every locale. /dashboard is internal and Korean-only. */
export type LocalizedPage = 'home' | 'privacy';

export const ROUTES: Record<LocalizedPage, Record<Locale, string>> = {
  home: { ko: '/', en: '/en' },
  privacy: { ko: '/privacy', en: '/en/privacy' },
};

/** canonical + hreflang links for one page in one locale. */
export function languageAlternates(
  page: LocalizedPage,
  locale: Locale,
): NonNullable<Metadata['alternates']> {
  return {
    canonical: ROUTES[page][locale],
    languages: { ...ROUTES[page], 'x-default': ROUTES[page][DEFAULT_LOCALE] },
  };
}
