import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { siteConfig } from '@/lib/site-data';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://basinautomated.com';
const description =
  'Basin Automated builds Wyoming-tough websites, programmatic local SEO systems, and automation workflows for industrial, home service, restaurant, and hospitality businesses in the Powder River Basin.';
const brandImage = '/brand/basin-automated-logo-640.png';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Basin Automated | Websites, SEO, and Automation for the Powder River Basin',
    template: '%s | Basin Automated',
  },
  description,
  applicationName: siteConfig.name,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/brand/basin-automated-logo-256.png',
    shortcut: '/brand/basin-automated-logo-256.png',
    apple: '/brand/basin-automated-logo-256.png',
  },
  openGraph: {
    title: 'Basin Automated',
    description,
    type: 'website',
    url: siteUrl,
    siteName: siteConfig.name,
    images: [
      {
        url: brandImage,
        width: 640,
        height: 640,
        alt: 'Basin Automated logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Basin Automated',
    description,
    images: [brandImage],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#141b22',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${siteUrl}/#organization`,
    name: siteConfig.name,
    url: siteUrl,
    description,
    image: `${siteUrl}${brandImage}`,
    logo: `${siteUrl}/brand/basin-automated-logo-256.png`,
    areaServed: siteConfig.region,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: siteConfig.city,
      addressRegion: 'WY',
      addressCountry: 'US',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        name: siteConfig.contactName,
        email: siteConfig.email,
        telephone: siteConfig.phone,
        areaServed: `${siteConfig.region}, Wyoming`,
        availableLanguage: 'English',
      },
    ],
    knowsAbout: [
      'High-performance websites',
      'Programmatic local SEO',
      'Lead routing automation',
      'HubSpot implementation',
      'Internal apps and dashboards',
    ],
  };

  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
