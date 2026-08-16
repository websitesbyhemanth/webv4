import type { Metadata } from 'next';
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--sg',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--inter',
  display: 'swap',
});

const jbMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--jbm',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://websitesbyhemanth.com'),
  title: {
    default: 'Websites by Hemanth — Building Websites That Build Businesses',
    template: '%s — Websites by Hemanth',
  },
  description:
    'Affordable, professionally designed websites for small businesses. Custom builds, fast turnaround, and ongoing support from Websites by Hemanth.',
  icons: {
    icon: '/icon.svg',
  },
  openGraph: {
    title: 'Websites by Hemanth',
    description:
      'Building websites that build businesses — affordable, professional, and made for growth.',
    images: ['/logo.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable} ${jbMono.variable}`}>
      <body className="min-h-screen bg-ink font-body text-steel-200 antialiased">
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
