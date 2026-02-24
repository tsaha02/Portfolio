import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'Tanmoy Saha | Full-Stack Developer',
  description:
    'Full-Stack Developer specializing in React, TypeScript, Next.js, Python/Django, and AI/LLM integrations. Building scalable web applications and enterprise SaaS platforms.',
  keywords: [
    'Full-Stack Developer',
    'React Developer',
    'TypeScript',
    'Next.js',
    'Python',
    'Django',
    'AI',
    'LangChain',
    'Portfolio',
    'Tanmoy Saha',
  ],
  authors: [{ name: 'Tanmoy Saha' }],
  openGraph: {
    title: 'Tanmoy Saha | Full-Stack Developer',
    description:
      'Full-Stack Developer building scalable web applications with React, TypeScript, and AI integrations.',
    type: 'website',
    locale: 'en_US',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body style={{ fontFamily: 'var(--font-inter), sans-serif' }}>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
