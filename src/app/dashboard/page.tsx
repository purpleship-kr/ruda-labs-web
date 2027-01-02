import type { Metadata } from 'next';
import Link from 'next/link';
import { Gasoek_One } from 'next/font/google';
import { STUDIO_INFO } from '@/data/studioData';
import { ReleaseBoard } from './ReleaseBoard';

const gasoek = Gasoek_One({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-gasoek',
});

export const metadata: Metadata = {
  title: 'Release & Patch Dashboard | RudaLabs',
  description: 'RudaLabs 프로젝트의 배포 상태, 릴리스 체크리스트, 최근 패치노트.',
  alternates: { canonical: '/dashboard' },
  /* An internal tool on a public site: keep it out of search results. */
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return (
    <div className={`site dash ${gasoek.variable}`}>
      <header className="bar">
        <Link href="/" className="wordmark">
          {STUDIO_INFO.name}
        </Link>
        <nav aria-label="주요 메뉴">
          <a href="#projects">프로젝트</a>
          <a href="#infra">인프라</a>
          <a href="#patches">패치노트</a>
          <Link href="/privacy">개인정보 처리방침</Link>
        </nav>
      </header>

      <ReleaseBoard />

      <footer className="foot dash-foot">
        <div className="foot-end">
          <span>© 2027 {STUDIO_INFO.name}</span>
          <Link href="/">홈으로</Link>
        </div>
      </footer>
    </div>
  );
}
