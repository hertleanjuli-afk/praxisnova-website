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

const ANGEBOTE = [
  {
    label: 'Kostenlos', title: 'KI-Potenzialrechner', price: '€0', priceNote: 'Online, in 2 Minuten',
    description: 'Finden Sie in 2 Minuten heraus, wie viel Zeit und Geld KI-Automatisierung in Ihrem Unternehmen sparen kann.',
    features: ['5 gezielte Fragen zu Ihren Prozessen', 'Sofortige Potenzialanalyse', 'Personalisierte Einsparungsschätzung', 'Kein Account nötig'],
    ctaText: 'Jetzt berechnen', ctaHref: '/potenzialrechner', ctaExternal: false, highlight: false,
  },
  {
    label: 'Einstieg', title: 'KI-QuickCheck', price: '€490', priceNote: 'einmalig, auf Rechnung',
    description: 'In 2 Stunden analysieren wir Ihre Prozesse und liefern einen konkreten Report mit ROI-Berechnung und Handlungsempfehlungen.',
    features: ['45-Minuten Remote-Interview', 'Personalisierter Audit-Report (8-12 Seiten)', 'Konkrete ROI-Berechnung: Stunden und Euro', 'Priorisierter Automatisierungs-Fahrplan', '15-Minuten Follow-up Call', 'Unter €500, keine Gremiumsfreigabe nötig'],
    ctaText: 'Quickcheck buchen', ctaHref: SITE_CONFIG.calendly, ctaExternal: true, highlight: true,
  },
  {
    label: 'Laufende Automatisierung', title: 'KI-Autopilot', price: 'ab €1.500/Mo', priceNote: 'keine Einrichtungsgebühr, 3 Mon. Minimum',
    description: 'Wir bauen, warten und optimieren Ihre KI-Automatisierungen kontinuierlich. Sie sehen jeden Monat, was es bringt.',
    features: ['Bis zu 3 neue Automatisierungen pro Monat', 'Monitoring und Wartung aller aktiven Automationen', 'Monatlicher ROI-Report', 'Priority Support (E-Mail + optional Slack)', 'Quartalsweise Strategie-Review (30 Min.)', 'DSGVO-konform, EU-Server'],
    ctaText: 'Erstgespräch buchen', ctaHref: SITE_CONFIG.calendly, ctaExternal: true, highlight: false,
  },
  {
    label: 'Team-Enablement', title: 'KI-Workshop Pro', price: '€4.900', priceNote: 'pro Unternehmen, Flatrate',
    description: '4-stündiger Workshop für bis zu 12 Personen. Ihr Team lernt, KI eigenständig im Alltag einzusetzen.',
    features: ['4 Stunden intensiv, online oder vor Ort', 'Bis 12 Teilnehmer', 'Maßgeschneiderte Übungen mit Ihren echten Prozessen', 'Branchenspezifische Prompt-Bibliothek', '30-Tage Follow-up Check-in'],
    ctaText: 'Workshop anfragen', ctaHref: SITE_CONFIG.calendly, ctaExternal: true, highlight: false,
  },
  {
    label: 'Vertiefung', title: 'KI-Workshop Deep-down', price: '€3.000', priceNote: 'pro Unternehmen, einmalig',
    description: 'Der Vertiefungs-Workshop für Teams, die den Basis-Workshop abgeschlossen haben und tiefer in KI-Automatisierung einsteigen wollen.',
    features: ['4 Stunden Vertiefung, Halbtagesformat', 'Maximal 8 Personen', 'Branchenspezifische Use Cases', 'Eigene Workflows entwickeln', 'Individuelle Prompt-Bibliothek', '30 Tage E-Mail-Support'],
    ctaText: 'Workshop anfragen', ctaHref: SITE_CONFIG.calendly, ctaExternal: true, highlight: false,
  },
];

export default function LeistungenPage() {
  useEffect(() => { initTracking(); trackPageView(); }, []);

  return (
    <main style={{ background: BG, color: TEXT_PRIMARY, minHeight: '100vh' }}>
      <Nav />

      <section style={{ padding: '80px 32px 60px', textAlign: 'center' }}>
        <div style={{ fontSize: 12, color: CORAL, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 16 }}>Unsere Leistungen</div>
        <h1 style={{ fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 700, letterSpacing: '-0.03em', margin: '0 0 16px', color: TEXT_PRIMARY }}>
          Von der Analyse bis zur Vollautomatisierung
        </h1>
        <p style={{ fontSize: 18, color: TEXT_SECONDARY, lineHeight: 1.7, maxWidth: 600, margin: '0 auto' }}>
          Starten Sie klein, skalieren Sie wenn es passt. Kein Risiko, kein Lock-in.
        </p>
      </section>

      <section style={{ padding: '0 32px 100px' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
          {ANGEBOTE.map((pkg, i) => (
            <div key={i} style={{
              background: pkg.highlight ? BG_ELEVATED : BG,
              border: `1px solid ${pkg.highlight ? CORAL : BORDER}`,
              borderRadius: 16, padding: 36, position: 'relative',
              boxShadow: pkg.highlight ? '0 0 40px rgba(232,71,42,0.1)' : 'none',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 11, color: CORAL, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 6 }}>{pkg.label}</div>
                  <div style={{ fontSize: 24, fontWeight: 700, color: TEXT_PRIMARY, letterSpacing: '-0.02em' }}>{pkg.title}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 28, fontWeight: 700, color: TEXT_PRIMARY }}>{pkg.price}</div>
                  <div style={{ fontSize: 12, color: TEXT_MUTED }}>{pkg.priceNote}</div>
                </div>
              </div>

              <p style={{ fontSize: 15, color: TEXT_SECONDARY, lineHeight: 1.7, marginBottom: 20 }}>{pkg.description}</p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px 24px', marginBottom: 24 }} className="feature-grid-leistungen">
                {pkg.features.map((f, j) => (
                  <div key={j} style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                    <span style={{ flexShrink: 0, marginTop: 2 }}><CheckIcon /></span>
                    <span style={{ fontSize: 13, color: TEXT_SECONDARY, lineHeight: 1.6 }}>{f}</span>
                  </div>
                ))}
              </div>

              {pkg.ctaExternal ? (
                <a href={pkg.ctaHref} target="_blank" rel="noreferrer"
                  onClick={() => trackClick(`leistungen_${i}`, pkg.ctaText)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    background: pkg.highlight ? CORAL : 'transparent',
                    border: pkg.highlight ? 'none' : `1px solid ${BORDER}`,
                    color: pkg.highlight ? '#fff' : TEXT_SECONDARY,
                    padding: '12px 24px', borderRadius: 10, fontSize: 14, fontWeight: 600, textDecoration: 'none',
                  }}>
                  {pkg.ctaText} <ArrowRight />
                </a>
              ) : (
                <Link href={pkg.ctaHref}
                  onClick={() => trackClick(`leistungen_${i}`, pkg.ctaText)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6,
                    background: 'transparent', border: `1px solid ${BORDER}`, color: TEXT_SECONDARY,
                    padding: '12px 24px', borderRadius: 10, fontSize: 14, fontWeight: 600, textDecoration: 'none',
                  }}>
                  {pkg.ctaText} <ArrowRight />
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      <Footer />

      <style>{`
        @media (max-width: 768px) {
          .feature-grid-leistungen { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  );
}
