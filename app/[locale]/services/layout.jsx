import { getMessages } from 'next-intl/server'
import PropTypes from 'prop-types'

export async function generateMetadata({ params }) {
  const { locale } = await params

  try {
    const messages = await getMessages({ locale })
    const title = messages?.navigation?.services || 'Services'

    return {
      title: `${title} - ChariBaas`,
      description:
        'Discover our comprehensive Banking-as-a-Service solutions. From payment accounts to card issuing, we provide the infrastructure you need to build financial products.',
      keywords:
        'Banking as a Service, Baas, Payment Solutions, Card Issuing, KYC, Payments API, Financial Infrastructure',
      openGraph: {
        title: `${title} - ChariBaas`,
        description:
          'Comprehensive Banking-as-a-Service solutions for modern financial products',
        type: 'website',
        locale: locale === 'fr' ? 'fr_FR' : 'en_US',
      },
      alternates: {
        canonical: `/${locale}/services`,
        languages: {
          en: '/en/services',
          fr: '/fr/services',
        },
      },
    }
  } catch (error) {
    console.warn(
      'Could not load translated metadata for services, using fallback'
    )
    return {
      title: 'Services - ChariBaas',
      description: 'Discover our comprehensive Banking-as-a-Service solutions.',
    }
  }
}

export default async function ServicesLayout({ children, params }) {
  const { locale } = await params

  return (
    <>
      {/* Services-specific structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'ChariBaaS',
            url: `https://charibaas.com/${locale}/services`,
            description:
              'Banking-as-a-Service platform providing comprehensive financial infrastructure solutions',
            serviceType: [
              'Payment Accounts & Wallets',
              'Onboarding KYC / KYB',
              'Payments',
              'Cards issuing and management',
              'Accounting and settlement',
              'Acquiring',
            ],
            areaServed: {
              '@type': 'Country',
              name: 'Morocco',
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Banking Services',
              itemListElement: [
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Payment Accounts & Wallets',
                    description:
                      'Compliant payment accounts & wallets with Moroccan IBANs',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Payments API',
                    description:
                      'Fast, secure APIs for payments, transfers, and refunds',
                  },
                },
                {
                  '@type': 'Offer',
                  itemOffered: {
                    '@type': 'Service',
                    name: 'Card Issuing',
                    description:
                      'Branded physical and virtual card issuance and management',
                  },
                },
              ],
            },
          }),
        }}
      />

      {/* Services breadcrumb structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: `https://charibaas.com/${locale}`,
              },
              {
                '@type': 'ListItem',
                position: 2,
                name: 'Services',
                item: `https://charibaas.com/${locale}/services`,
              },
            ],
          }),
        }}
      />

      {children}
    </>
  )
}

ServicesLayout.propTypes = {
  children: PropTypes.node.isRequired,
  params: PropTypes.object.isRequired,
}
