import type { Metadata } from 'next';
import { HomePage } from '@/components/HomePage';
import { languageAlternates } from '@/i18n/config';

/* Title, description and Open Graph come from the root layout. */
export const metadata: Metadata = {
  alternates: languageAlternates('home', 'ko'),
};

export default function Page() {
  return <HomePage locale="ko" />;
}
