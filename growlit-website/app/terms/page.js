'use client'

import { useLanguage } from '../LanguageContext'
import Link from 'next/link'

const content = {
  de: {
    title: 'Nutzungsbedingungen',
    lastUpdated: 'Zuletzt aktualisiert: Februar 2026',
    sections: [
      {
        title: '1. Geltungsbereich',
        content: `Diese Nutzungsbedingungen gelten für die Nutzung der GrowLit App und der Website growlit.app (nachfolgend "Dienst"). Mit der Nutzung des Dienstes akzeptieren Sie diese Bedingungen.`
      },
      {
        title: '2. Beschreibung des Dienstes',
        content: `GrowLit ist eine App für Indoor-Grower, die folgende Funktionen bietet:

- AI-gestützte Pflanzendiagnose
- Umfangreiche Strain-Datenbank
- Preisvergleich für Grow-Equipment
- Digitales Grow-Tagebuch
- Grow Room Planner

Der Dienst ist für private Zwecke bestimmt.`
      },
      {
        title: '3. Nutzerregistrierung',
        content: `Für bestimmte Funktionen ist eine Registrierung erforderlich. Sie verpflichten sich:

- Wahrheitsgemäße Angaben zu machen
- Ihre Zugangsdaten vertraulich zu behandeln
- Uns bei Missbrauch Ihres Kontos umgehend zu informieren

Wir behalten uns vor, Konten bei Verstößen zu sperren.`
      },
      {
        title: '4. Nutzungsrechte und -pflichten',
        content: `Sie erhalten ein nicht-übertragbares Recht zur Nutzung des Dienstes für private Zwecke. Sie dürfen nicht:

- Den Dienst für illegale Zwecke nutzen
- Die technische Infrastruktur angreifen oder manipulieren
- Automatisierte Zugriffe ohne Genehmigung durchführen
- Inhalte Dritter ohne Berechtigung hochladen
- Gegen geltendes Recht verstoßen`
      },
      {
        title: '5. Geistiges Eigentum',
        content: `Alle Rechte an der App, dem Design, den Texten, Grafiken und der Software liegen bei GrowLit / F. Katzmarek. Die Strain-Datenbank enthält öffentlich verfügbare Informationen, die wir redaktionell aufbereitet haben.

Die von Nutzern erstellten Inhalte (Grow-Tagebücher, Fotos) verbleiben im Eigentum der Nutzer.`
      },
      {
        title: '6. Haftungsausschluss',
        content: `**AI-Diagnosen:**
Die AI-Pflanzendiagnose dient als Orientierungshilfe. Wir übernehmen keine Garantie für die Richtigkeit der Diagnosen. Bei ernsthaften Problemen konsultieren Sie einen Experten.

**Preisvergleich:**
Preise können sich kurzfristig ändern. Wir garantieren nicht die Aktualität aller Preisangaben.

**Allgemein:**
Der Dienst wird "wie besehen" bereitgestellt. Wir haften nicht für indirekte Schäden oder entgangenen Gewinn.`
      },
      {
        title: '7. Verfügbarkeit',
        content: `Wir bemühen uns um eine hohe Verfügbarkeit des Dienstes, können diese jedoch nicht garantieren. Wartungsarbeiten und technische Störungen können die Verfügbarkeit beeinträchtigen.`
      },
      {
        title: '8. Änderungen',
        content: `Wir behalten uns vor, diese Nutzungsbedingungen und den Funktionsumfang des Dienstes jederzeit zu ändern. Wesentliche Änderungen werden wir Ihnen mitteilen.`
      },
      {
        title: '9. Kündigung',
        content: `Sie können Ihr Konto jederzeit löschen. Wir behalten uns vor, den Dienst einzustellen oder Ihr Konto bei Verstößen zu kündigen.`
      },
      {
        title: '10. Anwendbares Recht',
        content: `Es gilt deutsches Recht. Gerichtsstand ist, soweit gesetzlich zulässig, der Sitz des Anbieters.`
      }
    ]
  },
  en: {
    title: 'Terms of Service',
    lastUpdated: 'Last updated: February 2026',
    sections: [
      {
        title: '1. Scope',
        content: `These terms of service apply to the use of the GrowLit app and the website growlit.app (hereinafter "Service"). By using the Service, you accept these terms.`
      },
      {
        title: '2. Service Description',
        content: `GrowLit is an app for indoor growers offering the following features:

- AI-powered plant diagnosis
- Comprehensive strain database
- Price comparison for grow equipment
- Digital grow diary
- Grow Room Planner

The service is intended for private use.`
      },
      {
        title: '3. User Registration',
        content: `Registration is required for certain features. You agree to:

- Provide truthful information
- Keep your login credentials confidential
- Inform us immediately of any misuse of your account

We reserve the right to suspend accounts for violations.`
      },
      {
        title: '4. Usage Rights and Obligations',
        content: `You receive a non-transferable right to use the Service for private purposes. You may not:

- Use the Service for illegal purposes
- Attack or manipulate the technical infrastructure
- Perform automated access without permission
- Upload third-party content without authorization
- Violate applicable law`
      },
      {
        title: '5. Intellectual Property',
        content: `All rights to the app, design, texts, graphics, and software belong to GrowLit / F. Katzmarek. The strain database contains publicly available information that we have editorially prepared.

Content created by users (grow diaries, photos) remains the property of the users.`
      },
      {
        title: '6. Disclaimer',
        content: `**AI Diagnoses:**
The AI plant diagnosis serves as guidance. We do not guarantee the accuracy of diagnoses. For serious problems, consult an expert.

**Price Comparison:**
Prices may change at short notice. We do not guarantee the timeliness of all price information.

**General:**
The Service is provided "as is." We are not liable for indirect damages or lost profits.`
      },
      {
        title: '7. Availability',
        content: `We strive for high availability of the Service but cannot guarantee it. Maintenance and technical issues may affect availability.`
      },
      {
        title: '8. Changes',
        content: `We reserve the right to change these terms of service and the scope of the Service at any time. We will notify you of significant changes.`
      },
      {
        title: '9. Termination',
        content: `You can delete your account at any time. We reserve the right to discontinue the Service or terminate your account for violations.`
      },
      {
        title: '10. Applicable Law',
        content: `German law applies. The place of jurisdiction is, where legally permissible, the provider's registered office.`
      }
    ]
  }
}

export default function Terms() {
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
