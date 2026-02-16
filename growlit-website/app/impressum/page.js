'use client'

import { useLanguage } from '../LanguageContext'
import Link from 'next/link'

export default function Impressum() {
  const { lang, toggleLang } = useLanguage()

  return (
    <main className="min-h-screen bg-dark">
      <nav className="fixed top-0 left-0 right-0 z-50 glass-dark">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img src="/images/logo.png" alt="GrowLit" className="h-8 w-auto" />
            <span className="font-display text-lg font-bold">
              <span className="text-grow">Grow</span>
              <span className="text-lit">Lit</span>
            </span>
          </Link>
          <button onClick={toggleLang} className="px-3 py-2 rounded-full glass text-sm">
            {lang === 'de' ? 'EN' : 'DE'}
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 pt-28 pb-20">
        <h1 className="font-display text-4xl font-bold mb-2">
          {lang === 'de' ? 'Impressum' : 'Legal Notice'}
        </h1>
        <p className="text-dark-600 mb-12">
          {lang === 'de' ? 'Angaben gemäß § 5 TMG' : 'Information according to § 5 TMG'}
        </p>

        <div className="space-y-10">
          <section>
            <h2 className="font-display text-xl font-semibold mb-4 text-grow">
              {lang === 'de' ? 'Anbieter' : 'Provider'}
            </h2>
            <p className="text-dark-700">F. Katzmarek<br/>Deutschland / Germany</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold mb-4 text-grow">
              {lang === 'de' ? 'Kontakt' : 'Contact'}
            </h2>
            <p className="text-dark-700">E-Mail: <a href="mailto:Growlit@outlook.com" className="text-grow hover:text-grow-light">Growlit@outlook.com</a></p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold mb-4 text-grow">
              {lang === 'de' ? 'Verantwortlich für den Inhalt' : 'Responsible for Content'}
            </h2>
            <p className="text-dark-700">{lang === 'de' ? 'Gemäß § 55 Abs. 2 RStV:' : 'According to § 55 Abs. 2 RStV:'}<br/>F. Katzmarek</p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold mb-4 text-grow">
              {lang === 'de' ? 'Haftung für Inhalte' : 'Liability for Content'}
            </h2>
            <p className="text-dark-700">
              {lang === 'de' 
                ? 'Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.'
                : 'As a service provider, we are responsible for our own content on these pages according to § 7 Abs.1 TMG. According to §§ 8 to 10 TMG, however, we are not obligated to monitor transmitted or stored third-party information.'}
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold mb-4 text-grow">
              {lang === 'de' ? 'Streitschlichtung' : 'Dispute Resolution'}
            </h2>
            <p className="text-dark-700">
              {lang === 'de' 
                ? 'Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:'
                : 'The European Commission provides a platform for online dispute resolution (OS):'}
              <br/>
              <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener" className="text-grow hover:text-grow-light">
                https://ec.europa.eu/consumers/odr
              </a>
            </p>
          </section>
        </div>

        <div className="mt-16 pt-8 border-t border-dark-100">
          <Link href="/" className="text-grow hover:text-grow-light transition-colors">
            ← {lang === 'de' ? 'Zurück zur Startseite' : 'Back to Homepage'}
          </Link>
        </div>
      </div>
    </main>
  )
}
