import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { Navbar } from '@/components/layout/Navbar';
import { FooterPlaceholder } from '@/components/layout/FooterPlaceholder';
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider';
import { SITE } from '@/constants/site';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600'],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.fullName} — ${SITE.tagline}`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    'luxury furniture Nigeria',
    'custom furniture Ilesa',
    'interior decoration Osun State',
    'bespoke furniture manufacturer Nigeria',
    'G-WASCO furniture',
    'furniture factory Ilesa',
    'premium showroom Nigeria',
    'office furniture Nigeria',
    'hotel furniture Nigeria',
  ],
  authors: [{ name: SITE.fullName }],
  creator: SITE.fullName,
  publisher: SITE.fullName,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: SITE.url,
    siteName: SITE.fullName,
    title: `${SITE.fullName} — ${SITE.tagline}`,
    description: SITE.description,
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: `${SITE.fullName} — ${SITE.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.fullName} — ${SITE.tagline}`,
    description: SITE.description,
    images: ['/og-image.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'Furniture & Interior Design',
};

export const viewport = {
  themeColor: '#0E0E0E',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-[#0E0E0E] text-foreground antialiased">
        <SmoothScrollProvider>
          <Navbar />
          <main className="relative">{children}</main>
          <FooterPlaceholder />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
