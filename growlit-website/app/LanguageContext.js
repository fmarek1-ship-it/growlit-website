'use client'

import { createContext, useContext, useState, useEffect } from 'react'

const translations = {
  de: {
    // Navigation
    nav: {
      features: 'Features',
      strains: 'Sorten',
      pricing: 'Deals',
      download: 'Download',
    },
    // Hero Section
    hero: {
      badge: 'Alles in einer App',
      title: 'Dein kompletter',
      titleHighlight: 'Grow-Begleiter',
      subtitle: 'Schluss mit zehn verschiedenen Apps. GrowLit vereint alles was du brauchst: AI-Diagnose, 500+ Sorten, beste Preise und dein digitales Tagebuch.',
      cta: 'Kostenlos starten',
      ctaSecondary: 'Features entdecken',
      scroll: 'Scroll',
      floatingDoctor: 'Problem erkannt!',
      floatingDeal: '-32% günstiger',
    },
    // Problem Section
    problem: {
      title: 'Vergiss das App-Chaos',
      subtitle: 'Nie wieder zwischen Apps wechseln',
      cards: [
        { icon: '🔬', title: 'Diagnose App', desc: 'Pflanzenprobleme erkennen' },
        { icon: '🌿', title: 'Sorten App', desc: 'Strains recherchieren' },
        { icon: '💰', title: 'Preisvergleich', desc: 'Beste Deals finden' },
        { icon: '📔', title: 'Tagebuch App', desc: 'Grows dokumentieren' },
      ],
      solution: 'Eine App. Alles drin.',
    },
    // Features Section
    features: {
      title: 'Alles was du brauchst',
      subtitle: 'Entwickelt von Growern, für Grower',
      tabs: [
        {
          id: 'doctor',
          title: 'AI Plant Doctor',
          icon: '🔬',
          desc: 'Foto machen, Problem lösen. Unsere KI erkennt Mängel, Schädlinge und Krankheiten in Sekunden.',
          highlights: ['Sofortige Diagnose', 'Behandlungsvorschläge', 'Verlauf speichern'],
        },
        {
          id: 'strains',
          title: '500+ Sorten',
          icon: '🌿',
          desc: 'Die größte deutschsprachige Strain-Datenbank. THC, CBD, Blütezeit, Effekte – alles auf einen Blick.',
          highlights: ['Detaillierte Profile', 'Grow-Tipps', 'Effekte & Aromen'],
        },
        {
          id: 'deals',
          title: 'Beste Preise',
          icon: '💰',
          desc: 'Nie wieder zu viel zahlen. Wir vergleichen automatisch die Preise bei allen großen Shops.',
          highlights: ['Live Preisvergleich', 'Deal-Alerts', 'Preisverlauf'],
        },
        {
          id: 'diary',
          title: 'Grow Tagebuch',
          icon: '📔',
          desc: 'Dokumentiere jeden Grow von Samen bis Ernte. Mit Fotos, Notizen und Umgebungsdaten.',
          highlights: ['Foto Timeline', 'Nährstoff-Tracker', 'Ernte-Statistiken'],
        },
      ],
    },
    // Stats Section
    stats: {
      strains: 'Sorten',
      products: 'Produkte',
      users: 'Grower',
      diagnoses: 'Diagnosen',
    },
    // Video Section
    video: {
      title: 'Erlebe GrowLit',
      subtitle: 'in Aktion',
    },
    // CTA Section
    cta: {
      title: 'Starte deinen',
      titleHighlight: 'besten Grow',
      subtitle: 'Kostenlos. Keine Werbung. Keine versteckten Kosten.',
      button: 'Jetzt herunterladen',
      badges: ['100% Kostenlos', 'Keine Werbung', 'Made in Germany'],
    },
    // Footer
    footer: {
      tagline: 'Dein kompletter Grow-Begleiter',
      legal: 'Rechtliches',
      privacy: 'Datenschutz',
      terms: 'Nutzungsbedingungen',
      imprint: 'Impressum',
      contact: 'Kontakt',
      rights: 'Alle Rechte vorbehalten.',
    },
  },
  en: {
    // Navigation
    nav: {
      features: 'Features',
      strains: 'Strains',
      pricing: 'Deals',
      download: 'Download',
    },
    // Hero Section
    hero: {
      badge: 'All in One App',
      title: 'Your Complete',
      titleHighlight: 'Grow Companion',
      subtitle: 'Stop juggling ten different apps. GrowLit combines everything you need: AI diagnosis, 500+ strains, best prices, and your digital diary.',
      cta: 'Start Free',
      ctaSecondary: 'Explore Features',
      scroll: 'Scroll',
      floatingDoctor: 'Issue detected!',
      floatingDeal: '-32% cheaper',
    },
    // Problem Section
    problem: {
      title: 'Forget the App Chaos',
      subtitle: 'No more switching between apps',
      cards: [
        { icon: '🔬', title: 'Diagnosis App', desc: 'Identify plant problems' },
        { icon: '🌿', title: 'Strain App', desc: 'Research strains' },
        { icon: '💰', title: 'Price Compare', desc: 'Find best deals' },
        { icon: '📔', title: 'Diary App', desc: 'Document your grows' },
      ],
      solution: 'One App. Everything Inside.',
    },
    // Features Section
    features: {
      title: 'Everything You Need',
      subtitle: 'Built by growers, for growers',
      tabs: [
        {
          id: 'doctor',
          title: 'AI Plant Doctor',
          icon: '🔬',
          desc: 'Snap a photo, solve the problem. Our AI detects deficiencies, pests, and diseases in seconds.',
          highlights: ['Instant Diagnosis', 'Treatment Suggestions', 'Save History'],
        },
        {
          id: 'strains',
          title: '500+ Strains',
          icon: '🌿',
          desc: 'The largest strain database. THC, CBD, flowering time, effects – everything at a glance.',
          highlights: ['Detailed Profiles', 'Grow Tips', 'Effects & Aromas'],
        },
        {
          id: 'deals',
          title: 'Best Prices',
          icon: '💰',
          desc: 'Never overpay again. We automatically compare prices across all major shops.',
          highlights: ['Live Price Compare', 'Deal Alerts', 'Price History'],
        },
        {
          id: 'diary',
          title: 'Grow Diary',
          icon: '📔',
          desc: 'Document every grow from seed to harvest. With photos, notes, and environment data.',
          highlights: ['Photo Timeline', 'Nutrient Tracker', 'Harvest Stats'],
        },
      ],
    },
    // Stats Section
    stats: {
      strains: 'Strains',
      products: 'Products',
      users: 'Growers',
      diagnoses: 'Diagnoses',
    },
    // Video Section
    video: {
      title: 'Experience GrowLit',
      subtitle: 'in Action',
    },
    // CTA Section
    cta: {
      title: 'Start Your',
      titleHighlight: 'Best Grow',
      subtitle: 'Free forever. No ads. No hidden costs.',
      button: 'Download Now',
      badges: ['100% Free', 'No Ads', 'Made in Germany'],
    },
    // Footer
    footer: {
      tagline: 'Your Complete Grow Companion',
      legal: 'Legal',
      privacy: 'Privacy Policy',
      terms: 'Terms of Service',
      imprint: 'Imprint',
      contact: 'Contact',
      rights: 'All rights reserved.',
    },
  },
}

const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('de')

  useEffect(() => {
    const savedLang = localStorage.getItem('growlit-lang')
    if (savedLang) {
      setLang(savedLang)
    } else {
      const browserLang = navigator.language.substring(0, 2)
      setLang(browserLang === 'de' ? 'de' : 'en')
    }
  }, [])

  const toggleLang = () => {
    const newLang = lang === 'de' ? 'en' : 'de'
    setLang(newLang)
    localStorage.setItem('growlit-lang', newLang)
  }

  const t = translations[lang]

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
