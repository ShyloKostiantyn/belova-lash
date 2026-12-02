import GoogleAdsTag from './GoogleAdsTag'
import type { Metadata, Viewport } from 'next'
import { Bodoni_Moda, Hanken_Grotesk } from 'next/font/google'
import './globals.css'

const display = Bodoni_Moda({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-display', display: 'swap' })
const text = Hanken_Grotesk({ subsets: ['latin'], variable: '--font-text', display: 'swap' })

export const viewport: Viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#fbf9f7' }

export const metadata: Metadata = {
  metadataBase: new URL('https://www.belovalash.ca'),
  title: 'Lash Extensions & Lash Lift in Port Credit, Mississauga | Belova Lash Studio',
  description:
    'Top-rated lash studio in Port Credit, Mississauga: 5.0 on Google. Classic $120, Hybrid $150, Volume $180, lash lift + tint $100, brows from $70. Book online.',
  authors: [{ name: 'Belova Lash Studio' }],
  openGraph: {
    type: 'website',
    siteName: 'Belova Lash Studio',
    title: 'Lash Extensions & Lash Lift in Port Credit, Mississauga',
    description: 'Top-rated lash studio in Port Credit: 5.0 on Google. Book online.',
    images: ['/img/look-lift.webp'],
    locale: 'en_CA',
  },
  robots: { index: true, follow: true },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: 'Belova Lash Studio',
  alternateName: 'BELOVA Lash Brand',
  description:
    'Eyelash extensions, lash lift and brow studio in Port Credit, Mississauga, owned by Maryna Belova.',
  telephone: '+1-289-795-4370',
  email: 'majgik4@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '92 Lakeshore Rd E, Unit 5A',
    addressLocality: 'Mississauga',
    addressRegion: 'ON',
    postalCode: 'L5G 4S2',
    addressCountry: 'CA',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 43.5533341, longitude: -79.5842194 },
  hasMap: 'https://maps.google.com/?cid=11723274318444420885',
  areaServed: ['Port Credit', 'Mississauga', 'Oakville', 'Etobicoke'],
  priceRange: '$70-$180',
  sameAs: [
    'https://www.instagram.com/belova.lash.brow',
    'https://www.instagram.com/belova.brand_official',
    'https://belovalashstore.ca',
    'https://belova-lash-studio.square.site/',
  ],
  founder: {
    '@type': 'Person',
    name: 'Maryna Belova',
    jobTitle: 'Lash Artist, Educator & Founder',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}<GoogleAdsTag /></body>
    </html>
  )
}
