import type { Metadata } from 'next';
import { PrivacyPolicy } from '@/components/PrivacyPolicy';
import { ROUTES, languageAlternates } from '@/i18n/config';

const title = 'Privacy Policy | RudaLabs';
const description =
  'Privacy policy of RudaLabs games: ad-free kids apps behind a parental gate, and general audience apps with non-personalized Google AdMob ads and in-app purchases. No accounts; game progress stays on your device.';

export const metadata: Metadata = {
  title,
  description,
  alternates: languageAlternates('privacy', 'en'),
  openGraph: {
    type: 'article',
    url: ROUTES.privacy.en,
    siteName: 'RudaLabs',
    locale: 'en_US',
    title,
    description,
  },
};

export default function Page() {
  return <PrivacyPolicy locale="en" />;
}
