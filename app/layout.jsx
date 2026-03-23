import '@/scss/theme.scss';
import { cn } from '@/utils/cn';
import { Inter, Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google';
import PropTypes from 'prop-types';

const inter = Inter({
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  style: ['normal'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});
const jakarta_sans = Plus_Jakarta_Sans({
  weight: ['200', '300', '400', '500', '600', '700', '800'],
  style: ['normal'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta_sans',
});
const playfair = Playfair_Display({
  weight: ['600'],
  style: ['normal'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

export const metadata = {
  metadataBase: new URL('https://www.charibaas.com'),
  title: {
    default: 'ChariBaas - Banking as a Service Platform',
    template: '%s | ChariBaas',
  },
  description:
    'ChariBaas provides a comprehensive Banking as a Service (BaaS) platform, enabling businesses to integrate financial services seamlessly.',
  keywords: ['Baas', 'Banking as a Service', 'Fintech', 'Financial Services', 'API Banking'],
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/images/favicons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/images/favicons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: { url: '/images/favicons/apple-icon-180x180.png', sizes: '180x180', type: 'image/png' },
    other: [
      { rel: 'android-chrome', url: '/images/favicons/android-icon-192x192.png', sizes: '192x192' },
      { rel: 'android-chrome', url: '/images/favicons/android-icon-512x512.png', sizes: '512x512' },
    ],
  },
  manifest: '/manifest.json',
  openGraph: {
    title: 'ChariBaas - Banking as a Service Platform',
    description:
      'ChariBaas provides a comprehensive Banking as a Service (Baas) platform, enabling businesses to integrate financial services seamlessly.',
    url: 'https://www.charibaas.com',
    siteName: 'ChariBaas',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ChariBaas - Banking as a Service Platform',
    description:
      'ChariBaas provides a comprehensive Banking as a Service (Baas) platform, enabling businesses to integrate financial services seamlessly.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning>
      <body
        className={cn(
          'relative overflow-x-hidden bg-white text-base antialiased dark:bg-dark-300',
          inter.variable,
          jakarta_sans.variable,
          playfair.variable
        )}
      >
        {/* <ThemeModeProvider>
          <ThemeSwitcher /> */}
        
        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'ChariBaaS',
              url: 'https://www.charibaas.com',
              logo: 'https://www.charibaas.com/images/logo.png',
              sameAs: [
                'https://www.linkedin.com/company/gochari',
              ],
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+212 6 32 64 64 64',
                contactType: 'customer service',
              },
            }),
          }}
        />

        {/* WebSite Schema for Sitelinks Search Box */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'ChariBaas',
              url: 'https://www.charibaas.com',
              description: 'Banking as a Service Platform',
              potentialAction: {
                '@type': 'SearchAction',
                target: {
                  '@type': 'EntryPoint',
                  urlTemplate: 'https://www.charibaas.com/blog?search={search_term_string}'
                },
                'query-input': 'required name=search_term_string'
              }
            }),
          }}
        />

        {/* Site Navigation Schema for Sitelinks */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'ItemList',
              itemListElement: [
                {
                  '@type': 'SiteNavigationElement',
                  position: 1,
                  name: 'Services',
                  description: 'Comprehensive Banking-as-a-Service solutions',
                  url: 'https://www.charibaas.com/services'
                },
                {
                  '@type': 'SiteNavigationElement',
                  position: 2,
                  name: 'About',
                  description: 'Learn about ChariBaaS and our mission',
                  url: 'https://www.charibaas.com/about'
                },
                {
                  '@type': 'SiteNavigationElement',
                  position: 3,
                  name: 'Contact',
                  description: 'Get in touch with our team',
                  url: 'https://www.charibaas.com/contact'
                },
                {
                  '@type': 'SiteNavigationElement',
                  position: 4,
                  name: 'Blog',
                  description: 'Latest news and insights',
                  url: 'https://www.charibaas.com/blog'
                },
                {
                  '@type': 'SiteNavigationElement',
                  position: 5,
                  name: 'FAQ',
                  description: 'Frequently asked questions',
                  url: 'https://www.charibaas.com/faq'
                },
                {
                  '@type': 'SiteNavigationElement',
                  position: 6,
                  name: 'Payment Accounts & Wallets',
                  description: 'Compliant payment accounts with Moroccan IBANs',
                  url: 'https://www.charibaas.com/services/Accounts'
                },
                {
                  '@type': 'SiteNavigationElement',
                  position: 7,
                  name: 'KYC/KYB Onboarding',
                  description: 'Secure customer and business verification',
                  url: 'https://www.charibaas.com/services/Onboarding-KYC-KYB'
                },
                {
                  '@type': 'SiteNavigationElement',
                  position: 8,
                  name: 'Payments API',
                  description: 'Fast, secure payment processing',
                  url: 'https://www.charibaas.com/services/Payments'
                },
                {
                  '@type': 'SiteNavigationElement',
                  position: 9,
                  name: 'Card Issuing',
                  description: 'Physical and virtual card management',
                  url: 'https://www.charibaas.com/services/Cards-issuing-and-management'
                },
                {
                  '@type': 'SiteNavigationElement',
                  position: 10,
                  name: 'Accounting and Settlement',
                  description: 'Multi-currency accounts and automated settlements',
                  url: 'https://www.charibaas.com/services/Accounting-and-settlement'
                },
                {
                  '@type': 'SiteNavigationElement',
                  position: 11,
                  name: 'Acquiring',
                  description: 'Accept payments online and in-person',
                  url: 'https://www.charibaas.com/services/Acquiring'
                }
              ]
            }),
          }}
        />
        {children}
        {/* </ThemeModeProvider> */}
      </body>
    </html>
  );
}

RootLayout.propTypes = {
  children: PropTypes.node,
};
