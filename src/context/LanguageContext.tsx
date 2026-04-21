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
    de: 'Spezialisiert auf die Bau- und Immobilienwirtschaft.',
    en: 'Specialized in the construction and real estate industry.',
  },
  'positioning.region': {
    de: 'Wir betreuen Kunden europaweit.',
    en: 'We serve clients across Europe.',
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
    de: '',
    en: '',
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
    de: '. Klicken Sie für konkrete Use Cases.',
    en: '. Click for concrete use cases.',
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
    de: '14 Branchen. 1 Plattform.',
    en: '14 industries. 1 platform.',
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
    de: 'Kein generisches KI-Marketing. Wir zeigen Ihnen konkret, welche wiederkehrenden Prozesse Ihres Betriebs KI heute abnehmen kann. Mit Beispielen aus der Praxis von Handwerk, Bau und Immobilienverwaltung.',
    en: 'No generic AI marketing. We show you exactly which recurring processes AI can take over today. With examples from the daily work of trades, construction and real estate.',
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
    de: '',
    en: '',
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

  // ── Homepage (Hotfix v2, Stand 2026-04-21 Abend) ──
  'home.hero.eyebrow': {
    de: 'KI-Beratung & Umsetzung für den Mittelstand',
    en: 'AI consulting and delivery for the Mittelstand',
  },
  'home.hero.title.part1': {
    de: 'Wir beraten, schulen und bauen',
    en: 'We consult, teach and build',
  },
  'home.hero.title.part2': {
    de: 'KI-Lösungen, die im Alltag funktionieren.',
    en: 'AI solutions that work in daily operations.',
  },
  'home.hero.sub': {
    de: 'Vom ersten KI-Workshop bis zur fertigen Automatisierung in Ihrem Team. Branchenspezifisch, aber für den gesamten Mittelstand.',
    en: 'From the first AI workshop to finished automation in your team. Industry-aware, but for the whole Mittelstand.',
  },
  'home.hero.cta.primary': {
    de: 'Erstgespräch buchen',
    en: 'Book intro call',
  },
  'home.hero.cta.secondary': {
    de: 'So arbeiten wir',
    en: 'How we work',
  },

  'home.icp.kicker': {
    de: 'Für wen wir arbeiten',
    en: 'Who we work with',
  },
  'home.icp.title': {
    de: 'Vier Zielgruppen, vier passgenaue KI-Programme',
    en: 'Four target groups, four tailored AI programmes',
  },
  'home.icp.hv.label': {
    de: 'KI für Hausverwaltungen',
    en: 'AI for property managers',
  },
  'home.icp.hv.tagline': {
    de: 'Mieter-Kommunikation, Expose, Besichtigungen automatisieren.',
    en: 'Automate tenant communication, exposes and viewings.',
  },
  'home.icp.kanzlei.label': {
    de: 'KI für Kanzleien',
    en: 'AI for law firms',
  },
  'home.icp.kanzlei.tagline': {
    de: 'Mandanten-Intake, Dokumente, Fristen. Mandantengeheimnis im Blick.',
    en: 'Client intake, documents, deadlines. Attorney-client privilege in focus.',
  },
  'home.icp.agentur.label': {
    de: 'KI für Agenturen',
    en: 'AI for agencies',
  },
  'home.icp.agentur.tagline': {
    de: 'Content, Reporting, Proposals. Intern und als White-Label-Angebot.',
    en: 'Content, reporting, proposals. Internal plus white-label offering.',
  },
  'home.icp.proptech.label': {
    de: 'KI für PropTech',
    en: 'AI for PropTech',
  },
  'home.icp.proptech.tagline': {
    de: 'LLM-Ops, Embeddings, Integration in bestehende Stacks.',
    en: 'LLM ops, embeddings, integration into existing stacks.',
  },
  'home.icp.more': {
    de: 'Mehr erfahren',
    en: 'Learn more',
  },

  'home.journey.kicker': {
    de: 'So laeuft die Zusammenarbeit',
    en: 'How it works',
  },
  'home.journey.title': {
    de: 'Drei Schritte vom ersten Gespräch bis zum produktiven Einsatz',
    en: 'Three steps from first call to production',
  },
  'home.journey.step1.title': {
    de: 'Potenzial-Check Call, 10 Min, kostenlos',
    en: 'Potential check call, 10 min, free',
  },
  'home.journey.step1.body': {
    de: 'Kurzes Gespräch zu Ihren Prozessen. Wir zeigen zwei bis drei konkrete KI-Anwendungen für Ihr Team und geben eine Orientierung zu möglichen Förder-Programmen.',
    en: 'Short call on your processes. We point out two to three concrete AI use cases for your team and outline which funding programmes could fit.',
  },
  'home.journey.step2.title': {
    de: 'Workshop vor Ort oder remote, 1 bis 2 Tage',
    en: 'Workshop on-site or remote, 1 to 2 days',
  },
  'home.journey.step2.body': {
    de: 'Fester Preis zwischen 2.900 und 4.900 Euro netto (zzgl. MwSt.). Ihr Team lernt Tools, Workflows und Prompt-Strukturen an echten Anwendungsfällen aus Ihrem Alltag. Fördermöglichkeiten prüfen wir im Potenzial-Check.',
    en: 'Fixed price between 2,900 and 4,900 EUR net (plus VAT). Your team learns tools, workflows and prompt patterns on real cases from your daily operations. Funding options are assessed in the potential check.',
  },
  'home.journey.step3.title': {
    de: 'Done-for-you Projekt',
    en: 'Done-for-you project',
  },
  'home.journey.step3.body': {
    de: '3.500 bis 8.000 Euro netto (zzgl. MwSt.), Festpreis. Wir bauen die Automatisierung mit dem größten Effekt zuerst. Lieferzeit: 2 bis 4 Wochen. Wenn es nicht in vier Wochen produktiv laeuft, bauen wir es nicht.',
    en: '3,500 to 8,000 EUR net (plus VAT), fixed price. We build the highest-impact automation first. Delivery: 2 to 4 weeks. If it does not ship in four weeks, we do not build it.',
  },

  'home.foerder.kicker': {
    de: 'Förder-Navigator',
    en: 'Grant navigator',
  },
  'home.foerder.title': {
    de: 'Förder-Orientierung: Überblick über die deutsche Programm-Landschaft',
    en: 'Grant orientation: overview of the German programme landscape',
  },
  'home.foerder.intro': {
    de: 'Wir zeigen Ihnen welche Förder-Instrumente für Ihr Projekt in Frage kommen können, zum Beispiel BAFA go-digital, Digital Jetzt, Weiterbildungs-Förderung nach AZAV oder Landes-Programme.',
    en: 'We outline which funding instruments could fit your project, for example BAFA go-digital, Digital Jetzt, AZAV-certified continuing education or federal-state programmes.',
  },
  'home.foerder.card1.title': {
    de: 'BMWK go-digital',
    en: 'BMWK go-digital',
  },
  'home.foerder.card1.body': {
    de: 'Bundesprogramm für Digitalisierungs-Beratung in KMU unter 100 MA. Autorisierte Beratungsunternehmen listet das BAFA in der Beraterboerse.',
    en: 'Federal programme for digitalisation consulting in SMEs with under 100 employees. Authorised consulting firms are listed in the BAFA directory.',
  },
  'home.foerder.card1.link': {
    de: 'BAFA Beraterboerse',
    en: 'BAFA directory',
  },
  'home.foerder.card2.title': {
    de: 'unternehmensWert:Mensch',
    en: 'unternehmensWert:Mensch',
  },
  'home.foerder.card2.body': {
    de: 'BAFA-Programm für Unternehmen unter 250 MA, Fokus HR-Entwicklung und Wandel. Akkreditierte Prozessberater finden Sie in der BAFA-Beraterboerse.',
    en: 'BAFA programme for companies under 250 employees, focused on HR development and transformation. Accredited process consultants are listed in the BAFA directory.',
  },
  'home.foerder.card2.link': {
    de: 'BAFA Beraterboerse',
    en: 'BAFA directory',
  },
  'home.foerder.card3.title': {
    de: 'AZAV-Weiterbildung',
    en: 'AZAV continuing education',
  },
  'home.foerder.card3.body': {
    de: 'Arbeitsagentur-Förderung für zertifizierte Weiterbildungen nach AZAV. Informationen über die zuständige Arbeitsagentur oder direkt bei AZAV-akkreditierten Bildungsträgern.',
    en: 'German employment agency funding for AZAV-certified continuing education. Information via your local employment agency or directly through AZAV-accredited training providers.',
  },
  'home.foerder.card3.link': {
    de: 'Arbeitsagentur.de',
    en: 'Arbeitsagentur.de',
  },
  'home.foerder.disclaimer': {
    de: 'Hinweis: PraxisNova AI ist selbst nicht Fördergeber oder akkreditierter Träger. Wir geben Orientierung, antragsberechtigt sind ausschließlich die jeweiligen Stellen (BAFA, Arbeitsagentur, Landes-Förderbanken).',
    en: 'Note: PraxisNova AI is itself neither a funding body nor an accredited provider. We give orientation; applications run exclusively through the responsible bodies (BAFA, employment agency, state development banks).',
  },
  'home.foerder.cta.text': {
    de: 'Unsicher welche Förderung zu Ihrem Projekt passt? Im Potenzial-Check werten wir Ihre Situation aus und zeigen die passenden Programme.',
    en: 'Unsure which funding fits your project? The potential check maps your situation to the relevant programmes.',
  },
  'home.foerder.cta.button': {
    de: 'Potenzial-Check starten',
    en: 'Start potential check',
  },

  'home.case.kicker': {
    de: 'Case Study',
    en: 'Case study',
  },
  'home.case.title': {
    de: 'Praxis-Referenz folgt',
    en: 'Customer reference coming',
  },
  'home.case.placeholder': {
    de: 'Die erste dokumentierte Case Study aus einer laufenden Zusammenarbeit erscheint nach Abschluss des aktuellen Projekts. Für Zwischenstaende: LinkedIn.',
    en: 'The first documented case study from an ongoing engagement will be published once the project wraps. For interim references, check LinkedIn.',
  },

  'home.faq.kicker': {
    de: 'Häufige Fragen',
    en: 'FAQ',
  },
  'home.faq.title': {
    de: 'Was Kunden vor dem ersten Call wissen wollen',
    en: 'What clients want to know before the first call',
  },
  'home.faq.q1': {
    de: 'Was passiert im Potenzial-Check?',
    en: 'What happens in the potential check?',
  },
  'home.faq.a1': {
    de: 'Ein 10-minütiges Video-Gespräch. Wir fragen nach Ihren Prozessen, zeigen zwei bis drei realistische KI-Anwendungen für Ihren Alltag und geben eine Orientierung zu möglichen Förder-Programmen. Kostenlos, unverbindlich, keine Sales-Show.',
    en: 'A 10-minute video call. We ask about your processes, point out two or three realistic AI use cases for your daily work and outline which funding programmes might fit. Free, non-binding, no sales pitch.',
  },
  'home.faq.q2': {
    de: 'Was kostet ein Workshop?',
    en: 'What does a workshop cost?',
  },
  'home.faq.a2': {
    de: 'Inhouse-Workshop, 1 Tag: 2.900 Euro netto (zzgl. MwSt.). 2 Tage mit Follow-up: 4.900 Euro netto. Fester Preis, keine Stundensaetze, Rechnung nach Lieferung.',
    en: 'On-site workshop, 1 day: 2,900 EUR net (plus VAT). 2 days with follow-up: 4,900 EUR net. Fixed price, no hourly rates, invoice on delivery.',
  },
  'home.faq.q3': {
    de: 'Was ist Done-for-you?',
    en: 'What is done-for-you?',
  },
  'home.faq.a3': {
    de: 'Wir bauen eine konkrete Automatisierung mit dem größten Hebel in Ihrem Alltag. Klein: 3.500 Euro netto, eine Automatisierung, 2 Wochen. Mittel: 8.000 Euro netto, zwei bis drei Automatisierungen, 4 Wochen. Festpreis, inklusive Übergabe-Dokumentation.',
    en: 'We build one concrete automation with the highest leverage for your daily work. Small: 3,500 EUR net, one automation, 2 weeks. Medium: 8,000 EUR net, two to three automations, 4 weeks. Fixed price, incl. handover documentation.',
  },
  'home.faq.q4': {
    de: 'Wie lange dauert die Umsetzung?',
    en: 'How long does implementation take?',
  },
  'home.faq.a4': {
    de: 'Workshop: 1 bis 2 Tage vor Ort oder remote. Done-for-you: 2 bis 4 Wochen bis produktiv. Unser Grundsatz: wenn es nicht in vier Wochen produktiv laeuft, bauen wir es nicht.',
    en: 'Workshop: 1 to 2 days on-site or remote. Done-for-you: 2 to 4 weeks to production. Our rule: if it does not ship in four weeks, we do not build it.',
  },
  'home.faq.q5': {
    de: 'Was genau macht ihr beim Thema Förderung?',
    en: 'What exactly do you do around funding?',
  },
  'home.faq.a5': {
    de: 'Wir geben Orientierung im Potenzial-Check. Wir zeigen welche Programme für Ihre Situation in Frage kommen können, etwa BAFA go-digital, unternehmensWert:Mensch oder AZAV-zertifizierte Weiterbildungen. Antragsberechtigt und Fördergeber sind ausschließlich die jeweiligen Stellen. Eine eigene Vermittlung oder Antragstellung ist nicht Teil unseres Angebots.',
    en: 'We provide orientation in the potential check. We outline which programmes could fit your situation, for example BAFA go-digital, unternehmensWert:Mensch or AZAV-certified continuing education. Only the responsible bodies can approve applications. Referral or application handling is not part of our offering.',
  },

  'home.closing.title': {
    de: 'KI, die in Ihrem Alltag ankommt',
    en: 'AI that shows up in your daily work',
  },
  'home.closing.sub': {
    de: 'Ein Call, 10 Minuten, kostenlos. Danach wissen Sie ob und wie KI für Ihren Betrieb sinnvoll ist.',
    en: 'One call, 10 minutes, free. Afterwards you know if and how AI makes sense for your company.',
  },
  'home.closing.cta': {
    de: 'Erstgespräch buchen',
    en: 'Book intro call',
  },

  // ── So arbeiten wir (Hotfix v2) ──
  'work.kicker': {
    de: 'Unsere Formate',
    en: 'Our formats',
  },
  'work.title': {
    de: 'So arbeiten wir',
    en: 'How we work',
  },
  'work.subtitle': {
    de: 'Vier Formate, eine Haltung: verständlich, umsetzbar, mit Ihrem Team.',
    en: 'Four formats, one mindset: understandable, workable, with your team.',
  },
  'work.workshop.title': {
    de: 'KI-Workshop',
    en: 'AI workshop',
  },
  'work.workshop.body': {
    de: '2 bis 3 Stunden Inhouse oder remote. Ihr Team versteht, was KI heute kann, und was nicht.',
    en: '2 to 3 hours on-site or remote. Your team understands what AI can do today, and what it cannot.',
  },
  'work.workshop.link': {
    de: 'Details zum Workshop',
    en: 'Workshop details',
  },
  'work.audit.title': {
    de: 'KI-Audit',
    en: 'AI audit',
  },
  'work.audit.body': {
    de: 'Wir finden mit Ihnen 3 bis 5 konkrete Anwendungsfälle in Ihren Prozessen. Mit Business-Case und Priorisierung.',
    en: 'We identify 3 to 5 concrete use cases in your processes, together with you. Business case and prioritisation included.',
  },
  'work.audit.link': {
    de: 'Details zum Audit',
    en: 'Audit details',
  },
  'work.dfy.title': {
    de: 'Done-for-you Umsetzung',
    en: 'Done-for-you delivery',
  },
  'work.dfy.body': {
    de: 'Wir bauen die Lösung. Integration in Ihre bestehende Software. Schulung Ihres Teams. Übergabe.',
    en: 'We build the solution. Integration into your existing software. Training for your team. Handover.',
  },
  'work.dfy.link': {
    de: 'Details zur Umsetzung',
    en: 'Delivery details',
  },
  'work.retainer.title': {
    de: 'Beratungs-Retainer',
    en: 'Advisory retainer',
  },
  'work.retainer.body': {
    de: 'Monatliche KI-Sparrings-Sessions, Wissens-Updates, ad-hoc Fragen. Für Teams, die kontinuierlich dazulernen wollen.',
    en: 'Monthly AI sparring sessions, knowledge updates, ad-hoc questions. For teams that want to keep learning.',
  },
  'work.retainer.link': {
    de: 'Details zum Retainer',
    en: 'Retainer details',
  },

  // ── Industries-Section Overline (Hotfix v2 Replacement) ──
  'industries.overline': {
    de: 'Wir arbeiten branchenoffen, mit spezifischen Use Cases je Branche. Finden Sie Ihre.',
    en: 'We work across industries, with specific use cases per vertical. Find yours.',
  },

  // ── Case Study UI-Shell (Hotfix v2) ──
  'casestudy.kicker': {
    de: 'Referenz',
    en: 'Reference',
  },
  'casestudy.meta.branche.label': {
    de: 'Branche',
    en: 'Industry',
  },
  'casestudy.meta.region.label': {
    de: 'Region',
    en: 'Region',
  },
  'casestudy.meta.groesse.label': {
    de: 'Größe',
    en: 'Size',
  },
  'casestudy.meta.status.label': {
    de: 'Status',
    en: 'Status',
  },
  'casestudy.meta.datum.label': {
    de: 'Datum',
    en: 'Date',
  },
  'casestudy.hebel.sectionTitle': {
    de: 'Sieben identifizierte Prozess-Hebel',
    en: 'Seven identified process levers',
  },
  'casestudy.hebel.today.label': {
    de: 'Heute',
    en: 'Today',
  },
  'casestudy.hebel.potential.label': {
    de: 'Potenzial',
    en: 'Potential',
  },
  'casestudy.hebel.biggest.badge': {
    de: 'Größter Hebel',
    en: 'Biggest lever',
  },
  'casestudy.insight.label': {
    de: 'Kern-Insight',
    en: 'Core insight',
  },

  // ── Industries Section (T2 Hotfix Consultancy-Breite, 2026-04-21) ──
  'industries.kicker': {
    de: 'Branchen-Tiefe',
    en: 'Industry depth',
  },
  'industries.title': {
    de: 'Branchen-Tiefe statt Allzweck-Tools',
    en: 'Industry depth instead of generic tools',
  },
  'industries.subtitle': {
    de: 'Wir kennen die Sprache, die Workflows und die Compliance-Anforderungen Ihrer Branche.',
    en: 'We know the language, the workflows and the compliance requirements of your industry.',
  },
  'industries.scrollHint': {
    de: 'Weiter wischen für alle Branchen',
    en: 'Scroll for all industries',
  },
  'industries.tag.hausverwaltungen': {
    de: 'Hausverwaltungen',
    en: 'Property managers',
  },
  'industries.tag.kanzleien': {
    de: 'Kanzleien (Anwalts-, Notar-)',
    en: 'Law firms (litigation, notary)',
  },
  'industries.tag.steuerberater': {
    de: 'Steuerberater',
    en: 'Tax advisors',
  },
  'industries.tag.proptech': {
    de: 'PropTech',
    en: 'PropTech',
  },
  'industries.tag.maklerbueros': {
    de: 'Maklerbüros (Immobilien)',
    en: 'Real estate brokerages',
  },
  'industries.tag.versicherungsmakler': {
    de: 'Versicherungsmakler',
    en: 'Insurance brokers',
  },
  'industries.tag.architekturbueros': {
    de: 'Architekturbüros',
    en: 'Architecture offices',
  },
  'industries.tag.ingenieurbueros': {
    de: 'Ingenieurbüros',
    en: 'Engineering offices',
  },
  'industries.tag.personaldienstleister': {
    de: 'Personaldienstleister',
    en: 'Staffing agencies',
  },
  'industries.tag.buchhaltungFibu': {
    de: 'Buchhaltung und FiBu-Dienstleister',
    en: 'Bookkeeping and accounting services',
  },
  'industries.tag.arztpraxen': {
    de: 'Ärztliche Praxen',
    en: 'Medical practices',
  },
  'industries.tag.handwerk': {
    de: 'Handwerk (Bau, Sanitaer, Elektro)',
    en: 'Skilled trades (construction, plumbing, electrical)',
  },
  'industries.tag.marketingAgenturen': {
    de: 'Marketing-Agenturen',
    en: 'Marketing agencies',
  },
  'industries.tag.unternehmensberaterCoaches': {
    de: 'Unternehmensberater und Coaches',
    en: 'Management consultants and coaches',
  },

  // ── Industry Detail Stub Page ──
  'branchen.stub.kicker': {
    de: 'Branchen-Tiefe',
    en: 'Industry depth',
  },
  'branchen.stub.comingSoon': {
    de: 'Ausfuehrliche Branchen-Seite folgt',
    en: 'Detailed industry page coming',
  },
  'branchen.stub.body': {
    de: 'Wir dokumentieren gerade die typischen Workflows, Compliance-Anforderungen und KI-Anwendungsfälle für diese Branche. Für ein konkretes Gespräch zu Ihrer Situation: Potenzial-Check buchen, 10 Minuten, kostenlos.',
    en: 'We are currently documenting the typical workflows, compliance requirements and AI use cases for this industry. For a concrete conversation about your situation: book the potential check, 10 minutes, free.',
  },
  'branchen.stub.cta': {
    de: 'Potenzial-Check buchen',
    en: 'Book potential check',
  },
  'branchen.stub.back': {
    de: 'Zurück zur Homepage',
    en: 'Back to homepage',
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
