'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

/* ── Design Tokens ── */
const CORAL = '#E8472A';
const TEXT_PRIMARY = '#F0F0F5';
const TEXT_SECONDARY = '#A0A8C0';
const TEXT_MUTED = '#5A6380';
const BG = '#080C1A';
const BG_CARD = '#0F1629';
const BORDER = '#1A2340';
const BORDER_HOVER = '#2A3660';

/* ── Animation Helpers ── */
function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] }}>
      {children}
    </motion.div>
  );
}

/* ── Icons ── */
function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke={CORAL} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3,8 7,12 13,4" />
    </svg>
  );
}

/* ── Workshop Data ── */
const workshops = [
  {
    tag: 'TEAM-ENABLEMENT',
    tagHighlight: false,
    title: 'KI-Workshop Pro',
    price: '\u20AC4.900',
    priceDetail: 'pro Unternehmen, Flatrate',
    oldPrice: null,
    description: '4-st\u00FCndiger Workshop f\u00FCr bis zu 12 Personen. Ihr Team lernt, KI eigenst\u00E4ndig im Alltag einzusetzen.',
    features: [
      '4 Stunden intensiv, online oder vor Ort',
      'Bis 12 Teilnehmer',
      'Ma\u00DFgeschneiderte \u00DCbungen mit Ihren echten Prozessen',
      'Branchenspezifische Prompt-Bibliothek',
      '30-Tage Follow-up Check-in',
      'Ideal nach 2-3 Monaten KI-Nutzung',
    ],
    buttonText: 'Workshop anfragen',
    buttonHref: 'mailto:hertle.anjuli@praxisnovaai.com?subject=Anfrage%20KI-Workshop%20Pro',
    highlighted: false,
  },
  {
    tag: 'MEISTGEW\u00C4HLT',
    tagHighlight: true,
    title: 'Workshop-Paket: Basis + Vertiefung',
    price: '\u20AC7.500',
    priceDetail: null,
    oldPrice: '\u20AC7.900',
    description: 'Der komplette Weg: Basis-Workshop plus Deep-down in einem Paket. Ihr Team wird in zwei Schritten zum KI-Experten.',
    features: [
      'KI-Workshop Pro (\u20AC4.900)',
      'KI-Workshop Deep-down (\u20AC3.000)',
      '\u20AC400 Kombi-Rabatt',
      'Flexible Terminplanung',
      'Durchgehende Begleitung',
    ],
    buttonText: 'Paket anfragen',
    buttonHref: 'mailto:hertle.anjuli@praxisnovaai.com?subject=Anfrage%20Workshop-Paket',
    highlighted: true,
  },
  {
    tag: 'VERTIEFUNG',
    tagHighlight: false,
    title: 'KI-Workshop Deep-down',
    price: '\u20AC3.000',
    priceDetail: 'pro Unternehmen, einmalig',
    oldPrice: null,
    description: 'Der Vertiefungs-Workshop f\u00FCr Teams, die den Basis-Workshop abgeschlossen haben und tiefer in KI-Automatisierung einsteigen wollen.',
    features: [
      '4 Stunden Vertiefung, Halbtagesformat',
      'Maximal 8 Personen',
      'Branchenspezifische Use Cases',
      'Eigene Workflows entwickeln',
      'Individuelle Prompt-Bibliothek ausbauen',
    ],
    buttonText: 'Workshop anfragen',
    buttonHref: 'mailto:hertle.anjuli@praxisnovaai.com?subject=Anfrage%20KI-Workshop%20Deep-down',
    highlighted: false,
  },
];

/* ── Page ── */
export default function WorkshopsPage() {
  return (
    <main style={{ background: BG, color: TEXT_PRIMARY, minHeight: '100vh' }}>
      <Nav />

      {/* ── Global Grid Styles ── */}
      <style>{`
        .three-col {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
          align-items: stretch;
        }
        @media (max-width: 768px) {
          .three-col {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      {/* ── HERO ── */}
      <section style={{
        padding: 'clamp(80px, 12vh, 140px) 32px clamp(40px, 6vh, 80px)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Gradient glow */}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 70% 60% at 50% -10%, rgba(232,71,42,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: 840, margin: '0 auto', position: 'relative' }}>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{
              fontSize: 'clamp(34px, 5vw, 56px)',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-0.03em',
              margin: '0 0 20px',
            }}
          >
            Unsere <span style={{ color: CORAL }}>KI-Workshops</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            style={{
              fontSize: 'clamp(17px, 2vw, 20px)',
              color: TEXT_SECONDARY,
              margin: '0 auto',
              lineHeight: 1.7,
              maxWidth: 560,
            }}
          >
            W&auml;hlen Sie das Format, das zu Ihrem Team passt.
          </motion.p>
        </div>
      </section>

      {/* ── WORKSHOP CARDS ── */}
      <section style={{ maxWidth: 1180, margin: '0 auto', padding: '0 32px 80px' }}>
        <div className="three-col">
          {workshops.map((ws, i) => (
            <FadeUp key={ws.title} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -4, transition: { duration: 0.25 } }}
                style={{
                  background: BG_CARD,
                  border: ws.highlighted
                    ? `2px solid ${CORAL}`
                    : `1px solid ${BORDER}`,
                  borderRadius: 14,
                  padding: 32,
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s ease',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  ...(ws.highlighted
                    ? { boxShadow: `0 0 48px rgba(232,71,42,0.12), 0 0 16px rgba(232,71,42,0.06)` }
                    : {}),
                }}
                onMouseEnter={(e) => {
                  if (!ws.highlighted) (e.currentTarget as HTMLElement).style.borderColor = BORDER_HOVER;
                }}
                onMouseLeave={(e) => {
                  if (!ws.highlighted) (e.currentTarget as HTMLElement).style.borderColor = BORDER;
                }}
              >
                {/* Tag */}
                <div style={{ marginBottom: 16 }}>
                  {ws.tagHighlight ? (
                    <span style={{
                      display: 'inline-block',
                      background: CORAL,
                      color: '#fff',
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      padding: '5px 12px',
                      borderRadius: 6,
                      textTransform: 'uppercase',
                    }}>
                      {ws.tag}
                    </span>
                  ) : (
                    <span style={{
                      display: 'inline-block',
                      color: CORAL,
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                    }}>
                      {ws.tag}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 style={{
                  fontSize: 22,
                  fontWeight: 700,
                  lineHeight: 1.25,
                  margin: '0 0 16px',
                  color: TEXT_PRIMARY,
                }}>
                  {ws.title}
                </h3>

                {/* Price */}
                <div style={{ marginBottom: 16 }}>
                  <span style={{ fontSize: 36, fontWeight: 800, color: TEXT_PRIMARY, letterSpacing: '-0.02em' }}>
                    {ws.price}
                  </span>
                  {ws.oldPrice && (
                    <span style={{
                      fontSize: 16,
                      color: TEXT_MUTED,
                      textDecoration: 'line-through',
                      marginLeft: 12,
                    }}>
                      statt {ws.oldPrice}
                    </span>
                  )}
                  {ws.priceDetail && (
                    <div style={{ fontSize: 14, color: TEXT_MUTED, marginTop: 4 }}>
                      {ws.priceDetail}
                    </div>
                  )}
                </div>

                {/* Description */}
                <p style={{
                  fontSize: 15,
                  color: TEXT_SECONDARY,
                  lineHeight: 1.65,
                  margin: '0 0 24px',
                }}>
                  {ws.description}
                </p>

                {/* Features */}
                <ul style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '0 0 32px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  flex: 1,
                }}>
                  {ws.features.map((f) => (
                    <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 14, color: TEXT_SECONDARY, lineHeight: 1.5 }}>
                      <span style={{ flexShrink: 0, marginTop: 2 }}><CheckIcon /></span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <a
                  href={ws.buttonHref}
                  style={{
                    display: 'block',
                    textAlign: 'center',
                    padding: '14px 24px',
                    borderRadius: 10,
                    fontSize: 15,
                    fontWeight: 700,
                    textDecoration: 'none',
                    letterSpacing: '-0.01em',
                    transition: 'transform 0.2s, box-shadow 0.2s, opacity 0.2s',
                    ...(ws.highlighted
                      ? { background: CORAL, color: '#fff' }
                      : { background: 'transparent', color: TEXT_SECONDARY, border: `1px solid ${BORDER}` }),
                  }}
                  onMouseEnter={(e) => {
                    if (ws.highlighted) {
                      (e.currentTarget as HTMLElement).style.opacity = '0.9';
                    } else {
                      (e.currentTarget as HTMLElement).style.borderColor = BORDER_HOVER;
                      (e.currentTarget as HTMLElement).style.color = TEXT_PRIMARY;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (ws.highlighted) {
                      (e.currentTarget as HTMLElement).style.opacity = '1';
                    } else {
                      (e.currentTarget as HTMLElement).style.borderColor = BORDER;
                      (e.currentTarget as HTMLElement).style.color = TEXT_SECONDARY;
                    }
                  }}
                >
                  {ws.buttonText}
                </a>
              </motion.div>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── BOTTOM CTA ── */}
      <section style={{
        textAlign: 'center',
        padding: '60px 32px 100px',
      }}>
        <FadeUp>
          <h2 style={{
            fontSize: 'clamp(24px, 3.5vw, 36px)',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            margin: '0 0 24px',
            color: TEXT_PRIMARY,
          }}>
            Noch Fragen? <span style={{ color: CORAL }}>Schreiben Sie uns.</span>
          </h2>
          <a
            href="mailto:hertle.anjuli@praxisnovaai.com?subject=Frage%20zu%20Workshops"
            style={{
              display: 'inline-block',
              background: CORAL,
              color: '#fff',
              padding: '16px 36px',
              borderRadius: 10,
              fontSize: 16,
              fontWeight: 700,
              textDecoration: 'none',
              letterSpacing: '-0.01em',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
          >
            E-Mail senden
          </a>
        </FadeUp>
      </section>

      <Footer />
    </main>
  );
}
