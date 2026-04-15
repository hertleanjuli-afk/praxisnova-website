'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { SITE_CONFIG } from '@/config/site';
import { trackClick, trackPageView, initTracking } from '@/lib/tracking';

const CORAL = '#E8472A';
const TEXT_PRIMARY = '#F0F0F5';
const TEXT_SECONDARY = '#A0A8C0';
const TEXT_MUTED = '#5A6380';
const BG = '#080C1A';
const BG_ELEVATED = '#0D1225';
const BG_CARD = '#0F1629';
const BORDER = '#1A2340';
const BORDER_HOVER = '#2A3660';

type Cluster = 'all' | 'bau' | 'immo';

interface Industry {
  cluster: 'bau' | 'immo';
  tag: string;
  title: string;
  slug: string;
  useCases: Array<{ headline: string; detail: string }>;
  highlight?: string;
}

const INDUSTRIES: Industry[] = [
  // ── Cluster 1: Bau und Handwerk ──
  {
    cluster: 'bau', tag: 'Generalunternehmer', slug: 'bau-gu',
    title: 'Bauunternehmen und GU',
    highlight: '3 laufende Piloten in 2026',
    useCases: [
      { headline: 'Subunternehmer-Koordination', detail: 'KI liest eingehende Anfragen, priorisiert nach Dringlichkeit und schickt passende Termine automatisch raus.' },
      { headline: 'Wochenbericht automatisch', detail: 'Aus Bautagebuch, Fotos und Zeitbuchungen entsteht jeden Freitag ein Statusbericht. Keine manuelle Zusammenfassung mehr.' },
      { headline: 'Maengelmanagement mit Eskalation', detail: 'KI ordnet jede Maengelmeldung dem richtigen Gewerk zu und eskaliert bei Ablauf der Frist automatisch.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Nachunternehmer', slug: 'subunternehmer',
    title: 'Subunternehmer',
    useCases: [
      { headline: 'Terminabstimmung mit GUs', detail: 'Die KI prueft Baufortschritt, Wetterlage und eigene Kapazitaeten und bestaetigt Termine in Minuten statt Tagen.' },
      { headline: 'Einzelrechnungen automatisch', detail: 'Nach jeder abgeschlossenen Leistung wird die Rechnung auf Basis von Aufmass und Tagesberichten generiert.' },
      { headline: 'Materialkoordination', detail: 'Lieferzeiten werden mit dem Baufortschritt abgeglichen, Engpaesse melden sich selbst.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Handwerk', slug: 'elektro',
    title: 'Elektro',
    useCases: [
      { headline: 'Angebot nach VDE-Standard in unter 10 Minuten', detail: 'Aus Kundeninfo und Foto der Installation wird ein vollstaendiges Angebot inkl. Normen-Referenz.' },
      { headline: 'Terminbestaetigung und Erinnerungen', detail: 'KI schickt 24h vor Termin eine Erinnerung mit Checklist, reduziert No-Shows um bis zu 40 Prozent.' },
      { headline: 'Stoermeldungen klassifizieren', detail: 'Priorisierung in Notfall, dringend, Routine direkt beim Eingang, automatische Terminvorschlaege.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Handwerk', slug: 'shk',
    title: 'Sanitaer, Heizung, Klima',
    useCases: [
      { headline: 'Notfall-Trias', detail: 'Jede eingehende Anfrage wird in Sekunden in Notfall, dringend oder Routine eingeordnet.' },
      { headline: 'Wartungsintervalle', detail: 'KI kennt den Turnus jeder Anlage, erinnert Kunden 4 Wochen vorher, schlaegt drei Termine zur Selbstbuchung vor.' },
      { headline: 'Foerderantrag Waermepumpe', detail: 'BAFA- und KfW-Foerderdaten automatisch vorbereitet, der Kunde bekommt das fertige Dokument zum Unterschreiben.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Handwerk', slug: 'maler',
    title: 'Maler und Beschichtung',
    useCases: [
      { headline: 'Angebot nach Quadratmetern', detail: 'Kunde schickt Fotos, KI berechnet Flaeche, Materialbedarf, Stundenaufwand. Angebot in 5 Minuten.' },
      { headline: 'Farbberatung als Chatbot', detail: 'Erste Beratung zu Farbpaletten und Oberflaechen vollautomatisch, persoenlicher Termin nur noch bei Bedarf.' },
      { headline: 'Nachkalkulation', detail: 'Automatischer Abgleich Plan vs. tatsaechlicher Materialverbrauch, Lerneffekt fuer die naechste Angebotskalkulation.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Handwerk', slug: 'schreiner',
    title: 'Schreiner und Tischler',
    useCases: [
      { headline: 'Konfigurator in Angebot ueberfuehren', detail: 'Online-Konfigurator-Eingaben werden direkt zu Angebot mit CAD-Vorschau und Preis.' },
      { headline: 'Zeichnungen annotieren', detail: 'KI prueft CAD-Zeichnungen auf Vollstaendigkeit und markiert fehlende Masse automatisch.' },
      { headline: 'Lieferterminplanung', detail: 'Aus Produktionsplan, Materialbestand und Werkstatt-Kapazitaet entsteht ein realistischer Liefertermin.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Bauelemente', slug: 'fenster',
    title: 'Fenster, Tueren, Fassaden',
    useCases: [
      { headline: 'Aufmass aus Foto', detail: 'Der Kunde schickt Fotos seiner Fensterfront, KI erstellt grobes Aufmass fuer ein Angebot noch vor dem Vor-Ort-Termin.' },
      { headline: 'Montage-Terminplanung', detail: 'Automatische Erinnerungen an Kunden und Montageteams mit Ankunftszeit, Vorbereitungsliste und Fotodokumentation.' },
      { headline: 'Energieeffizienz-Check', detail: 'U-Werte und Foerdermoeglichkeiten werden mit dem Angebot direkt mitgeliefert, als Verkaufsargument.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Planung', slug: 'architekten',
    title: 'Architekten und Planungsbueros',
    useCases: [
      { headline: 'Bauantrag-Vorpruefung', detail: 'KI prueft Vollstaendigkeit der Unterlagen gegen die Vorgaben der zustaendigen Bauaufsichtsbehoerde.' },
      { headline: 'Revisionen versionieren', detail: 'Jede Aenderung wird dokumentiert, Kunde sieht Vorher-Nachher-Ueberblick, keine E-Mail-Ketten mehr.' },
      { headline: 'Kostenschaetzung aus Flaeche und Gewerken', detail: 'Erste Kostenrichtung schon bei der Entwurfsskizze, nicht erst nach Ausfuehrungsplanung.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Energie', slug: 'energie',
    title: 'Energieberater und Solar',
    useCases: [
      { headline: 'Erstberatung, Foerderantrag, Angebot in unter 10 Minuten', detail: 'KI fuehrt das Gespraech, schlaegt Foerderprogramme vor, erstellt das Angebot als fertiges PDF.' },
      { headline: 'PV-Ertragsrechnung mit Standortdaten', detail: 'Dachausrichtung, Verschattung, Wetterdaten werden zu realistischer Ertragsprognose verknuepft.' },
      { headline: 'Foerdermittel matchen', detail: 'Aus Kundendaten werden passende Bundes-, Laender-, Kommunalfoerderungen automatisch zusammengestellt.' },
    ],
  },
  // ── Cluster 2: Immobilien und Verwaltung ──
  {
    cluster: 'immo', tag: 'Immobilien', slug: 'makler',
    title: 'Immobilienmakler',
    highlight: 'Meistgebucht 2026',
    useCases: [
      { headline: 'Expose-Erstellung in 10 Minuten', detail: 'Aus Objektdaten und Fotos entsteht ein Expose auf Niveau einer Premium-Agentur. Keine externen Texter mehr.' },
      { headline: 'Lead-Scoring aus ImmoScout24', detail: 'Eingehende Anfragen werden automatisch nach Kaufkraft und Ernsthaftigkeit priorisiert.' },
      { headline: 'Besichtigungen per Selbstbuchung', detail: 'Kunde waehlt Termin aus Ihrem Kalender, KI bestaetigt und versendet Adresse und Parkhinweise.' },
    ],
  },
  {
    cluster: 'immo', tag: 'Verwaltung', slug: 'hausverwaltung',
    title: 'Hausverwaltung',
    useCases: [
      { headline: 'Mieteingangs-Kontrolle', detail: 'Automatischer Abgleich Kontoauszug mit Sollmieten, bei Abweichung wird die Mahnung gleich vorbereitet.' },
      { headline: 'Schadensmeldungen zuweisen', detail: 'KI klassifiziert Schaden nach Gewerk und schickt die Meldung an den passenden Handwerker mit Terminvorschlag.' },
      { headline: 'Nebenkostenabrechnung vorbereiten', detail: 'Aus Buchhaltung, Zaehlerstaenden und Vertraegen wird der Abrechnungsentwurf erstellt, Sie pruefen und versenden.' },
    ],
  },
  {
    cluster: 'immo', tag: 'Projekte', slug: 'bautraeger',
    title: 'Bautraeger und Projektentwickler',
    useCases: [
      { headline: 'Kaufinteressenten-Qualifizierung', detail: 'Anfragen werden automatisch nach Finanzierungsreife, Zielgruppe und Dringlichkeit sortiert.' },
      { headline: 'Baubeschreibung automatisch', detail: 'Aus Planunterlagen entsteht die erforderliche Baubeschreibung nach MaBV, zuletzt geprueft von Ihrem Architekten.' },
      { headline: 'Notartermin-Koordination', detail: 'Verfuegbarkeiten aller Beteiligten werden verglichen, Einladung und Nachfassen komplett automatisch.' },
    ],
  },
  {
    cluster: 'immo', tag: 'FM', slug: 'facility',
    title: 'Facility Management',
    useCases: [
      { headline: 'Wartungsanfragen automatisch priorisieren, zuweisen und bestaetigen', detail: 'KI versteht den Inhalt und schickt die Anfrage an das passende Team mit SLA-Zuordnung.' },
      { headline: 'Ticket-Klassifizierung nach Dringlichkeit', detail: 'Notfall, SLA-kritisch, Routine werden direkt eingeordnet, Eskalation erfolgt ohne Wartezeiten.' },
      { headline: 'Monatsreports fuer Eigentuemer', detail: 'Jedes Objekt bekommt automatisch einen Monatsbericht mit Tickets, Wartungen und offenen Punkten.' },
    ],
  },
  {
    cluster: 'immo', tag: 'Services', slug: 'reinigung',
    title: 'Reinigung und Hausmeisterservice',
    useCases: [
      { headline: 'Einsatzplanung und Routenoptimierung', detail: 'KI plant die effizienteste Route, beruecksichtigt Verkehr und Prioritaeten, spart bis zu 2 Stunden pro Team pro Tag.' },
      { headline: 'Kundenkommunikation bei Verspaetung', detail: 'Wenn ein Einsatz sich verzoegert, wird der Kunde automatisch informiert, bevor er anruft.' },
      { headline: 'Qualitaetskontrolle per Foto', detail: 'KI prueft Einsatzfotos gegen Checkliste, Defizite werden erkannt bevor der Kunde reklamiert.' },
    ],
  },
];

function ArrowRight({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="2" y1="7" x2="12" y2="7" /><polyline points="8,3 12,7 8,11" />
    </svg>
  );
}

function PlusIcon({ rotated }: { rotated: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
      style={{ transform: rotated ? 'rotate(45deg)' : 'none', transition: 'transform 0.3s ease' }}>
      <path d="M7 3v8M3 7h8" stroke={CORAL} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function KIAutomatisierungPage() {
  const [filter, setFilter] = useState<Cluster>('all');
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  useEffect(() => {
    initTracking();
    trackPageView();
    // Auto-expand first card of each cluster on load
    const firstBau = INDUSTRIES.find(i => i.cluster === 'bau')?.slug;
    const firstImmo = INDUSTRIES.find(i => i.cluster === 'immo')?.slug;
    setExpanded(new Set([firstBau!, firstImmo!]));
    // Honor hash (#bau or #immo) to preset filter
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '');
      if (hash === 'bau' || hash === 'immo') setFilter(hash as Cluster);
    }
  }, []);

  const toggleExpand = (slug: string) => {
    setExpanded(prev => {
      const next = new Set(prev);
      if (next.has(slug)) next.delete(slug);
      else next.add(slug);
      return next;
    });
  };

  const visibleIndustries = INDUSTRIES.filter(i => filter === 'all' || i.cluster === filter);
  const bauCount = INDUSTRIES.filter(i => i.cluster === 'bau').length;
  const immoCount = INDUSTRIES.filter(i => i.cluster === 'immo').length;

  return (
    <main style={{ background: BG, color: TEXT_PRIMARY, minHeight: '100vh' }}>
      <Nav />

      {/* Hero */}
      <section style={{ padding: '80px 32px 40px', textAlign: 'center', maxWidth: 1000, margin: '0 auto' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(232,71,42,0.08)', border: `1px solid rgba(232,71,42,0.2)`,
          color: CORAL, fontSize: 12, fontWeight: 600, padding: '6px 14px', borderRadius: 20,
          textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 24,
        }}>
          <span style={{ width: 5, height: 5, background: CORAL, borderRadius: '50%' }} />
          14 Branchen. 1 Plattform. DACH-fokussiert.
        </div>
        <h1 style={{ fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 700, lineHeight: 1.08, letterSpacing: '-0.03em', marginBottom: 20, color: TEXT_PRIMARY }}>
          <span>Was automatisieren wir </span>
          <span style={{ color: CORAL, fontStyle: 'italic', fontWeight: 600 }}>in Ihrer Branche?</span>
        </h1>
        <p style={{ fontSize: 'clamp(16px, 1.6vw, 19px)', color: TEXT_SECONDARY, maxWidth: 700, margin: '0 auto', lineHeight: 1.7 }}>
          Kein generisches KI-Marketing. Wir zeigen Ihnen konkret, welche wiederkehrenden
          Prozesse Ihres Betriebs KI heute abnehmen kann. Mit Beispielen aus der Praxis von
          Handwerk, Bau und Immobilienverwaltung in DACH.
        </p>
      </section>

      {/* Cluster Tabs */}
      <section style={{ padding: '24px 32px', display: 'flex', justifyContent: 'center' }}>
        <div style={{
          display: 'inline-flex', gap: 6, padding: 6,
          background: BG_ELEVATED, border: `1px solid ${BORDER}`, borderRadius: 14,
          flexWrap: 'wrap',
        }}>
          {[
            { id: 'all' as Cluster, label: 'Alle Branchen', count: INDUSTRIES.length },
            { id: 'bau' as Cluster, label: 'Bau und Handwerk', count: bauCount },
            { id: 'immo' as Cluster, label: 'Immobilien und Verwaltung', count: immoCount },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => {
                setFilter(tab.id);
                if (typeof window !== 'undefined') {
                  if (tab.id === 'all') history.replaceState(null, '', '/ki-automatisierung');
                  else history.replaceState(null, '', `/ki-automatisierung#${tab.id}`);
                }
              }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: filter === tab.id ? CORAL : 'transparent',
                color: filter === tab.id ? '#fff' : TEXT_SECONDARY,
                border: 'none', padding: '10px 18px', borderRadius: 10,
                fontSize: 14, fontWeight: 500, cursor: 'pointer',
                transition: 'all 0.25s ease', letterSpacing: '-0.01em',
                fontFamily: 'inherit',
              }}
            >
              {tab.label}
              <span style={{
                fontSize: 11, padding: '2px 7px', borderRadius: 10,
                background: filter === tab.id ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)',
                fontFamily: 'monospace',
              }}>{tab.count}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section style={{ padding: '20px 32px 60px', maxWidth: 1280, margin: '0 auto' }}>
        {(filter === 'all' || filter === 'bau') && (
          <div id="bau" style={{ marginBottom: 48 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20, padding: '0 4px' }}>
              <span style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: TEXT_MUTED, fontFamily: 'monospace' }}>
                Cluster 01 / Bau und Handwerk
              </span>
              <span style={{ flex: 1, height: 1, background: `linear-gradient(to right, ${BORDER}, transparent)` }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20, alignItems: 'start' }}>
              {INDUSTRIES.filter(i => i.cluster === 'bau').map(industry => (
                <IndustryCard
                  key={industry.slug}
                  industry={industry}
                  expanded={expanded.has(industry.slug)}
                  onToggle={() => toggleExpand(industry.slug)}
                />
              ))}
            </div>
          </div>
        )}

        {(filter === 'all' || filter === 'immo') && (
          <div id="immo" style={{ marginBottom: 48 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20, padding: '0 4px' }}>
              <span style={{ fontSize: 11, letterSpacing: '0.12em', textTransform: 'uppercase', color: TEXT_MUTED, fontFamily: 'monospace' }}>
                Cluster 02 / Immobilien und Verwaltung
              </span>
              <span style={{ flex: 1, height: 1, background: `linear-gradient(to right, ${BORDER}, transparent)` }} />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: 20, alignItems: 'start' }}>
              {INDUSTRIES.filter(i => i.cluster === 'immo').map(industry => (
                <IndustryCard
                  key={industry.slug}
                  industry={industry}
                  expanded={expanded.has(industry.slug)}
                  onToggle={() => toggleExpand(industry.slug)}
                />
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Outro CTA */}
      <section style={{ padding: '80px 32px', textAlign: 'center', maxWidth: 720, margin: '0 auto' }}>
        <h2 style={{ fontSize: 'clamp(26px, 3.4vw, 38px)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.15, marginBottom: 20, color: TEXT_PRIMARY }}>
          <span>Nicht sicher, </span>
          <span style={{ color: CORAL, fontStyle: 'italic', fontWeight: 600 }}>wo Sie anfangen sollen?</span>
        </h2>
        <p style={{ fontSize: 16, color: TEXT_SECONDARY, marginBottom: 28, lineHeight: 1.7 }}>
          Buchen Sie 20 kostenlose Minuten mit uns. Wir schauen gemeinsam auf Ihre Prozesse und
          zeigen Ihnen, welcher Use Case den schnellsten Return bringt. Ohne Verkaufsdruck.
        </p>
        <a href={SITE_CONFIG.calendly} target="_blank" rel="noreferrer"
          onClick={() => trackClick('ki_auto_outro_cta', 'Erstgespraech buchen')}
          style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: CORAL, color: '#fff', padding: '14px 28px', borderRadius: 10,
            fontSize: 15, fontWeight: 700, textDecoration: 'none',
          }}>
          Erstgespraech buchen <ArrowRight />
        </a>
      </section>

      <Footer />
    </main>
  );
}

function IndustryCard({ industry, expanded, onToggle }: { industry: Industry; expanded: boolean; onToggle: () => void }) {
  return (
    <article
      onClick={(e) => {
        if ((e.target as HTMLElement).closest('a')) return;
        onToggle();
      }}
      style={{
        background: BG_CARD,
        border: `1px solid ${expanded ? 'rgba(232, 71, 42, 0.4)' : BORDER}`,
        borderRadius: 18,
        overflow: 'hidden',
        transition: 'border-color 0.3s ease, transform 0.3s ease',
        cursor: 'pointer',
        position: 'relative',
      }}
      onMouseEnter={(e) => { if (!expanded) e.currentTarget.style.borderColor = BORDER_HOVER; }}
      onMouseLeave={(e) => { if (!expanded) e.currentTarget.style.borderColor = BORDER; }}
    >
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: CORAL,
        transform: expanded ? 'scaleX(1)' : 'scaleX(0)',
        transformOrigin: 'left',
        transition: 'transform 0.4s ease',
      }} />

      <div style={{ padding: '26px 26px 20px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: CORAL, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: 6, fontWeight: 500, fontFamily: 'monospace' }}>
            {industry.tag}
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.2, letterSpacing: '-0.02em', color: TEXT_PRIMARY, marginBottom: 8 }}>
            {industry.title}
          </div>
          <div style={{ fontSize: 11, color: TEXT_MUTED, fontFamily: 'monospace' }}>
            {industry.useCases.length} Use Cases
          </div>
        </div>
        <div style={{
          width: 28, height: 28, flexShrink: 0, borderRadius: 8,
          background: 'rgba(232,71,42,0.08)', border: '1px solid rgba(232,71,42,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', color: CORAL,
        }}>
          <PlusIcon rotated={expanded} />
        </div>
      </div>

      <div style={{
        maxHeight: expanded ? 900 : 0,
        overflow: 'hidden',
        transition: 'max-height 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
      }}>
        <div style={{ padding: '6px 26px 26px' }}>
          {industry.useCases.map((uc, i) => (
            <div key={i} style={{
              padding: '14px 0',
              borderTop: `1px dashed ${BORDER}`,
              borderBottom: i === industry.useCases.length - 1 ? `1px dashed ${BORDER}` : 'none',
              display: 'flex', gap: 14, alignItems: 'flex-start',
            }}>
              <span style={{ flexShrink: 0, fontSize: 11, color: CORAL, paddingTop: 2, fontWeight: 500, letterSpacing: '0.05em', fontFamily: 'monospace' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <div style={{ fontSize: 14, lineHeight: 1.65, color: TEXT_SECONDARY }}>
                <strong style={{ color: TEXT_PRIMARY, fontWeight: 600 }}>{uc.headline}.</strong>{' '}
                {uc.detail}
              </div>
            </div>
          ))}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 20, flexWrap: 'wrap' }}>
            <a
              href={SITE_CONFIG.calendly}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => { e.stopPropagation(); trackClick(`ki_auto_${industry.slug}_cta`, 'Erstgespraech buchen'); }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                background: CORAL, color: '#fff', padding: '10px 18px', borderRadius: 8,
                fontSize: 13, fontWeight: 600, textDecoration: 'none', letterSpacing: '-0.01em',
              }}>
              Erstgespraech buchen <ArrowRight size={12} />
            </a>
            {industry.highlight && (
              <span style={{ fontSize: 12, color: TEXT_MUTED, fontFamily: 'monospace', letterSpacing: '0.03em' }}>
                {industry.highlight}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
