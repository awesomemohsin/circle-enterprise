import { Analytics } from '@vercel/analytics/next'
import { Playfair_Display, Plus_Jakarta_Sans } from 'next/font/google'
import type { Metadata, Viewport } from 'next'
import { companies } from '@/lib/companies'
import './globals.css'

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
})

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ||
  'https://circleenterprise.com.bd'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Circle Enterprise',
    template: '%s | Circle Enterprise',
  },
  description:
    'Circle Enterprise is a Bangladesh-based business group uniting ten specialist companies across connectivity, consumer distribution, agribusiness, healthcare, engineering, interiors, and institutional supply.',
  keywords: [
    'Circle Enterprise',
    'Circle Enterprise Bangladesh',
    'Circle Network',
    'Windstream Communications Ltd',
    'Marix Network',
    'Circle Food & Beverage',
    'Parle Bangladesh',
    'Alom Agro',
    'Universe Interiors Ltd',
    'Infinity Engineering',
    'M/S. Farid Enterprise',
    'Authentic Pharma',
    'Dhaka business group',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Circle Enterprise',
    title: 'Circle Enterprise | Diversified Business Group · Bangladesh',
    description:
      'A Dhaka-headquartered business group uniting ten specialist companies across connectivity, trade, consumer distribution, agribusiness, healthcare, engineering, interiors, and institutional supply.',
    images: [
      {
        url: '/portrait-logo.png',
        width: 1200,
        height: 1200,
        alt: 'Circle Enterprise official crest',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Circle Enterprise',
    description:
      'A Dhaka-headquartered business group uniting ten specialist companies across Bangladesh.',
    images: ['/portrait-logo.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        type: 'image/x-icon',
      },
    ],
    shortcut: '/favicon.ico',
    apple: '/portrait-logo.png',
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f5f1e8',
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Circle Enterprise',
  url: siteUrl,
  logo: `${siteUrl}/portrait-logo.png`,
  description:
    'A Dhaka-headquartered diversified business group in Bangladesh operating across connectivity, trade, consumer distribution, agribusiness, engineering, interiors, and institutional supply.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Dhaka',
    addressCountry: 'BD',
  },
  subOrganization: companies.map((company) => ({
    '@type': 'Organization',
    name: company.name,
    description: company.overview,
    ...(company.website ? { url: company.website } : { url: `${siteUrl}/businesses/${company.id}` }),
  })),
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable} scroll-smooth bg-background`}
    >
      <body className="font-sans antialiased bg-background text-foreground selection:bg-primary selection:text-background">
        <a
          href="#overview"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-primary focus:px-4 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-background"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
