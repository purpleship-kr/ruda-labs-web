import type { Metadata } from 'next';
import { PrivacyPolicy } from '@/components/PrivacyPolicy';
import { ROUTES, languageAlternates } from '@/i18n/config';

const title = '개인정보 처리방침 · Privacy Policy | RudaLabs';
const description =
  'RudaLabs 게임 개인정보 처리방침: 광고 없는 키즈 앱과 Google AdMob 광고·인앱결제가 있는 일반 이용자용 앱 안내. Privacy policy of RudaLabs games: ad-free kids apps, and general audience apps with Google AdMob ads and in-app purchases.';

export const metadata: Metadata = {
  title,
  description,
  alternates: languageAlternates('privacy', 'ko'),
  openGraph: {
    type: 'article',
    url: ROUTES.privacy.ko,
    siteName: 'RudaLabs',
    locale: 'ko_KR',
    title,
    description,
  },
};

export default function Page() {
  return <PrivacyPolicy locale="ko" />;
}
