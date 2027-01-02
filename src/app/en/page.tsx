import type { Metadata } from 'next';
import { HomePage } from '@/components/HomePage';
import { ROUTES, languageAlternates } from '@/i18n/config';
import { MESSAGES } from '@/i18n/messages';

const title = 'RudaLabs | Cozy Worlds, Clever Systems';
const description =
  'The official RudaLabs website: released games, projects in development, patch notes and studio news from an indie game studio.';

export const metadata: Metadata = {
  title,
  description,
  alternates: languageAlternates('home', 'en'),
  openGraph: {
    type: 'website',
    url: ROUTES.home.en,
    siteName: 'RudaLabs',
    locale: 'en_US',
    alternateLocale: 'ko_KR',
    title,
    description,
    images: [
      {
        url: '/images/hero-studio.jpg',
        width: 1344,
        height: 756,
        alt: MESSAGES.en.hero.imageAlt,
      },
    ],
  },
};

export default function Page() {
  return <HomePage locale="en" />;
}
