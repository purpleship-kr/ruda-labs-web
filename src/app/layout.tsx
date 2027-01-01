import type { Metadata } from 'next';
import { Noto_Sans_KR, Space_Grotesk } from 'next/font/google';
import './globals.css';

const notoSansKr = Noto_Sans_KR({
  subsets: ['latin'],
  weight: ['400', '500', '700', '900'],
  variable: '--font-noto-kr',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-space',
});

export const metadata: Metadata = {
  title: 'RudaLabs | Cozy Worlds, Clever Systems',
  description:
    '루다랩스(RudaLabs) 공식 홈페이지 — 출시 게임, 개발 중인 프로젝트, 패치노트 및 스튜디오 공지사항.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${notoSansKr.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen bg-[#FAF6EE] text-[#1E1B18] antialiased selection:bg-[#E58E26]/30">
        {children}
      </body>
    </html>
  );
}
