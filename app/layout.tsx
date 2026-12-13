import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://chaeeunwang.github.io'),
  title: '왕채은 | Developer & PM Portfolio',
  description:
    '왕채은의 AI 서비스 개발과 제품 기획 사례 · A.Map, 뉴스 인용 왜곡 탐지, DeepShield',
  openGraph: {
    title: '왕채은 포트폴리오',
    description: 'AI BACKEND DEVELOPER · PM',
    type: 'website',
    images: [
      {
        url: 'https://chaeeunwang.github.io/og.png',
        width: 1730,
        height: 909,
        alt: '왕채은 포트폴리오 — AI BACKEND DEVELOPER · PM',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '왕채은 포트폴리오',
    description: 'AI BACKEND DEVELOPER · PM',
    images: ['https://chaeeunwang.github.io/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
