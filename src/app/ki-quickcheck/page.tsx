'use client';

import { useEffect } from 'react';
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

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={CORAL} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3,8 7,12 13,4" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="2" y1="7" x2="12" y2="7" /><polyline points="8,3 12,7 8,11" />
    </svg>
  );
}

const FEATURES = [
  {
    title: '60 Min. Deep-Dive-Interview',
    desc: 'Wir sprechen mit Ihnen ueber Ihre aktuellen Prozesse, Schmerzpunkte und Ziele. Strukturiert, ohne Fragebogen.',
  },
  {
    title: 'Prozess-Analyse nach Branche',
    desc: 'Wir pruefen konkret welche Ihrer Prozesse sich mit KI automatisieren lassen und welchen ROI das realistisch bringt.',
  },
  {
    title: 'KI-Roadmap (8-12 Seiten)',
    desc: 'Ihre persoenliche Roadmap mit Prioritaeten, Aufwand, Nutzen und einem klaren Fahrplan fuer die naechsten 6 Monate.',
  },
  {
    title: '3 priorisierte Empfehlungen',
    desc: 'Konkret: Welche 3 Automatisierungen sollten Sie zuerst angehen, was bringen sie, was kosten sie.',
  },
  {
    title: '45 Min. Ergebnis-Workshop',
    desc: 'Wir gehen die Roadmap gemeinsam durch. Sie koennen Fragen stellen, Annahmen hinterfragen und Entscheidungen treffen.',
  },
  {
    title: 'Branchen-Benchmarks inklusive',
    desc: 'Wir vergleichen Ihre Prozesse mit anderen Betrieben Ihrer Groesse in DACH. Keine generischen Zahlen.',
  },
];

const TARGET_GROUPS = [
  'Handwerksbetriebe (5-50 MA)',
  'Bauunternehmen und Subunternehmer',
  'Immobilienmakler und Hausverwaltungen',
  'Facility Management',
  'Energieberater und Solarinstallateure',
];

const PROCESS_STEPS = [
  { step: '1', title: 'Buchung', desc: 'Sie buchen einen Termin ueber unseren Kalender. Rechnung vor dem Interview.' },
  { step: '2', title: 'Deep-Dive Interview', desc: '60 Minuten strukturiertes Gespraech ueber Ihre Prozesse und Ziele.' },
  { step: '3', title: 'Analyse-Phase', desc: 'Wir erstellen Ihre Roadmap. Dauert 7-10 Arbeitstage.' },
  { step: '4', title: 'Ergebnis-Workshop', desc: '45 Minuten gemeinsame Durchsicht. Danach haben Sie einen klaren Plan.' },
];

export default function KIQuickcheckPage() {
  useEffect(() => { initTracking(); trackPageView(); }, []);

  return (
    <main style={{ background: BG, color: TEXT_PRIMARY, minHeight: '100vh' }}>
      <Nav />

      {/* Hero */}
      <section style={{ padding: '80px 32px 60px', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(232,71,42,0.1)', border: `1px solid rgba(232,71,42,0.2)`,
          color: CORAL, fontSize: 12, fontWeight: 700, padding: '6px 16px', borderRadius: 20,
          textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 20,
        }}>
          Einstieg
        </div>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 700, letterSpacing: '-0.03em', margin: '0 0 16px', color: TEXT_PRIMARY, maxWidth: 900, marginInline: 'auto' }}>
          KI-QuickCheck. Ihr persoenlicher KI-Fahrplan in 2 Wochen.
        </h1>
        <p style={{ fontSize: 17, color: TEXT_SECONDARY, lineHeight: 1.7, maxWidth: 640, margin: '0 auto 32px' }}>
          Kein Workshop-Theater. Kein 100-Seiten-Report. Ein 60-Minuten-Interview, eine klare Roadmap,
          3 konkrete Automatisierungen die Ihr Betrieb sofort umsetzen kann.
        </p>

        <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: 10, marginBottom: 24, flexWrap: 'wrap', justifyContent: 'center' }}>
          <span style={{ fontSize: 42, fontWeight: 700, color: TEXT_PRIMARY, letterSpacing: '-0.02em' }}>€490</span>
          <span style={{ fontSize: 14, color: TEXT_MUTED }}>einmalig, auf Rechnung</span>
        </div>

        <div>
          <a href={SITE_CONFIG.calendly} target="_blank" rel="noreferrer"
            onClick={() => trackClick('quickcheck_hero_cta', 'QuickCheck buchen')}
            data-track-id="quickcheck_hero_cta"
            data-track-text="QuickCheck buchen"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: CORAL, color: '#fff', padding: '14px 32px', borderRadius: 10,
              fontSize: 16, fontWeight: 700, textDecoration: 'none',
            }}>
            QuickCheck buchen <ArrowRight />
          </a>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '40px 32px 80px', background: BG_ELEVATED }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 700, color: TEXT_PRIMARY, marginBottom: 40, textAlign: 'center', letterSpacing: '-0.02em' }}>
            Das bekommen Sie
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
            {FEATURES.map((f, i) => (
              <div key={i} style={{ background: BG_CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 24 }}>
                <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10 }}>
                  <span style={{ flexShrink: 0, marginTop: 3 }}><CheckIcon /></span>
                  <h3 style={{ fontSize: 16, fontWeight: 600, color: TEXT_PRIMARY, margin: 0, letterSpacing: '-0.01em' }}>{f.title}</h3>
                </div>
                <p style={{ fontSize: 14, color: TEXT_SECONDARY, lineHeight: 1.7, margin: 0 }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fuer wen */}
      <section style={{ padding: '60px 32px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 700, color: TEXT_PRIMARY, marginBottom: 24, letterSpacing: '-0.02em' }}>
            Fuer wen ist der QuickCheck?
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginBottom: 24 }}>
            {TARGET_GROUPS.map((g, i) => (
              <span key={i} style={{
                background: BG_CARD, border: `1px solid ${BORDER}`, color: TEXT_SECONDARY,
                padding: '8px 16px', borderRadius: 20, fontSize: 13,
              }}>{g}</span>
            ))}
          </div>
          <p style={{ color: TEXT_MUTED, fontSize: 14, lineHeight: 1.7 }}>
            Wir sind spezialisiert auf die Bau- und Immobilienwirtschaft im DACH-Raum.
            Unsere Benchmarks und Use Cases kommen aus dieser Branche, nicht aus generischen KI-Studien.
          </p>
        </div>
      </section>

      {/* Ablauf */}
      <section style={{ padding: '60px 32px', background: BG_ELEVATED }}>
        <div style={{ maxWidth: 1000, margin: '0 auto' }}>
          <h2 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 700, color: TEXT_PRIMARY, marginBottom: 40, textAlign: 'center', letterSpacing: '-0.02em' }}>
            So laeuft der QuickCheck ab
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>
            {PROCESS_STEPS.map((p, i) => (
              <div key={i} style={{ background: BG_CARD, border: `1px solid ${BORDER}`, borderRadius: 12, padding: 24, textAlign: 'center' }}>
                <div style={{ fontSize: 28, fontWeight: 700, color: CORAL, marginBottom: 10 }}>{p.step}</div>
                <h3 style={{ fontSize: 16, fontWeight: 600, color: TEXT_PRIMARY, margin: '0 0 8px' }}>{p.title}</h3>
                <p style={{ fontSize: 13, color: TEXT_SECONDARY, lineHeight: 1.6, margin: 0 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ padding: '80px 32px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(22px, 3vw, 32px)', fontWeight: 700, color: TEXT_PRIMARY, margin: '0 0 16px' }}>
          Bereit fuer Ihre KI-Roadmap?
        </h2>
        <p style={{ fontSize: 16, color: TEXT_SECONDARY, margin: '0 0 24px', lineHeight: 1.7 }}>
          490 EUR einmalig. 2 Wochen Lieferzeit. 6 Monate klare Richtung.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={SITE_CONFIG.calendly} target="_blank" rel="noreferrer"
            onClick={() => trackClick('quickcheck_final_cta', 'QuickCheck buchen')}
            style={{
              background: CORAL, color: '#fff', padding: '14px 28px', borderRadius: 10,
              fontSize: 15, fontWeight: 700, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6,
            }}>
            QuickCheck buchen <ArrowRight />
          </a>
          <Link href="/potenzialrechner"
            style={{
              background: 'transparent', color: TEXT_SECONDARY, padding: '14px 28px', borderRadius: 10,
              fontSize: 15, fontWeight: 600, textDecoration: 'none', border: `1px solid ${BORDER}`,
            }}>
            Erst Potenzial berechnen →
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
