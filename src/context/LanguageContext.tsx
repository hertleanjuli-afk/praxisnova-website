'use client';

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

export type Language = 'de' | 'en';

const STORAGE_KEY = 'pn_language';

type Translations = Record<string, Record<Language, string>>;

const translations: Translations = {
  // ── Navigation ──
  'nav.potenzialrechner': {
    de: 'Potenzialrechner',
    en: 'ROI Calculator',
  },
  'nav.leistungen': {
    de: 'Leistungen',
    en: 'Services',
  },
  'nav.automatisierung': {
    de: 'Automatisierung',
    en: 'Automation',
  },
  'nav.quickcheck': {
    de: 'QuickCheck',
    en: 'QuickCheck',
  },
  'nav.workshops': {
    de: 'Workshops',
    en: 'Workshops',
  },
  'nav.ueber-uns': {
    de: 'Über uns',
    en: 'About',
  },
  'nav.kontakt': {
    de: 'Kontakt',
    en: 'Contact',
  },
  'nav.cta': {
    de: 'Erstgespräch buchen',
    en: 'Book Intro Call',
  },
  // ── Positioning ──
  'positioning.umbrella': {
    de: 'Spezialisiert auf die Bau- und Immobilienwirtschaft im DACH-Raum.',
    en: 'Specialized in the construction and real estate industry across the DACH region.',
  },
  'positioning.region': {
    de: 'Wir betreuen Kunden in Deutschland, Österreich und der Schweiz.',
    en: 'We serve customers in Germany, Austria and Switzerland.',
  },

  // ── Hero ──
  'hero.badge': {
    de: 'KI-Automatisierung für Bau, Handwerk & Immobilien',
    en: 'AI Automation for Construction, Trades & Real Estate',
  },
  'hero.title.1': {
    de: 'Wie viel Zeit verliert Ihr Team',
    en: 'How much time does your team lose',
  },
  'hero.title.2': {
    de: 'an Aufgaben, die eine KI erledigt?',
    en: 'on tasks that AI can handle?',
  },
  'hero.subtitle': {
    de: 'Wir automatisieren wiederkehrende Prozesse in Bau, Handwerk und Immobilien. Ihr Team gewinnt Zeit für das, was wirklich zählt.',
    en: 'We automate repetitive processes in construction, trades, and real estate. Your team gains time for what truly matters.',
  },
  'hero.cta.primary': {
    de: 'Kostenlosen Quickcheck buchen',
    en: 'Book Free Quickcheck',
  },
  'hero.cta.secondary': {
    de: 'Kostenloser Potenzialrechner',
    en: 'Free ROI Calculator',
  },

  // ── Stats ──
  'stats.1.label': {
    de: '8+',
    en: '8+',
  },
  'stats.1.sub': {
    de: 'Stunden pro Woche verschwendet',
    en: 'hours wasted per week',
  },
  'stats.1.source': {
    de: 'Capmo, Baubranche DE',
    en: 'Capmo, Construction Industry DE',
  },
  'stats.2.suffix': {
    de: '%',
    en: '%',
  },
  'stats.2.label': {
    de: 'der Betriebe nicht KI-bereit',
    en: 'of companies not AI-ready',
  },
  'stats.2.source': {
    de: 'PwC Deutschland 2025',
    en: 'PwC Germany 2025',
  },
  'stats.3.label': {
    de: 'unter 10 Min.',
    en: 'under 10 min.',
  },
  'stats.3.sub': {
    de: 'Angebotserstellung mit KI',
    en: 'proposal creation with AI',
  },
  'stats.3.source': {
    de: 'PraxisNova',
    en: 'PraxisNova',
  },
  'stats.4.suffix': {
    de: ' \u20AC',
    en: ' \u20AC',
  },
  'stats.4.label': {
    de: 'für Ihren KI-Quickcheck',
    en: 'for your AI Quickcheck',
  },
  'stats.4.source': {
    de: 'Einmaliger Festpreis',
    en: 'One-time fixed price',
  },

  // ── Problem Section ──
  'problems.tag': {
    de: 'Der Alltag in der Baubranche',
    en: 'Daily Reality in the Construction Industry',
  },
  'problems.title': {
    de: 'Wo geht Ihre Zeit wirklich hin?',
    en: 'Where does your time really go?',
  },
  'problems.subtitle': {
    de: 'Drei Branchen. Dieselben Probleme. Eine Lösung.',
    en: 'Three industries. The same problems. One solution.',
  },

  // ── Value / Pricing Section ──
  'value.tag': {
    de: 'Unsere Leistungen',
    en: 'Our Services',
  },
  'value.title': {
    de: 'Von der Analyse bis zur Vollautomatisierung',
    en: 'From Analysis to Full Automation',
  },
  'value.subtitle': {
    de: 'Starten Sie klein, skalieren Sie wenn es passt. Kein Risiko, kein Lock-in.',
    en: 'Start small, scale when it fits. No risk, no lock-in.',
  },

  // ── KI-Autopilot Card ──
  'autopilot.label': {
    de: 'Laufende Automatisierung',
    en: 'Ongoing Automation',
  },
  'autopilot.title': {
    de: 'KI-Autopilot',
    en: 'AI Autopilot',
  },
  'autopilot.price': {
    de: 'ab \u20AC1.500/Mo',
    en: 'from \u20AC1,500/mo',
  },
  'autopilot.priceNote': {
    de: 'keine Einrichtungsgebühr, 3 Mon. Minimum',
    en: 'no setup fee, 3 month minimum',
  },
  'autopilot.description': {
    de: 'Wir bauen, warten und optimieren Ihre KI-Automatisierungen kontinuierlich. Sie sehen jeden Monat, was es bringt.',
    en: 'We build, maintain, and continuously optimize your AI automations. You see measurable results every month.',
  },
  'autopilot.f1': {
    de: 'Bis zu 3 neue Automatisierungen pro Monat',
    en: 'Up to 3 new automations per month',
  },
  'autopilot.f2': {
    de: 'Monitoring und Wartung aller aktiven Automationen',
    en: 'Monitoring and maintenance of all active automations',
  },
  'autopilot.f3': {
    de: 'Monatlicher ROI-Report',
    en: 'Monthly ROI report',
  },
  'autopilot.f4': {
    de: 'Priority Support (E-Mail + optional Slack)',
    en: 'Priority support (email + optional Slack)',
  },
  'autopilot.f5': {
    de: 'Quartalsweise Strategie-Review (30 Min.)',
    en: 'Quarterly strategy review (30 min.)',
  },
  'autopilot.f6': {
    de: 'DSGVO-konform, EU-Server',
    en: 'GDPR-compliant, EU servers',
  },
  'autopilot.cta': {
    de: 'Erstgespräch buchen',
    en: 'Book Initial Call',
  },
  'autopilot.moreInfo': {
    de: 'Mehr erfahren',
    en: 'Learn more',
  },

  // ── Workshop Pro Card ──
  'workshop.pro.label': {
    de: 'Team-Enablement',
    en: 'Team Enablement',
  },
  'workshop.pro.title': {
    de: 'KI-Workshop Pro',
    en: 'AI Workshop Pro',
  },
  'workshop.pro.price': {
    de: '\u20AC4.900',
    en: '\u20AC4,900',
  },
  'workshop.pro.priceNote': {
    de: 'pro Unternehmen, Flatrate',
    en: 'per company, flat rate',
  },
  'workshop.pro.description': {
    de: '4-stündiger Workshop für bis zu 12 Personen. Ihr Team lernt, KI eigenständig im Alltag einzusetzen.',
    en: '4-hour workshop for up to 12 people. Your team learns to use AI independently in daily work.',
  },
  'workshop.pro.f1': {
    de: '4 Stunden intensiv, online oder vor Ort',
    en: '4 hours intensive, online or on-site',
  },
  'workshop.pro.f2': {
    de: 'Bis 12 Teilnehmer',
    en: 'Up to 12 participants',
  },
  'workshop.pro.f3': {
    de: 'Maßgeschneiderte Übungen mit Ihren echten Prozessen',
    en: 'Tailored exercises using your real processes',
  },
  'workshop.pro.f4': {
    de: 'Branchenspezifische Prompt-Bibliothek',
    en: 'Industry-specific prompt library',
  },
  'workshop.pro.f5': {
    de: '30-Tage Follow-up Check-in',
    en: '30-day follow-up check-in',
  },
  'workshop.pro.f6': {
    de: 'Ideal nach 2-3 Monaten KI-Autopilot',
    en: 'Ideal after 2-3 months of AI Autopilot',
  },
  'workshop.pro.cta': {
    de: 'Workshop anfragen',
    en: 'Request Workshop',
  },

  // ── Workshop Deep-down Card ──
  'workshop.deep.label': {
    de: 'Vertiefung',
    en: 'Advanced',
  },
  'workshop.deep.title': {
    de: 'KI-Workshop Deep-down',
    en: 'AI Workshop Deep-down',
  },
  'workshop.deep.price': {
    de: '\u20AC3.000',
    en: '\u20AC3,000',
  },
  'workshop.deep.priceNote': {
    de: 'pro Unternehmen, einmalig',
    en: 'per company, one-time',
  },
  'workshop.deep.description': {
    de: 'Der Vertiefungs-Workshop für Teams, die den Basis-Workshop abgeschlossen haben und tiefer in KI-Automatisierung einsteigen wollen.',
    en: 'The advanced workshop for teams that completed the basic workshop and want to go deeper into AI automation.',
  },
  'workshop.deep.f1': {
    de: '4 Stunden Vertiefung, Halbtagesformat',
    en: '4 hours deep-dive, half-day format',
  },
  'workshop.deep.f2': {
    de: 'Maximal 8 Personen',
    en: 'Maximum 8 participants',
  },
  'workshop.deep.f3': {
    de: 'Branchenspezifische Use Cases',
    en: 'Industry-specific use cases',
  },
  'workshop.deep.f4': {
    de: 'Eigene Workflows entwickeln',
    en: 'Develop your own workflows',
  },
  'workshop.deep.f5': {
    de: 'Individuelle Prompt-Bibliothek',
    en: 'Custom prompt library',
  },
  'workshop.deep.f6': {
    de: '30 Tage E-Mail-Support',
    en: '30 days email support',
  },
  'workshop.deep.cta': {
    de: 'Workshop anfragen',
    en: 'Request Workshop',
  },

  // ── Workshop Bundle (for /workshops page) ──
  'workshop.bundle.tag': {
    de: 'Kombi-Paket',
    en: 'Bundle Package',
  },
  'workshop.bundle.title': {
    de: 'Workshop Pro + Deep-down Bundle',
    en: 'Workshop Pro + Deep-down Bundle',
  },
  'workshop.bundle.price': {
    de: '\u20AC6.900',
    en: '\u20AC6,900',
  },
  'workshop.bundle.unit': {
    de: 'statt \u20AC7.900 einzeln',
    en: 'instead of \u20AC7,900 separately',
  },
  'workshop.bundle.description': {
    de: 'Beide Workshops als Paket zum Vorteilspreis. Erst die Grundlagen, dann die Vertiefung.',
    en: 'Both workshops as a package at a discounted price. First the basics, then the deep-dive.',
  },
  'workshop.bundle.f1': {
    de: 'Workshop Pro + Deep-down inklusive',
    en: 'Workshop Pro + Deep-down included',
  },
  'workshop.bundle.f2': {
    de: '\u20AC1.000 Ersparnis gegenüber Einzelbuchung',
    en: '\u20AC1,000 savings vs. individual booking',
  },
  'workshop.bundle.f3': {
    de: 'Flexible Terminplanung für beide Workshops',
    en: 'Flexible scheduling for both workshops',
  },
  'workshop.bundle.f4': {
    de: 'Ein Ansprechpartner für den gesamten Prozess',
    en: 'One point of contact for the entire process',
  },
  'workshop.bundle.f5': {
    de: '60 Tage E-Mail-Support nach Abschluss',
    en: '60 days email support after completion',
  },
  'workshop.bundle.cta': {
    de: 'Bundle anfragen',
    en: 'Request Bundle',
  },

  // ── Workshops Page ──
  'workshops.page.title': {
    de: 'KI-Workshops für Ihr Team',
    en: 'AI Workshops for Your Team',
  },
  'workshops.page.subtitle': {
    de: 'Praxisnahe Workshops, die Ihr Team befähigen, KI eigenständig einzusetzen.',
    en: 'Hands-on workshops that empower your team to use AI independently.',
  },

  // ── KI-Automatisierung Page ──
  'automation.page.title': {
    de: 'KI-Automatisierung für Ihren Betrieb',
    en: 'AI Automation for Your Business',
  },
  'automation.page.subtitle': {
    de: 'Wiederkehrende Prozesse automatisieren, damit Ihr Team sich auf das Wesentliche konzentrieren kann.',
    en: 'Automate repetitive processes so your team can focus on what matters.',
  },
  'automation.usecase1.title': {
    de: 'E-Mail-Automatisierung',
    en: 'Email Automation',
  },
  'automation.usecase1.desc': {
    de: 'KI sortiert, priorisiert und beantwortet Ihre E-Mails automatisch.',
    en: 'AI sorts, prioritizes, and answers your emails automatically.',
  },
  'automation.usecase2.title': {
    de: 'Angebotserstellung',
    en: 'Proposal Generation',
  },
  'automation.usecase2.desc': {
    de: 'Aus Vorlagen und Projektdaten erstellt die KI Angebote in unter 10 Minuten.',
    en: 'From templates and project data, AI creates proposals in under 10 minutes.',
  },
  'automation.usecase3.title': {
    de: 'Lead-Erfassung & CRM',
    en: 'Lead Capture & CRM',
  },
  'automation.usecase3.desc': {
    de: 'Automatische Erfassung, Bewertung und Nachverfolgung neuer Leads.',
    en: 'Automatic capture, scoring, and follow-up of new leads.',
  },
  'automation.step1.title': {
    de: 'Analyse',
    en: 'Analysis',
  },
  'automation.step1.desc': {
    de: 'Wir analysieren Ihre Prozesse und identifizieren Automatisierungspotenziale.',
    en: 'We analyze your processes and identify automation potential.',
  },
  'automation.step2.title': {
    de: 'Umsetzung',
    en: 'Implementation',
  },
  'automation.step2.desc': {
    de: 'Wir bauen und integrieren die KI-Automatisierungen in Ihren Workflow.',
    en: 'We build and integrate AI automations into your workflow.',
  },
  'automation.step3.title': {
    de: 'Optimierung',
    en: 'Optimization',
  },
  'automation.step3.desc': {
    de: 'Kontinuierliches Monitoring und Verbesserung für maximalen ROI.',
    en: 'Continuous monitoring and improvement for maximum ROI.',
  },

  // ── Branches Section ──
  'branches.tag': {
    de: 'Branchenlösungen',
    en: 'Industry Solutions',
  },
  'branches.title': {
    de: 'Drei Branchen. Maßgeschneiderte KI.',
    en: 'Three Industries. Tailored AI.',
  },
  'branches.subtitle': {
    de: 'Jede Branche hat eigene Prozesse. Unsere Lösungen sind darauf zugeschnitten.',
    en: 'Every industry has its own processes. Our solutions are tailored to them.',
  },

  // ── Bottom CTA ──
  'cta.title': {
    de: 'Bereit für Ihren KI-Quickcheck?',
    en: 'Ready for your AI Quickcheck?',
  },
  'cta.subtitle': {
    de: 'In 2 Stunden wissen Sie genau, wo KI Ihrem Unternehmen am meisten Zeit und Geld spart. Für einmalig \u20AC490.',
    en: 'In 2 hours you will know exactly where AI saves your company the most time and money. One-time \u20AC490.',
  },
  'cta.button': {
    de: 'Jetzt KI-Quickcheck buchen',
    en: 'Book AI Quickcheck Now',
  },

  // ── Footer ──
  'footer.contact': {
    de: 'Kontakt',
    en: 'Contact',
  },
  'footer.legal': {
    de: 'Rechtliches',
    en: 'Legal',
  },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('de');

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY) as Language | null;
    if (stored === 'de' || stored === 'en') {
      setLanguageState(stored);
    }
  }, []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem(STORAGE_KEY, lang);
  }, []);

  const t = useCallback(
    (key: string): string => {
      const entry = translations[key];
      if (!entry) return key;
      return entry[language] ?? key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextType {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
