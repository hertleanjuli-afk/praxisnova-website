import './globals.css'
import { Manrope } from 'next/font/google'
import Popup from '@/components/Popup'
import CookieConsentBanner from '@/components/CookieConsentBanner'
import WebsiteTracker from '@/components/WebsiteTracker'
import ClientProviders from '@/components/ClientProviders'
import type { Metadata } from 'next'

const manrope = Manrope({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  title: 'PraxisNova AI, KI-Workshops und Done-for-you Automatisierung',
  description: 'Inhouse-KI-Workshops und Done-for-you Projekte für Hausverwaltungen, Kanzleien, Digitale Agenturen und PropTech-Teams. Festpreise, Lieferzeit 2 bis 4 Wochen.',
  metadataBase: new URL('https://www.praxisnovaai.com'),
  alternates: {
    canonical: '/',
    languages: {
      de: 'https://www.praxisnovaai.com',
    },
  },
  openGraph: {
    title: 'PraxisNova AI, KI-Workshops und Done-for-you Automatisierung',
    description: 'Inhouse-KI-Workshops und Done-for-you Projekte für Hausverwaltungen, Kanzleien, Digitale Agenturen und PropTech-Teams.',
    url: 'https://www.praxisnovaai.com',
    siteName: 'PraxisNova AI',
    locale: 'de_DE',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PraxisNova AI, KI-Workshops und Done-for-you Automatisierung',
    description: 'Inhouse-Workshops und Done-for-you Projekte. Festpreise, produktiv in 4 Wochen.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={manrope.className}>
      <head>
        <link rel="alternate" hrefLang="de" href="https://www.praxisnovaai.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Organization',
                  '@id': 'https://www.praxisnovaai.com/#organization',
                  name: 'PraxisNova AI',
                  url: 'https://www.praxisnovaai.com',
                  description: 'KI-Workshops und Done-for-you Automatisierung für Hausverwaltungen, Kanzleien, Agenturen und PropTech-Teams.',
                  email: 'info@praxisnovaai.com',
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: 'Otto-Hahn-Str. 15',
                    postalCode: '72622',
                    addressLocality: 'Nürtingen',
                    addressCountry: 'DE',
                  },
                  sameAs: [
                    'https://www.linkedin.com/company/112236759/',
                  ],
                  founder: [
                    { '@type': 'Person', name: 'Anjuli Hertle' },
                    { '@type': 'Person', name: 'Samantha Meyer' },
                  ],
                  contactPoint: {
                    '@type': 'ContactPoint',
                    contactType: 'Sales',
                    email: 'info@praxisnovaai.com',
                    availableLanguage: 'German',
                  },
                  areaServed: {
                    '@type': 'Country',
                    name: 'DE',
                  },
                  knowsLanguage: 'de',
                },
                {
                  '@type': 'WebSite',
                  '@id': 'https://www.praxisnovaai.com/#website',
                  url: 'https://www.praxisnovaai.com',
                  name: 'PraxisNova AI',
                  publisher: { '@id': 'https://www.praxisnovaai.com/#organization' },
                  inLanguage: 'de-DE',
                },
                {
                  '@type': 'Service',
                  name: 'KI-Potenzialrechner',
                  description: 'Kostenlos Ihr KI-Potenzial berechnen. Sehen Sie, wo KI in Ihrem Betrieb Zeit spart.',
                  provider: { '@id': 'https://www.praxisnovaai.com/#organization' },
                  areaServed: 'DE',
                  serviceType: 'KI-Beratung',
                  url: 'https://www.praxisnovaai.com/potenzialrechner',
                  offers: {
                    '@type': 'Offer',
                    priceCurrency: 'EUR',
                    price: '0',
                    priceValidUntil: '2026-12-31',
                  },
                },
                {
                  '@type': 'Service',
                  name: 'KI-QuickCheck',
                  description: '2-stündiger KI-Quickcheck mit Report und Umsetzungsplan für Ihren Betrieb.',
                  provider: { '@id': 'https://www.praxisnovaai.com/#organization' },
                  areaServed: 'DE',
                  serviceType: 'KI-Beratung',
                  offers: {
                    '@type': 'Offer',
                    priceCurrency: 'EUR',
                    price: '490',
                    priceValidUntil: '2026-12-31',
                  },
                },
                {
                  '@type': 'Service',
                  name: 'KI-Autopilot',
                  description: 'Individuelle KI-Prozessautomatisierung für Ihren Betrieb. Bis zu 3 neue Automatisierungen pro Monat.',
                  provider: { '@id': 'https://www.praxisnovaai.com/#organization' },
                  areaServed: 'DE',
                  serviceType: 'KI-Automatisierung',
                  offers: {
                    '@type': 'Offer',
                    priceCurrency: 'EUR',
                    price: '1500',
                    priceValidUntil: '2026-12-31',
                  },
                },
                {
                  '@type': 'Service',
                  name: 'KI-Workshop Pro',
                  description: '4-stündiger Workshop für bis zu 12 Personen. Ihr Team lernt, KI eigenständig im Alltag einzusetzen.',
                  provider: { '@id': 'https://www.praxisnovaai.com/#organization' },
                  areaServed: 'DE',
                  serviceType: 'KI-Training',
                  offers: {
                    '@type': 'Offer',
                    priceCurrency: 'EUR',
                    price: '4900',
                    priceValidUntil: '2026-12-31',
                  },
                },
              ],
            }),
          }}
        />
      </head>
      <body><ClientProviders>{children}<Popup /><CookieConsentBanner /><WebsiteTracker /></ClientProviders></body>
    </html>
  )
}
