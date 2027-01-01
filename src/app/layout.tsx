import type { Metadata } from 'next';
import { Noto_Sans_KR } from 'next/font/google';
import './globals.css';

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-noto-kr',
});

const title = 'RudaLabs | Cozy Worlds, Clever Systems';
const description =
  '루다랩스(RudaLabs) 공식 홈페이지 — 출시 게임, 개발 중인 프로젝트, 패치노트 및 스튜디오 공지사항.';

export const metadata: Metadata = {
  metadataBase: new URL('https://ruda-labs-web.vercel.app'),
  title,
  description,
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'RudaLabs',
    locale: 'ko_KR',
    title,
    description,
    images: [
      {
        url: '/images/hero-studio.jpg',
        width: 1344,
        height: 756,
        alt: '나무 책상 위 미니어처 마을, 헤드폰을 쓰고 누운 카피바라와 붓을 든 고슴도치',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={notoSansKr.variable}>
      <body className="min-h-screen bg-[#FAF6EE] text-[#1E1B18] antialiased selection:bg-[#E58E26]/30">
        {children}
      </body>
    </html>
  );
}
