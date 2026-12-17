import './globals.css';
import Providers from '@/components/Providers';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidjet';
import { GoogleAnalytics } from '@next/third-parties/google'


export const metadata = {
  metadataBase: new URL('https://www.magnovaelectronics.com'),
  title: {
    default: 'Magnova Electronics | Magnetic Components for Power Electronics',
    template: '%s | Magnova Electronics',
  },
  description:
    'Magnova Electronics designs, manufactures, and supplies high-performance toroidal transformers, inductors, high-frequency ferrite transformers, SMPS transformers, current transformers, and custom magnetic components in Coimbatore, India.',
  keywords: [
    'Magnova Electronics',
    'Magnova Magnetic Components',
    'Toroidal Transformers India',
    'Inductors Manufacturer Coimbatore',
    'High Frequency Transformers',
    'SMPS Transformers',
    'Current Transformers',
    'Custom Magnetic Components',
    'UL CE RoHS REACH Magnetics',
  ],
  authors: [{ name: 'Magnova Electronics' }],
  creator: 'Magnova Electronics',
  publisher: 'Magnova Electronics',
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.magnovaelectronics.com',
    siteName: 'Magnova Electronics',
    title: 'Magnova Electronics | Magnetic Components for Power Electronics',
    description:
      'Design, manufacture, and supply of toroidal transformers, inductors, high-frequency transformers, and custom magnetic solutions built to UL, CE, RoHS & REACH standards.',
    images: [
      {
        url: '/images/hero-products.jpg',
        width: 1200,
        height: 630,
        alt: 'Magnova Electronics Magnetic Components',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Magnova Electronics | Magnetic Components for Power Electronics',
    description:
      'High-performance toroidal transformers, inductors, high-frequency transformers, and custom magnetics engineered in India.',
    images: ['/images/hero-products.jpg'],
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
};

const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Magnova Electronics',
  legalName: 'Magnova Magnetic Components Pvt. Ltd.',
  url: 'https://www.magnovaelectronics.com',
  logo: 'https://www.magnovaelectronics.com/images/icon.png',
  email: 'Prabhu@magnovaelectronics.com',
  telephone: '+91-9894662748',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Coimbatore',
    addressRegion: 'Tamil Nadu',
    postalCode: '641108',
    addressCountry: 'IN',
  },
  sameAs: ['https://www.magnovaelectronics.com'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORGANIZATION_SCHEMA) }}
        />
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
        <ChatWidget />
      </body>
      <GoogleAnalytics gaId="G-RYBDM1HEYD" />
    </html>
  );
}