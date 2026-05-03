import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
  preload: true,
});

const siteUrl = 'https://jaluziperde.com';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Jaluzi Perde – Aluminyum Ahşap PVC Modeller',
    template: '%s | Jaluzi Perde',
  },
  description:
    'Jaluzi perde modellerinde Türkiye\'nin lideri. Aluminyum, ahşap, PVC, polywood, dikey ve motorlu jaluzi perde seçenekleriyle Türkiye geneli montajlı, Avrupa\'ya adrese teslim.',
  keywords: [
    'jaluzi perde', 'aluminyum jaluzi perde', 'ahşap jaluzi perde', 'plastik jaluzi perde',
    'PVC jaluzi perde', 'polywood jaluzi perde', 'dikey jaluzi perde', 'metal jaluzi perde',
    'motorlu jaluzi perde', 'perfore jaluzi perde', 'mikro jaluzi perde', 'baskılı jaluzi perde',
    'jaluzi perde üreticisi', 'jaluzi perde fiyatları', 'sineklik', 'plise perde', 'zip perde',
    'Gebze perde', 'Kocaeli perde', 'avrupa jaluzi perde',
  ],
  authors: [{ name: 'Jaluzi Perde', url: siteUrl }],
  creator: 'Jaluzi Perde',
  publisher: 'Jaluzi Perde',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-video-preview': -1, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  alternates: { canonical: siteUrl },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: siteUrl,
    siteName: 'Jaluzi Perde',
    title: 'Jaluzi Perde – Aluminyum Ahşap PVC Modeller',
    description:
      'Aluminyum, ahşap, PVC, polywood, dikey ve motorlu jaluzi perde modellerinde Türkiye\'nin lideri. Avrupa\'ya 4–10 günde adrese teslim.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Jaluzi Perde' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@FenetreSystems',
    creator: '@FenetreSystems',
    title: 'Jaluzi Perde – Aluminyum Ahşap PVC Modeller',
    description: 'Aluminyum, ahşap, PVC, polywood jaluzi perde modellerinde Türkiye\'nin lideri.',
    images: ['/og-image.jpg'],
  },
  verification: { google: '' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#83bd81',
};

const jsonLdLocalBusiness = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': siteUrl,
  name: 'Fenetre Systems',
  alternateName: 'Jaluzi Perde',
  url: siteUrl,
  telephone: '+905403363873',
  email: 'info@fenetresystems.com',
  description: 'Türkiye\'nin lider jaluzi perde üreticisi. Aluminyum, ahşap, PVC, polywood, dikey, motorlu jaluzi perde ve sineklik sistemleri.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Cumhuriyet Mah. 2233 Sok. No:4/A',
    addressLocality: 'Gebze',
    addressRegion: 'Kocaeli',
    postalCode: '41400',
    addressCountry: 'TR',
  },
  geo: { '@type': 'GeoCoordinates', latitude: '40.8027', longitude: '29.4299' },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '08:00', closes: '18:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Saturday'], opens: '09:00', closes: '16:00' },
  ],
  sameAs: [
    'https://www.facebook.com/FenetreSystems/',
    'https://www.instagram.com/fenetresystems/',
    'https://x.com/FenetreSystems',
    'https://www.linkedin.com/company/fenetresystems/',
    'https://tr.pinterest.com/fenetresystems/',
    'https://www.youtube.com/@FenetreSystems',
    'https://www.fenetresystems.com',
  ],
  hasMap: 'https://maps.google.com/?q=Gebze+Kocaeli',
  areaServed: [
    { '@type': 'Country', name: 'Türkiye' },
    { '@type': 'Country', name: 'Almanya' },
    { '@type': 'Country', name: 'Hollanda' },
    { '@type': 'Country', name: 'Belçika' },
    { '@type': 'Country', name: 'Fransa' },
    { '@type': 'Country', name: 'Avusturya' },
    { '@type': 'Country', name: 'İsviçre' },
  ],
};

const jsonLdWebSite = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  url: siteUrl,
  name: 'Jaluzi Perde – Fenetre Systems',
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: `${siteUrl}/?s={search_term_string}` },
    'query-input': 'required name=search_term_string',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdLocalBusiness) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebSite) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
