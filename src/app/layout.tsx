import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { FloatingHelpWidget } from '@/components/common/FloatingHelpWidget';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { GeneralEnquiryPopup } from '@/components/common/GeneralEnquiryPopup';
import { CookieConsentBanner } from '@/components/cookies/CookieConsentBanner';
import { MotionProvider } from '@/components/providers/MotionProvider';
import { BRAND, CONTACT_INFO } from '@/lib/constants';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#101F70',
  width: 'device-width',
  initialScale: 1,
};

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://cademyx.com').replace(/\/+$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: `%s | ${BRAND.name}`,
    default: `${BRAND.name} — ${BRAND.tagline}`,
  },
  description: BRAND.description,
  icons: {
    icon: [{ url: '/assets/favicon.png', type: 'image/png' }],
    apple: [{ url: '/assets/favicon.png', type: 'image/png' }],
    shortcut: '/assets/favicon.png',
  },
  openGraph: {
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.description,
    url: siteUrl,
    siteName: BRAND.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: `${siteUrl}/assets/og.png`,
        width: 1200,
        height: 630,
        alt: `${BRAND.name} — ${BRAND.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.description,
    images: [`${siteUrl}/assets/og.png`],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: 'CademyX',
    legalName: 'CademyX.',
    url: siteUrl,
    logo: `${siteUrl}/assets/logo.png`,
    description: BRAND.description,
    address: {
      '@type': 'PostalAddress',
      streetAddress: CONTACT_INFO.office,
      addressLocality: CONTACT_INFO.city,
      addressRegion: CONTACT_INFO.state,
      postalCode: CONTACT_INFO.postalCode,
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'Admissions & Academic Advisory',
      email: CONTACT_INFO.primaryEmail,
      telephone: '+91-7294109444',
      availableLanguage: ['English', 'Hindi'],
    },
    sameAs: [
      CONTACT_INFO.social.facebook,
      CONTACT_INFO.social.instagram,
      CONTACT_INFO.social.linkedin,
      CONTACT_INFO.social.twitter,
    ],
  };

  return (
    <html lang="en" className={`${plusJakartaSans.variable} font-sans scroll-smooth`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-white text-[#26345C] antialiased selection:bg-[#182A9A]/15 selection:text-[#182A9A]">
        <MotionProvider>
          <ScrollToTop />
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <FloatingHelpWidget />
          <GeneralEnquiryPopup />
          <CookieConsentBanner />
        </MotionProvider>
      </body>
    </html>
  );
}
