import { DM_Sans, Manrope, DM_Mono, Playfair_Display } from 'next/font/google';
import '@/styles/tokens.css';
import '@/styles/foundation.css';
import '@/styles/preloader.css';
import '@/styles/style.css';
import '@/styles/sections.css';
import '@/styles/subpages.css';

import ThemeScript from '@/components/layout/ThemeScript';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageWash from '@/components/layout/PageWash';
import DarkRaysCanvas from '@/components/animations/DarkRaysCanvas';
import AtelierPreloader from '@/components/animations/AtelierPreloader';
import AuraCursor from '@/components/animations/AuraCursor';
import ScrollReveal from '@/components/animations/ScrollReveal';
import SubpageMotion from '@/components/animations/SubpageMotion';
import CardTiltMotion from '@/components/animations/CardTiltMotion';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-manrope',
  display: 'swap',
});

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-dm-mono',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['600'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Kavi Priya Mohan — Full Stack Developer & UI/UX Designer',
    template: '%s | Midnight Atelier',
  },
  description:
    'Midnight Atelier — The personal portfolio of Kavi Priya Mohan, MCA Graduate, Full Stack Developer and UI/UX Designer. Combining creative design with solid engineering.',
  keywords: [
    'Kavi Priya Mohan',
    'Midnight Atelier',
    'Full Stack Developer',
    'UI/UX Designer',
    'MCA Graduate',
    'React Developer',
    'Next.js Developer',
    'Node.js Developer',
    'Puducherry Developer',
  ],
  authors: [{ name: 'Kavi Priya Mohan', url: siteUrl }],
  creator: 'Kavi Priya Mohan',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
    ],
    shortcut: '/favicon.ico',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Kavi Priya Mohan — Full Stack Developer & UI/UX Designer',
    description:
      'Midnight Atelier — Personal portfolio of Kavi Priya Mohan. Building responsive, thoughtful digital experiences with creativity and code.',
    url: siteUrl,
    siteName: 'Midnight Atelier',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/assets/images/hero_character_3d.webp',
        width: 780,
        height: 780,
        alt: 'Midnight Atelier — Kavi Priya Mohan',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kavi Priya Mohan — Full Stack Developer & UI/UX Designer',
    description:
      'Midnight Atelier — Personal portfolio of Kavi Priya Mohan. Building responsive, thoughtful digital experiences with creativity and code.',
    images: ['/assets/images/hero_character_3d.webp'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${manrope.variable} ${dmMono.variable} ${playfair.variable}`}
    >
      <head>
        <ThemeScript />
      </head>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var d=document.documentElement.classList.contains('dark');if(d){document.body.classList.add('dark');document.body.setAttribute('data-theme','dark');}else{document.body.classList.remove('dark');document.body.setAttribute('data-theme','light');}}catch(e){}})();`,
          }}
        />
        <a href="#top" className="skip-link">
          Skip to content
        </a>
        <AtelierPreloader />
        <PageWash />
        <DarkRaysCanvas />
        <AuraCursor />
        <ScrollReveal />
        <SubpageMotion />
        <CardTiltMotion />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
