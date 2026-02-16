'use client'

import { useLanguage } from '../LanguageContext'
import Link from 'next/link'

const content = {
  de: {
    title: 'Datenschutzerklärung',
    lastUpdated: 'Zuletzt aktualisiert: Februar 2026',
    sections: [
      {
        title: '1. Verantwortlicher',
        content: `Verantwortlich für die Datenverarbeitung auf dieser Website und in der GrowLit App ist:

F. Katzmarek
E-Mail: Growlit@outlook.com

Bei Fragen zum Datenschutz können Sie sich jederzeit an uns wenden.`
      },
      {
        title: '2. Welche Daten wir erheben',
        content: `Wir erheben und verarbeiten folgende Daten:

**Kontodaten:**
- E-Mail-Adresse (für Registrierung und Login)
- Benutzername (optional)

**Nutzungsdaten:**
- Grow-Tagebuch-Einträge (Fotos, Notizen, Messwerte)
- Hochgeladene Pflanzenbilder für AI-Diagnose
- Favorisierte Sorten und Produkte

**Technische Daten:**
- Gerätetyp und Betriebssystem
- App-Version
- Anonymisierte Nutzungsstatistiken`
      },
      {
        title: '3. Zweck der Datenverarbeitung',
        content: `Wir verarbeiten Ihre Daten für folgende Zwecke:

- Bereitstellung der App-Funktionen
- AI-gestützte Pflanzendiagnose
- Synchronisierung Ihrer Grow-Tagebücher
- Personalisierte Produktempfehlungen
- Verbesserung unserer Services`
      },
      {
        title: '4. Datenspeicherung',
        content: `Ihre Daten werden auf sicheren Servern bei Supabase (gehostet in der EU) gespeichert. Die Übertragung erfolgt verschlüsselt via HTTPS/TLS.

Fotos für die AI-Diagnose werden temporär verarbeitet und nicht dauerhaft gespeichert, es sei denn, Sie speichern sie explizit in Ihrem Diagnose-Verlauf.`
      },
      {
        title: '5. Datenweitergabe',
        content: `Wir verkaufen Ihre Daten nicht an Dritte. Eine Weitergabe erfolgt nur:

- An Dienstleister, die für den Betrieb der App erforderlich sind (Hosting, AI-Services)
- Wenn wir gesetzlich dazu verpflichtet sind
- Mit Ihrer ausdrücklichen Einwilligung`
      },
      {
        title: '6. Ihre Rechte',
        content: `Nach DSGVO haben Sie folgende Rechte:

- **Auskunftsrecht:** Sie können Auskunft über Ihre gespeicherten Daten verlangen
- **Berichtigungsrecht:** Sie können die Berichtigung falscher Daten verlangen
- **Löschungsrecht:** Sie können die Löschung Ihrer Daten verlangen
- **Datenübertragbarkeit:** Sie können Ihre Daten in maschinenlesbarem Format erhalten
- **Widerspruchsrecht:** Sie können der Datenverarbeitung widersprechen

Zur Ausübung Ihrer Rechte kontaktieren Sie uns unter: Growlit@outlook.com`
      },
      {
        title: '7. Cookies und Analytics',
        content: `Wir verwenden keine Tracking-Cookies. Für anonymisierte Nutzungsstatistiken setzen wir datenschutzfreundliche Analyse-Tools ein, die keine personenbezogenen Daten erfassen.`
      },
      {
        title: '8. Änderungen',
        content: `Wir behalten uns vor, diese Datenschutzerklärung bei Bedarf anzupassen. Die aktuelle Version ist stets in der App und auf unserer Website verfügbar.`
      }
    ]
  },
  en: {
    title: 'Privacy Policy',
    lastUpdated: 'Last updated: February 2026',
    sections: [
      {
        title: '1. Data Controller',
        content: `Responsible for data processing on this website and in the GrowLit app is:

F. Katzmarek
Email: Growlit@outlook.com

If you have any questions about data protection, please contact us.`
      },
      {
        title: '2. Data We Collect',
        content: `We collect and process the following data:

**Account Data:**
- Email address (for registration and login)
- Username (optional)

**Usage Data:**
- Grow diary entries (photos, notes, measurements)
- Plant images uploaded for AI diagnosis
- Favorited strains and products

**Technical Data:**
- Device type and operating system
- App version
- Anonymized usage statistics`
      },
      {
        title: '3. Purpose of Data Processing',
        content: `We process your data for the following purposes:

- Providing app functionality
- AI-powered plant diagnosis
- Synchronizing your grow diaries
- Personalized product recommendations
- Improving our services`
      },
      {
        title: '4. Data Storage',
        content: `Your data is stored on secure servers at Supabase (hosted in the EU). Transmission is encrypted via HTTPS/TLS.

Photos for AI diagnosis are processed temporarily and not stored permanently unless you explicitly save them in your diagnosis history.`
      },
      {
        title: '5. Data Sharing',
        content: `We do not sell your data to third parties. Sharing only occurs:

- With service providers necessary for app operation (hosting, AI services)
- When legally required
- With your explicit consent`
      },
      {
        title: '6. Your Rights',
        content: `Under GDPR, you have the following rights:

- **Right of Access:** You can request information about your stored data
- **Right to Rectification:** You can request correction of incorrect data
- **Right to Erasure:** You can request deletion of your data
- **Data Portability:** You can receive your data in machine-readable format
- **Right to Object:** You can object to data processing

To exercise your rights, contact us at: Growlit@outlook.com`
      },
      {
        title: '7. Cookies and Analytics',
        content: `We do not use tracking cookies. For anonymized usage statistics, we use privacy-friendly analytics tools that do not collect personal data.`
      },
      {
        title: '8. Changes',
        content: `We reserve the right to update this privacy policy as needed. The current version is always available in the app and on our website.`
      }
    ]
  }
}

export default function Privacy() {
  const { lang, toggleLang } = useLanguage()
  const t = content[lang]

  return (
    <main className="min-h-screen bg-dark">
      {/* Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-dark">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img src="/images/logo.png" alt="GrowLit" className="h-8 w-auto" />
            <span className="font-display text-lg font-bold">
              <span className="text-grow">Grow</span>
              <span className="text-lit">Lit</span>
            </span>
          </Link>
          <button
            onClick={toggleLang}
            className="px-3 py-2 rounded-full glass text-sm"
          >
            {lang === 'de' ? 'EN' : 'DE'}
          </button>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 pt-28 pb-20">
        <h1 className="font-display text-4xl font-bold mb-2">{t.title}</h1>
        <p className="text-dark-600 mb-12">{t.lastUpdated}</p>

        <div className="space-y-10">
          {t.sections.map((section, i) => (
            <section key={i}>
              <h2 className="font-display text-xl font-semibold mb-4 text-grow">
                {section.title}
              </h2>
              <div className="prose prose-invert prose-sm max-w-none">
                {section.content.split('\n').map((paragraph, j) => (
                  <p key={j} className="text-dark-700 whitespace-pre-line mb-3">
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Back Link */}
        <div className="mt-16 pt-8 border-t border-dark-100">
          <Link href="/" className="text-grow hover:text-grow-light transition-colors">
            ← {lang === 'de' ? 'Zurück zur Startseite' : 'Back to Homepage'}
          </Link>
        </div>
      </div>
    </main>
  )
}
