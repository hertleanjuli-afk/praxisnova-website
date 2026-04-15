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
    highlight: '3 laufende Piloten 2026',
    useCases: [
      { headline: 'Angebotserstellung automatisiert', detail: 'Materialkosten und Subunternehmer-Anfragen in unter 10 Minuten.' },
      { headline: 'Subunternehmer-Kommunikation', detail: 'Auftragsbestaetigung, Mahnungen, Statusupdates automatisch.' },
      { headline: 'Baudokumentation', detail: 'Tagesberichte, Fotos und Maengellisten KI-gestuetzt erfassen.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Subunternehmer', slug: 'subunternehmer',
    title: 'Subunternehmer',
    useCases: [
      { headline: 'Angebote auf Ausschreibungen', detail: 'In Minuten statt Stunden kalkuliert und versendet.' },
      { headline: 'Rechnungsstellung und Nachverfolgung', detail: 'Automatisiert nach Leistungsabschluss, inkl. Mahnwesen.' },
      { headline: 'Kommunikation mit GU', detail: 'Strukturiert, dokumentiert, jederzeit nachvollziehbar.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Handwerk', slug: 'elektro',
    title: 'Elektro',
    useCases: [
      { headline: 'Wartungsauftraege automatisch planen', detail: 'Planen und bestaetigen, inklusive Terminvorschlag an den Kunden.' },
      { headline: 'Materialbestellungen', detail: 'Bei Unterschreitung des Mindestbestands automatisch beim Haendler.' },
      { headline: 'Kundenanfragen qualifizieren', detail: 'Erste Qualifizierung und Termin direkt aus dem Gespraech.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Handwerk', slug: 'shk',
    title: 'Sanitaer, Heizung, Klima (SHK)',
    useCases: [
      { headline: 'Notdienst-Anfragen priorisieren', detail: 'Und Techniker nach Qualifikation und Naehe zuweisen.' },
      { headline: 'Wartungsvertraege verwalten', detail: 'Erinnerungen an Kunden 4 Wochen vor Faelligkeit mit Terminvorschlag.' },
      { headline: 'Angebote fuer Heizungsmodernisierung', detail: 'Automatisiert erstellt, inklusive Foerderdetails.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Handwerk', slug: 'maler',
    title: 'Maler und Beschichtung',
    useCases: [
      { headline: 'Besichtigungstermine', detail: 'Automatisch koordiniert, inklusive Anfahrts- und Parkhinweisen.' },
      { headline: 'Angebote mit Flaechenberechnung', detail: 'Flaeche, Materialkosten und Stundenaufwand direkt kalkuliert.' },
      { headline: 'Nachfass-Kommunikation', detail: 'Bei offenen Angeboten automatisch nach 3 und 7 Tagen.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Handwerk', slug: 'schreiner',
    title: 'Schreiner und Tischler',
    useCases: [
      { headline: 'Kundenauftraege erfassen', detail: 'Produktionsplanung automatisch aktualisieren und Kapazitaeten sperren.' },
      { headline: 'Lieferanten-Anfragen und Bestellungen', detail: 'Automatisiert, inkl. Preisvergleich und Lieferzeit-Check.' },
      { headline: 'Projektstatus-Updates', detail: 'An Kunden ohne manuelle E-Mails.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Bauelemente', slug: 'fenster',
    title: 'Fenster, Tueren, Fassaden',
    useCases: [
      { headline: 'Aufmass-Termine planen', detail: 'Und Kundendaten strukturiert erfassen fuer den Vor-Ort-Termin.' },
      { headline: 'Angebote mit Produktkonfigurator', detail: 'Automatisiert aus Aufmass zu Angebot mit Preis und Lieferzeit.' },
      { headline: 'Montage-Koordination', detail: 'Und Nachbetreuung mit Checkliste und Feedback-Erinnerung.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Planung', slug: 'architekten',
    title: 'Architekten und Planungsbueros',
    useCases: [
      { headline: 'Projektphasen dokumentieren', detail: 'Deadlines tracken und Warnungen bei Fristgefahr.' },
      { headline: 'Behoerdenanfragen', detail: 'Genehmigungs-Follow-ups automatisiert, keine Fristen mehr uebersehen.' },
      { headline: 'Kundenreporting', detail: 'Projektstatus automatisiert an Bauherren, weniger Rueckfragen.' },
    ],
  },
  {
    cluster: 'bau', tag: 'Energie', slug: 'energie',
    title: 'Energieberater und Solar',
    useCases: [
      { headline: 'Erstberatung, Foerderantrag, Angebot', detail: 'In unter 10 Minuten automatisiert, vom Erstkontakt bis zum PDF.' },
      { headline: 'BAFA und KfW-Antragsprozess', detail: 'Strukturiert und begleitet, keine verpassten Foerderfristen.' },
      { headline: 'Kundennachverfolgung', detail: 'Nach Erstberatung automatisiert, inkl. Follow-up-Sequenz.' },
    ],
  },
  // ── Cluster 2: Immobilien und Verwaltung ──
  {
    cluster: 'immo', tag: 'Immobilien', slug: 'makler',
    title: 'Immobilienmakler',
    highlight: 'Meistgebucht 2026',
    useCases: [
      { headline: 'Expose-Erstellung', detail: 'Aus Eckdaten in unter 5 Minuten, auf Niveau einer Premium-Agentur.' },
      { headline: 'Lead-Qualifizierung', detail: 'Automatische Erstantwort auf Anfragen, Priorisierung nach Kaufkraft.' },
      { headline: 'Besichtigungs-Koordination', detail: 'Nachfass-Sequenzen automatisiert, keine Kontakte gehen verloren.' },
    ],
  },
  {
    cluster: 'immo', tag: 'Verwaltung', slug: 'hausverwaltung',
    title: 'Hausverwaltung',
    useCases: [
      { headline: 'Mieteranfragen kategorisieren', detail: 'Und den zustaendigen Mitarbeiter direkt zuweisen.' },
      { headline: 'Handwerker-Beauftragung', detail: 'Bei Schadensmeldungen automatisiert mit passendem Gewerk.' },
      { headline: 'Nebenkostenabrechnungen', detail: 'Vorbereiten und versenden aus Buchhaltung und Zaehlerstaenden.' },
    ],
  },
  {
    cluster: 'immo', tag: 'Projekte', slug: 'bautraeger',
    title: 'Bautraeger und Projektentwickler',
    useCases: [
      { headline: 'Interessenten-Verwaltung', detail: 'Und Reservierungsprozess mit automatischer Statusverfolgung.' },
      { headline: 'Baustatus-Updates', detail: 'Automatisch an Kaeufer kommunizieren, weniger Anrufe.' },
      { headline: 'Dokumenten-Management', detail: 'Fuer Notartermine, alle Unterlagen zeitgerecht bereit.' },
    ],
  },
  {
    cluster: 'immo', tag: 'FM', slug: 'facility',
    title: 'Facility Management',
    useCases: [
      { headline: 'Wartungsanfragen automatisch priorisieren', detail: 'Zuweisen und bestaetigen mit SLA-Matching, Notfall zuerst.' },
      { headline: 'Reinigungsplaene', detail: 'Dienstleister-Koordination mit Schichtplan und Vertretungslogik.' },
      { headline: 'Vertragsmanagement', detail: 'Verlaengerungs-Erinnerungen rechtzeitig vor Kuendigungsfristen.' },
    ],
  },
  {
    cluster: 'immo', tag: 'Services', slug: 'reinigung',
    title: 'Reinigung und Hausmeisterservice',
    useCases: [
      { headline: 'Auftragsplanung und Routenoptimierung', detail: 'Effizienteste Route pro Tag, bis zu 2 Stunden Ersparnis pro Team.' },
      { headline: 'Kundenkommunikation', detail: 'Auftragsbestaetigung und automatische Info bei Verspaetung.' },
      { headline: 'Rechnungsstellung', detail: 'Automatisch nach Auftragsabschluss, inkl. Zahlungserinnerungen.' },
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
        <div style={{ marginTop: 24 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(232,71,42,0.08)', border: `1px solid rgba(232,71,42,0.2)`,
            color: CORAL, fontSize: 11, fontWeight: 600, padding: '6px 14px', borderRadius: 20,
            letterSpacing: '0.1em', textTransform: 'uppercase',
          }}>
            <span style={{ width: 5, height: 5, background: CORAL, borderRadius: '50%' }} />
            Verfuegbar in DE, AT, CH
          </span>
        </div>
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
