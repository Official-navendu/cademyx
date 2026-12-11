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
import { BRAND } from '@/lib/constants';
import { getSiteUrl } from '@/lib/metadata';
import { buildOrganizationJsonLd, jsonLdString } from '@/lib/schema';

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

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    template: `%s | ${BRAND.name}`,
    default: `${BRAND.name}: ${BRAND.tagline}`,
  },
  description: BRAND.description,
  icons: {
    icon: [{ url: BRAND.assets.favicon, type: 'image/png' }],
    apple: [{ url: BRAND.assets.favicon, type: 'image/png' }],
    shortcut: BRAND.assets.favicon,
  },
  openGraph: {
    title: `${BRAND.name}: ${BRAND.tagline}`,
    description: BRAND.description,
    url: siteUrl,
    siteName: BRAND.name,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: `${siteUrl}/assets/og.png`,
        width: 1672,
        height: 941,
        alt: `${BRAND.name} — ${BRAND.tagline}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name}: ${BRAND.tagline}`,
    description: BRAND.description,
    images: [`${siteUrl}/assets/og.png`],
  },
  // Search engine ownership verification.
  // google: <meta name="google-site-verification">; GOOGLE_SITE_VERIFICATION can override it.
  // msvalidate.01: Bing Webmaster Tools; BING_SITE_VERIFICATION can override it.
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || 'kiaRvq1fRqokrGAuOcAT5b4HISPPWMt9JEgDOTz5g6s',
    other: {
      'msvalidate.01': process.env.BING_SITE_VERIFICATION || '6856ED598AB0AC6BDC37BF33A4B4F9F6',
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const orgJsonLd = buildOrganizationJsonLd();

  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} font-sans scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(orgJsonLd) }}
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
