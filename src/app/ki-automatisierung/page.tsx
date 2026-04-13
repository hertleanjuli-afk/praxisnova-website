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

const USE_CASES = [
  {
    branche: 'Immobilienwirtschaft',
    icon: '🏠',
    examples: [
      { task: 'Lead-Erfassung', before: 'Manuell aus ImmoScout24 kopieren', after: 'Automatischer Import ins CRM' },
      { task: 'Exposé-Erstellung', before: 'Extern ausgelagert, 2-3 Tage', after: 'KI-generiert in unter 10 Minuten' },
      { task: 'Mieteingang-Kontrolle', before: 'Excel-Abgleich jeden Monat', after: 'Automatischer Abgleich und Mahnversand' },
      { task: 'Besichtigungstermine', before: 'Manuelle Koordination per Telefon', after: 'Selbstbuchung mit Kalenderintegration' },
    ],
  },
  {
    branche: 'Handwerksbetriebe',
    icon: '🔧',
    examples: [
      { task: 'Anfragebestätigung', before: 'Kunden warten Stunden auf Antwort', after: 'Sofortige KI-Bestätigung in Sekunden' },
      { task: 'Angebotserstellung', before: '45 Minuten pro Angebot', after: 'Unter 10 Minuten mit KI-Vorlagen' },
      { task: 'Rechnungsstellung', before: 'Manuell, oft verspätet', after: 'Automatisch nach Auftragsabschluss (ZUGFeRD)' },
      { task: 'Bewertungsanfragen', before: 'Wird meistens vergessen', after: 'Automatische Google-Bewertungsanfrage' },
    ],
  },
  {
    branche: 'Bauunternehmen',
    icon: '🏗️',
    examples: [
      { task: 'Wochenbericht', before: '2-3 Stunden Zusammenfassung', after: 'Automatisch aus Projektdaten generiert' },
      { task: 'Mängelmanagement', before: 'E-Mail-Chaos ohne Eskalation', after: 'Strukturiert mit automatischer Eskalation' },
      { task: 'Subunternehmer-Koordination', before: 'Jede Rückfrage über den Bauleiter', after: 'Direkte KI-gestützte Kommunikation' },
      { task: 'Übergabedokumentation', before: 'Tagelange manuelle Zusammenstellung', after: 'Automatisch generiert bei Projektabschluss' },
    ],
  },
];

export default function KIAutomatisierungPage() {
  useEffect(() => { initTracking(); trackPageView(); }, []);

  return (
    <main style={{ background: BG, color: TEXT_PRIMARY, minHeight: '100vh' }}>
      <Nav />

      {/* Hero */}
      <section style={{ padding: '80px 32px 60px', textAlign: 'center' }}>
        <div style={{ fontSize: 12, color: CORAL, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 16 }}>KI-Automatisierung</div>
        <h1 style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 700, letterSpacing: '-0.03em', margin: '0 0 16px', color: TEXT_PRIMARY }}>
          Was bedeutet KI-Automatisierung für Ihren Betrieb?
        </h1>
        <p style={{ fontSize: 18, color: TEXT_SECONDARY, lineHeight: 1.7, maxWidth: 640, margin: '0 auto' }}>
          KI-Automatisierung ersetzt manuelle, wiederkehrende Aufgaben durch intelligente Systeme. Sie sparen Zeit, reduzieren Fehler und können sich auf wertschöpfende Arbeit konzentrieren.
        </p>
      </section>

      {/* Wie es funktioniert */}
      <section style={{ padding: '0 32px 80px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <h2 style={{ fontSize: 28, fontWeight: 700, color: TEXT_PRIMARY, marginBottom: 32, textAlign: 'center', letterSpacing: '-0.02em' }}>So funktioniert es</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="three-col-auto">
            {[
              { step: '1', title: 'Analyse', desc: 'Wir analysieren Ihre Prozesse und identifizieren die größten Zeitfresser.' },
              { step: '2', title: 'Automatisierung', desc: 'Wir bauen maßgeschneiderte KI-Lösungen für Ihre konkreten Abläufe.' },
              { step: '3', title: 'Optimierung', desc: 'Wir überwachen, messen und verbessern die Automatisierungen laufend.' },
            ].map((item, i) => (
              <div key={i} style={{ background: BG_CARD, border: `1px solid ${BORDER}`, borderRadius: 14, padding: 28, textAlign: 'center' }}>
                <div style={{ fontSize: 32, fontWeight: 700, color: CORAL, marginBottom: 12 }}>{item.step}</div>
                <div style={{ fontSize: 18, fontWeight: 600, color: TEXT_PRIMARY, marginBottom: 8 }}>{item.title}</div>
                <p style={{ fontSize: 14, color: TEXT_SECONDARY, lineHeight: 1.7, margin: 0 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases nach Branche */}
      {USE_CASES.map((branche, bi) => (
        <section key={bi} style={{ padding: '60px 32px', background: bi % 2 === 0 ? BG_ELEVATED : BG }}>
          <div style={{ maxWidth: 900, margin: '0 auto' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
              <span style={{ fontSize: 32 }}>{branche.icon}</span>
              <h2 style={{ fontSize: 28, fontWeight: 700, color: TEXT_PRIMARY, letterSpacing: '-0.02em', margin: 0 }}>{branche.branche}</h2>
            </div>

            <div style={{ display: 'grid', gap: 12 }}>
              {/* Header */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, padding: '0 16px' }} className="use-case-grid">
                <div style={{ fontSize: 12, fontWeight: 600, color: TEXT_MUTED, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Aufgabe</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: TEXT_MUTED, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Vorher</div>
                <div style={{ fontSize: 12, fontWeight: 600, color: TEXT_MUTED, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Mit KI</div>
              </div>
              {branche.examples.map((ex, j) => (
                <div key={j} style={{
                  display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16,
                  background: BG_CARD, border: `1px solid ${BORDER}`, borderRadius: 10, padding: 16,
                }} className="use-case-grid">
                  <div style={{ fontSize: 14, fontWeight: 600, color: TEXT_PRIMARY }}>{ex.task}</div>
                  <div style={{ fontSize: 13, color: TEXT_MUTED, lineHeight: 1.6 }}>{ex.before}</div>
                  <div style={{ fontSize: 13, color: CORAL, fontWeight: 500, lineHeight: 1.6 }}>{ex.after}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* KI-Autopilot Pricing */}
      <section style={{ padding: '80px 32px', background: BG }}>
        <div style={{ maxWidth: 700, margin: '0 auto' }}>
          <div style={{
            background: BG_CARD, border: `1px solid rgba(232,71,42,0.25)`, borderRadius: 16,
            padding: 'clamp(32px, 5vw, 48px)', position: 'relative',
            boxShadow: '0 0 40px rgba(232,71,42,0.06)',
          }}>
            <div style={{
              position: 'absolute', top: -1, left: '50%', transform: 'translateX(-50%)',
              background: CORAL, color: '#fff', fontSize: 10, fontWeight: 700,
              padding: '5px 16px', borderRadius: '0 0 8px 8px', letterSpacing: '0.06em',
            }}>
              LAUFENDE AUTOMATISIERUNG
            </div>

            <div style={{ textAlign: 'center', marginBottom: 32, marginTop: 8 }}>
              <h2 style={{ fontSize: 28, fontWeight: 700, color: TEXT_PRIMARY, margin: '0 0 8px' }}>KI-Autopilot</h2>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                <span style={{ fontSize: 32, fontWeight: 700, color: TEXT_PRIMARY }}>ab 1.500 EUR/Mo</span>
                <span style={{ fontSize: 13, color: TEXT_MUTED }}>keine Einrichtungsgebühr, 3 Mon. Minimum</span>
              </div>
              <p style={{ fontSize: 15, color: TEXT_SECONDARY, lineHeight: 1.7, marginTop: 16 }}>
                Wir bauen, warten und optimieren Ihre KI-Automatisierungen kontinuierlich. Sie sehen jeden Monat, was es bringt.
              </p>
            </div>

            <div style={{ marginBottom: 32 }}>
              {[
                'Bis zu 3 neue Automatisierungen pro Monat',
                'Monitoring und Wartung aller aktiven Automationen',
                'Monatlicher ROI-Report',
                'Priority Support (E-Mail + optional Slack)',
                'Quartalsweise Strategie-Review (30 Min.)',
                'DSGVO-konform, EU-Server',
              ].map((f, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 12 }}>
                  <span style={{ flexShrink: 0, marginTop: 2 }}><CheckIcon /></span>
                  <span style={{ fontSize: 14, color: TEXT_SECONDARY, lineHeight: 1.6 }}>{f}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href={SITE_CONFIG.calendly} target="_blank" rel="noreferrer"
                onClick={() => trackClick('ki_auto_autopilot_cta', 'Erstgespräch buchen')}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  background: CORAL, color: '#fff', padding: '13px 24px', borderRadius: 10,
                  fontSize: 15, fontWeight: 700, textDecoration: 'none',
                }}>
                Erstgespräch buchen <ArrowRight />
              </a>
              <a href="mailto:hertle.anjuli@praxisnovaai.com?subject=Frage%20zum%20KI-Autopilot"
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  background: 'transparent', color: TEXT_SECONDARY, padding: '13px 24px', borderRadius: 10,
                  fontSize: 15, fontWeight: 600, textDecoration: 'none', border: `1px solid ${BORDER}`,
                }}>
                Fragen stellen
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 32px', textAlign: 'center' }}>
        <h2 style={{ fontSize: 'clamp(24px, 3vw, 32px)', fontWeight: 700, color: TEXT_PRIMARY, margin: '0 0 16px' }}>
          Bereit für den ersten Schritt?
        </h2>
        <p style={{ fontSize: 17, color: TEXT_SECONDARY, margin: '0 0 32px', lineHeight: 1.7 }}>
          Starten Sie mit dem kostenlosen Potenzialrechner oder buchen Sie direkt Ihren KI-Quickcheck.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={SITE_CONFIG.calendly} target="_blank" rel="noreferrer"
            onClick={() => trackClick('ki_auto_cta', 'KI-Quickcheck buchen')}
            style={{
              background: CORAL, color: '#fff', padding: '14px 28px', borderRadius: 10,
              fontSize: 15, fontWeight: 700, textDecoration: 'none',
            }}>
            KI-Quickcheck buchen <ArrowRight />
          </a>
          <Link href="/potenzialrechner"
            style={{
              background: 'transparent', color: TEXT_SECONDARY, padding: '14px 28px', borderRadius: 10,
              fontSize: 15, fontWeight: 600, textDecoration: 'none', border: `1px solid ${BORDER}`,
            }}>
            Kostenloser Potenzialrechner →
          </Link>
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .three-col-auto { grid-template-columns: 1fr !important; }
          .use-case-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
