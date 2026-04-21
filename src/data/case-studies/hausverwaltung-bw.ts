/**
 * Case Study: Hausverwaltung Baden-Württemberg, Beratungstermin April 2026.
 * Anonymisiert. Kundenname auf Anfrage verfügbar nach schriftlicher Freigabe.
 */

export type CaseStudyHebel = {
  num: number;
  title: { de: string; en: string };
  today: { de: string; en: string };
  potential: { de: string; en: string };
  biggestLever?: boolean;
};

export type CaseStudy = {
  slug: string;
  eyebrow: { de: string; en: string };
  title: { de: string; en: string };
  lead: { de: string; en: string };
  meta: {
    branche: { de: string; en: string };
    region: { de: string; en: string };
    groesse: { de: string; en: string };
    status: { de: string; en: string };
    datum: string;
  };
  hebel: CaseStudyHebel[];
  insight: { de: string; en: string };
  cta: { de: string; en: string };
  disclaimer: { de: string; en: string };
};

export const hausverwaltungBW: CaseStudy = {
  slug: 'hausverwaltung-bw',
  eyebrow: {
    de: 'Referenz, Kundengespräch Stuttgart Degerloch, April 2026',
    en: 'Reference, client meeting Stuttgart Degerloch, April 2026',
  },
  title: {
    de: 'Hausverwaltung in Baden-Württemberg: 4 konkrete Automatisierungs-Hebel aus einem Beratungstermin',
    en: 'Property management firm in Baden-Württemberg: 4 concrete automation levers from a consulting session',
  },
  lead: {
    de: 'Aus einem Vor-Ort-Gespräch mit einer Hausverwaltung in Baden-Württemberg haben wir sieben Prozesse identifiziert, die heute manuell laufen, aber automatisierbar sind. Der größte Hebel: der Schadensmeldungs-Workflow mit vier manuellen Schritten pro Vorgang.',
    en: 'From an on-site conversation with a property management firm in Baden-Württemberg we identified seven processes that currently run manually but are automatable. The biggest lever: the damage report workflow with four manual steps per case.',
  },
  meta: {
    branche: {
      de: 'Immobilien / Hausverwaltung',
      en: 'Real estate / Property management',
    },
    region: {
      de: 'Baden-Württemberg',
      en: 'Baden-Württemberg, Germany',
    },
    groesse: {
      de: 'anonym',
      en: 'undisclosed',
    },
    status: {
      de: 'validiert (Vor-Ort-Gespräch)',
      en: 'validated (on-site conversation)',
    },
    datum: '08.04.2026',
  },
  hebel: [
    {
      num: 1,
      title: { de: 'Mieteingang-Kontrolle', en: 'Incoming rent reconciliation' },
      today: {
        de: 'Manueller Excel-Abgleich mit Kontoauszügen, manuelle Mahnungen jeden Monat.',
        en: 'Manual Excel reconciliation against bank statements, manual reminder letters every month.',
      },
      potential: {
        de: 'Vollständig automatisierbar.',
        en: 'Fully automatable.',
      },
    },
    {
      num: 2,
      title: { de: 'Schadensmeldungs-Workflow', en: 'Damage report workflow' },
      today: {
        de: '4 manuelle Schritte pro Vorgang. Erlaubnis einholen, Handwerker briefen, Kostenvoranschlag anfordern, Terminkoordination.',
        en: '4 manual steps per case. Obtaining permission, briefing the contractor, requesting quotes, scheduling appointments.',
      },
      potential: {
        de: 'Drei dieser vier Schritte lassen sich per KI-Agent delegieren.',
        en: 'Three of these four steps can be delegated to an AI agent.',
      },
      biggestLever: true,
    },
    {
      num: 3,
      title: { de: 'After-Hours-Kommunikation', en: 'After-hours communication' },
      today: {
        de: 'E-Mails und Anfragen abends und am Wochenende ohne Filter.',
        en: 'Emails and requests in evenings and on weekends, unfiltered.',
      },
      potential: {
        de: 'KI-Filter für echte Notfälle vs. Routine, Notfallweiterleitung.',
        en: 'AI filter for genuine emergencies vs. routine items, emergency routing.',
      },
    },
    {
      num: 4,
      title: { de: 'Handwerker-Koordination bei Bauprojekten', en: 'Contractor coordination on construction projects' },
      today: {
        de: 'Verwalter als Flaschenhals zwischen Handwerker und Eigentümer.',
        en: 'Property manager as bottleneck between contractor and owner.',
      },
      potential: {
        de: 'Strukturierter Kommunikationskanal mit KI-Vorfilterung.',
        en: 'Structured communication channel with AI pre-filtering.',
      },
    },
    {
      num: 5,
      title: { de: 'Exposé-Erstellung', en: 'Listing / Exposé creation' },
      today: {
        de: 'Extern ausgelagert, teuer und zeitaufwändig.',
        en: 'Outsourced externally, expensive and time-consuming.',
      },
      potential: {
        de: 'Inhouse per KI-Tool möglich.',
        en: 'Possible in-house with AI tooling.',
      },
    },
    {
      num: 6,
      title: { de: 'Käufer-Akquise', en: 'Buyer acquisition' },
      today: {
        de: 'Warten auf eingehende Anfragen.',
        en: 'Waiting for incoming inquiries.',
      },
      potential: {
        de: 'Systematische Interessenten-Identifikation.',
        en: 'Systematic prospect identification.',
      },
    },
    {
      num: 7,
      title: { de: 'Marktberatung, Tool-Empfehlungen', en: 'Market advisory, tool recommendations' },
      today: {
        de: 'Unklarer Überblick über verfügbare Immobilienbewertungs-Lösungen.',
        en: 'Unclear overview of available property valuation tools.',
      },
      potential: {
        de: 'Kuratierte Tool-Empfehlungen mit aktuellem Stand.',
        en: 'Curated tool recommendations, kept current.',
      },
    },
  ],
  insight: {
    de: 'Der größte Hebel in Hausverwaltungen ist nicht die Exposé-Erstellung, sondern der Schadensmeldungs-Workflow. Vier Schritte, jeden Tag, in jeder Hausverwaltung.',
    en: 'The biggest lever in property management is not listing creation, it is the damage report workflow. Four steps, every day, in every property management firm.',
  },
  cta: {
    de: 'Ähnliches Prozess-Profil bei Ihnen? Erstgespräch buchen.',
    en: 'Similar process profile in your firm? Book an intro call.',
  },
  disclaimer: {
    de: 'Referenz anonymisiert. Kundenname auf Anfrage verfügbar nach schriftlicher Freigabe.',
    en: 'Reference anonymised. Client name available on request with written consent.',
  },
};
