import './globals.css'
import { LanguageProvider } from './LanguageContext'

export const metadata = {
  title: 'GrowLit - Your Complete Grow Companion | Dein Grow-Begleiter',
  description: 'Die All-in-One App für Grower: AI Diagnose, 500+ Sorten, Preisvergleich & Grow-Tagebuch. Eine App statt zehn. Kostenlos. | The all-in-one app for growers: AI diagnosis, 500+ strains, price comparison & grow diary. Free forever.',
  keywords: 'grow app, cannabis, strain database, plant doctor, AI diagnosis, grow diary, price comparison',
  authors: [{ name: 'F. Katzmarek' }],
  openGraph: {
    title: 'GrowLit - Your Complete Grow Companion',
    description: 'Die All-in-One App für Grower. AI Diagnose, 500+ Sorten, Preisvergleich & Grow-Tagebuch.',
    type: 'website',
    locale: 'de_DE',
    alternateLocale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GrowLit - Your Complete Grow Companion',
    description: 'Die All-in-One App für Grower. Eine App statt zehn.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="de" className="scroll-smooth">
      <head>
        <link rel="icon" href="/images/logo.png" />
        <link rel="apple-touch-icon" href="/images/logo.png" />
      </head>
      <body className="antialiased">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  )
}
