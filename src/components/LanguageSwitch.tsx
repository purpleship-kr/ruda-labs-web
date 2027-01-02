import Link from 'next/link';
import {
  LOCALES,
  LOCALE_LABELS,
  ROUTES,
  type Locale,
  type LocalizedPage,
} from '@/i18n/config';
import { MESSAGES } from '@/i18n/messages';

/** The KR / EN pair in the top bar: the same page in the other language. */
export function LanguageSwitch({ page, locale }: { page: LocalizedPage; locale: Locale }) {
  return (
    <div className="lang-switch" role="group" aria-label={MESSAGES[locale].languageSwitch}>
      {LOCALES.map((id) => (
        <Link
          key={id}
          href={ROUTES[page][id]}
          lang={id}
          hrefLang={id}
          title={LOCALE_LABELS[id].name}
          aria-label={LOCALE_LABELS[id].name}
          aria-current={id === locale ? 'true' : undefined}
        >
          {LOCALE_LABELS[id].short}
        </Link>
      ))}
    </div>
  );
}
