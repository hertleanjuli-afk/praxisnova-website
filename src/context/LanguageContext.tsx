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
  'footer.tagline': {
    de: 'KI-Schulung und Prozessautomatisierung',
    en: 'AI training and process automation',
  },
  'footer.dach': {
    de: 'Wir betreuen Kunden in Deutschland, Österreich und der Schweiz.',
    en: 'We serve clients in Germany, Austria and Switzerland.',
  },
  'footer.cookie.settings': {
    de: 'Cookie-Einstellungen',
    en: 'Cookie settings',
  },
  'footer.copyright': {
    de: '© 2026 PraxisNova AI. Alle Rechte vorbehalten.',
    en: '© 2026 PraxisNova AI. All rights reserved.',
  },

  // ── Hero italic accents (Session 2) ──
  'hero.h1.part1': {
    de: 'Wie viel Zeit verliert ',
    en: 'How much time does ',
  },
  'hero.h1.italic1': {
    de: 'Ihr Betrieb',
    en: 'your business lose',
  },
  'hero.h1.part2': {
    de: 'an Aufgaben, ',
    en: 'on tasks ',
  },
  'hero.h1.italic2': {
    de: 'die eine KI erledigt?',
    en: 'that AI handles?',
  },

  // ── Cluster Section (Homepage) ──
  'cluster.tag': {
    de: 'Branchen-Cluster',
    en: 'Industry Clusters',
  },
  'cluster.title': {
    de: 'Welche Branche ist Ihre?',
    en: 'Which industry is yours?',
  },
  'cluster.subtitle.prefix': {
    de: 'Wir sind spezialisiert auf ',
    en: 'We specialise in ',
  },
  'cluster.subtitle.italic': {
    de: '14 Branchen',
    en: '14 industries',
  },
  'cluster.subtitle.suffix': {
    de: ' in DACH. Klicken Sie für konkrete Use Cases.',
    en: ' across DACH. Click for concrete use cases.',
  },
  'cluster.bau.title': {
    de: 'Bau und Handwerk',
    en: 'Construction and Trades',
  },
  'cluster.bau.count': {
    de: '9 Branchen',
    en: '9 industries',
  },
  'cluster.immo.title': {
    de: 'Immobilien und Verwaltung',
    en: 'Real Estate and Property Management',
  },
  'cluster.immo.count': {
    de: '5 Branchen',
    en: '5 industries',
  },
  'cluster.cta': {
    de: 'Alle Use Cases ansehen',
    en: 'View all use cases',
  },

  // ── /ki-automatisierung Framework ──
  'auto.badge': {
    de: '14 Branchen. 1 Plattform. DACH-fokussiert.',
    en: '14 industries. 1 platform. DACH-focused.',
  },
  'auto.hero.part1': {
    de: 'Was automatisieren wir ',
    en: 'What do we automate ',
  },
  'auto.hero.italic': {
    de: 'in Ihrer Branche?',
    en: 'in your industry?',
  },
  'auto.hero.subtext': {
    de: 'Kein generisches KI-Marketing. Wir zeigen Ihnen konkret, welche wiederkehrenden Prozesse Ihres Betriebs KI heute abnehmen kann. Mit Beispielen aus der Praxis von Handwerk, Bau und Immobilienverwaltung in DACH.',
    en: 'No generic AI marketing. We show you exactly which recurring processes AI can take over today. With examples from the daily work of trades, construction and real estate in DACH.',
  },
  'auto.tab.all': {
    de: 'Alle Branchen',
    en: 'All industries',
  },
  'auto.tab.bau': {
    de: 'Bau und Handwerk',
    en: 'Construction and Trades',
  },
  'auto.tab.immo': {
    de: 'Immobilien und Verwaltung',
    en: 'Real Estate and Property',
  },
  'auto.cluster1.label': {
    de: 'Cluster 01 / Bau und Handwerk',
    en: 'Cluster 01 / Construction and Trades',
  },
  'auto.cluster2.label': {
    de: 'Cluster 02 / Immobilien und Verwaltung',
    en: 'Cluster 02 / Real Estate and Property',
  },
  'auto.use.cases': {
    de: 'Use Cases',
    en: 'Use Cases',
  },
  'auto.industry.cta': {
    de: 'Erstgespräch buchen',
    en: 'Book intro call',
  },
  'auto.outro.part1': {
    de: 'Nicht sicher, ',
    en: 'Not sure ',
  },
  'auto.outro.italic': {
    de: 'wo Sie anfangen sollen?',
    en: 'where to start?',
  },
  'auto.outro.text': {
    de: 'Buchen Sie 20 kostenlose Minuten mit uns. Wir schauen gemeinsam auf Ihre Prozesse und zeigen Ihnen, welcher Use Case den schnellsten Return bringt. Ohne Verkaufsdruck.',
    en: 'Book 20 free minutes with us. We look at your processes together and show you which use case delivers the fastest return. No sales pressure.',
  },
  'auto.outro.cta': {
    de: 'Erstgespräch buchen',
    en: 'Book intro call',
  },
  'auto.dach.badge': {
    de: 'Verfügbar in DE, AT, CH',
    en: 'Available in DE, AT, CH',
  },

  // ── /ki-quickcheck ──
  'qc.badge': {
    de: 'Einstieg',
    en: 'Entry level',
  },
  'qc.hero.title': {
    de: 'KI-QuickCheck. Ihr persönlicher KI-Fahrplan in 2 Wochen.',
    en: 'AI QuickCheck. Your personal AI roadmap in 2 weeks.',
  },
  'qc.hero.subtext': {
    de: 'Kein Workshop-Theater. Kein 100-Seiten-Report. Ein 60-Minuten-Interview, eine klare Roadmap, 3 konkrete Automatisierungen die Ihr Betrieb sofort umsetzen kann.',
    en: 'No workshop theatre. No 100-page report. A 60-minute interview, a clear roadmap, 3 concrete automations your business can put in place immediately.',
  },
  'qc.price': {
    de: '€490',
    en: '€490',
  },
  'qc.priceNote': {
    de: 'einmalig, auf Rechnung',
    en: 'one-time, invoice',
  },
  'qc.cta': {
    de: 'QuickCheck buchen',
    en: 'Book QuickCheck',
  },
  'qc.features.title': {
    de: 'Das bekommen Sie',
    en: 'What you get',
  },
  'qc.target.title': {
    de: 'Für wen ist der QuickCheck?',
    en: 'Who is the QuickCheck for?',
  },
  'qc.process.title': {
    de: 'So läuft der QuickCheck ab',
    en: 'How the QuickCheck works',
  },
  'qc.final.title': {
    de: 'Bereit für Ihre KI-Roadmap?',
    en: 'Ready for your AI roadmap?',
  },
  'qc.final.text': {
    de: '490 EUR einmalig. 2 Wochen Lieferzeit. 6 Monate klare Richtung.',
    en: 'EUR 490 one-time. 2 weeks lead time. 6 months of clear direction.',
  },
  'qc.final.fallback': {
    de: 'Erst Potenzial berechnen',
    en: 'Calculate potential first',
  },

  // ── /workshops ──
  'ws.tag.popular': {
    de: 'MEISTGEWÄHLT',
    en: 'MOST POPULAR',
  },
  'ws.tag.pro': {
    de: 'TEAM-ENABLEMENT',
    en: 'TEAM ENABLEMENT',
  },
  'ws.tag.deep': {
    de: 'VERTIEFUNG',
    en: 'ADVANCED',
  },
  'ws.cta': {
    de: 'Workshop anfragen',
    en: 'Request workshop',
  },
  'ws.bundle.cta': {
    de: 'Paket anfragen',
    en: 'Request bundle',
  },

  // ── Cookie Consent (DSGVO) ──
  'cookie.title': {
    de: 'Wir nutzen Cookies',
    en: 'We use cookies',
  },
  'cookie.text': {
    de: 'Diese Website verwendet Cookies, um Ihnen die bestmögliche Erfahrung zu bieten. Mit der Nutzung stimmen Sie unserer Datenschutzerklärung zu.',
    en: 'This website uses cookies to provide you with the best possible experience. By using it, you agree to our privacy policy.',
  },
  'cookie.accept.all': {
    de: 'Alle akzeptieren',
    en: 'Accept all',
  },
  'cookie.accept.necessary': {
    de: 'Nur notwendige',
    en: 'Necessary only',
  },
  'cookie.link.privacy': {
    de: 'Datenschutz',
    en: 'Privacy policy',
  },
  'cookie.details.title': {
    de: 'Cookie-Einstellungen anpassen',
    en: 'Customise cookie settings',
  },
  'cookie.details.necessary.title': {
    de: 'Notwendig',
    en: 'Necessary',
  },
  'cookie.details.necessary.desc': {
    de: 'Technisch erforderlich für den Betrieb der Website. Immer aktiv.',
    en: 'Technically required for the website to work. Always active.',
  },
  'cookie.details.analytics.title': {
    de: 'Analyse',
    en: 'Analytics',
  },
  'cookie.details.analytics.desc': {
    de: 'Hilft uns zu verstehen, wie Sie unsere Website nutzen.',
    en: 'Helps us understand how you use our website.',
  },
  'cookie.details.marketing.title': {
    de: 'Marketing',
    en: 'Marketing',
  },
  'cookie.details.marketing.desc': {
    de: 'Wird für personalisierte Inhalte und Kampagnen eingesetzt.',
    en: 'Used for personalised content and campaigns.',
  },
  'cookie.details.save': {
    de: 'Auswahl speichern',
    en: 'Save selection',
  },
  'cookie.details.customize': {
    de: 'Einstellungen anpassen',
    en: 'Customise settings',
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
