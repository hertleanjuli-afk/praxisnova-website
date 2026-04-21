'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { SITE_CONFIG } from '@/config/site';
import { trackClick, trackPageView, initTracking } from '@/lib/tracking';
import { useLanguage, type Language } from '@/context/LanguageContext';
import { INDUSTRIES } from '@/config/industries';
import { WORK_FORMATS } from '@/data/work-formats';
import { hausverwaltungBW } from '@/data/case-studies/hausverwaltung-bw';

const CORAL = '#E8472A';
const TEXT_PRIMARY = '#F0F0F5';
const TEXT_SECONDARY = '#A0A8C0';
const TEXT_MUTED = '#5A6380';
const BG = '#080C1A';
const BG_ELEVATED = '#0D1225';
const BG_CARD = '#0F1629';
const BORDER = '#1A2340';
const BORDER_HOVER = '#2A3660';

const BAFA_BERATERBOERSE_GO_DIGITAL = 'https://www.bafa.de/DE/Wirtschaft/Beratung_Finanzierung/Go_Digital/go_digital_node.html';
const BAFA_BERATERBOERSE_UWM = 'https://www.bafa.de/DE/Wirtschaft/Beratung_Finanzierung/unternehmensWert_Mensch/unternehmenswert_mensch_node.html';
const ARBEITSAGENTUR_AZAV = 'https://www.arbeitsagentur.de/bildung/weiterbildung';

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.4, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ArrowRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="2" y1="7" x2="12" y2="7" />
      <polyline points="8,3 12,7 8,11" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 2h6v6" />
      <line x1="10" y1="2" x2="5" y2="7" />
      <path d="M10 7v3H2V2h3" />
    </svg>
  );
}

/* ── Hero Visual: Custom SVG, Gradient-Orb + Network-Pattern. Keine Stock-Illu. ── */
function HeroOrb() {
  return (
    <svg
      viewBox="0 0 400 400"
      role="img"
      aria-label="Abstrakte Darstellung eines Beratungs-Netzwerks"
      style={{ width: '100%', height: '100%', display: 'block' }}
    >
      <defs>
        <radialGradient id="pnv-orb-grad" cx="55%" cy="45%" r="55%">
          <stop offset="0%" stopColor={CORAL} stopOpacity="0.85" />
          <stop offset="40%" stopColor={CORAL} stopOpacity="0.25" />
          <stop offset="100%" stopColor={CORAL} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pnv-orb-edge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F0F0F5" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#F0F0F5" stopOpacity="0.0" />
        </linearGradient>
      </defs>
      <g>
        <circle cx="220" cy="180" r="150" fill="url(#pnv-orb-grad)" />
        <circle cx="220" cy="180" r="150" fill="none" stroke="url(#pnv-orb-edge)" strokeWidth="0.8" />
      </g>
      <g stroke={CORAL} strokeOpacity="0.35" strokeWidth="0.6" fill="none">
        <line x1="60" y1="80" x2="220" y2="180" />
        <line x1="360" y1="90" x2="220" y2="180" />
        <line x1="100" y1="300" x2="220" y2="180" />
        <line x1="340" y1="280" x2="220" y2="180" />
        <line x1="60" y1="200" x2="220" y2="180" />
        <line x1="250" y1="60" x2="220" y2="180" />
      </g>
      <g fill={CORAL}>
        <circle cx="60" cy="80" r="3.5" />
        <circle cx="360" cy="90" r="3" />
        <circle cx="100" cy="300" r="3" />
        <circle cx="340" cy="280" r="4" />
        <circle cx="60" cy="200" r="2.5" />
        <circle cx="250" cy="60" r="2.5" />
      </g>
      <g>
        <circle cx="220" cy="180" r="9" fill={CORAL} />
        <circle cx="220" cy="180" r="15" fill="none" stroke={CORAL} strokeOpacity="0.5" strokeWidth="1" />
        <circle cx="220" cy="180" r="26" fill="none" stroke={CORAL} strokeOpacity="0.2" strokeWidth="0.8" />
      </g>
    </svg>
  );
}

/* ── Work Format Icons (4 Formate, custom line art) ── */
function IconWorkshop() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke={CORAL} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13" cy="7" r="3" />
      <path d="M13 11v5" />
      <path d="M8 23a5 5 0 0 1 10 0" />
      <rect x="4" y="13" width="4" height="7" rx="1" />
      <rect x="18" y="13" width="4" height="7" rx="1" />
    </svg>
  );
}
function IconAudit() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke={CORAL} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="6" />
      <line x1="16" y1="16" x2="22" y2="22" />
      <line x1="8" y1="11" x2="14" y2="11" />
      <line x1="11" y1="8" x2="11" y2="14" />
    </svg>
  );
}
function IconDfy() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke={CORAL} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="13" cy="13" r="3" />
      <path d="M13 2v3" />
      <path d="M13 21v3" />
      <path d="M2 13h3" />
      <path d="M21 13h3" />
      <path d="M5.5 5.5l2.1 2.1" />
      <path d="M18.4 18.4l2.1 2.1" />
      <path d="M5.5 20.5l2.1-2.1" />
      <path d="M18.4 7.6l2.1-2.1" />
    </svg>
  );
}
function IconRetainer() {
  return (
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke={CORAL} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="6" width="20" height="17" rx="2" />
      <line x1="3" y1="11" x2="23" y2="11" />
      <line x1="8" y1="3" x2="8" y2="9" />
      <line x1="18" y1="3" x2="18" y2="9" />
      <circle cx="9" cy="16" r="1" fill={CORAL} stroke="none" />
      <circle cx="13" cy="16" r="1" fill={CORAL} stroke="none" />
      <circle cx="17" cy="16" r="1" fill={CORAL} stroke="none" />
    </svg>
  );
}

function renderWorkIcon(key: string) {
  switch (key) {
    case 'workshop': return <IconWorkshop />;
    case 'audit': return <IconAudit />;
    case 'dfy': return <IconDfy />;
    case 'retainer': return <IconRetainer />;
    default: return null;
  }
}

function WorkFormatCard({ index, title, body, linkLabel, href, iconKey }: {
  index: number;
  title: string;
  body: string;
  linkLabel: string;
  href: string;
  iconKey: string;
}) {
  return (
    <Link
      href={href}
      onClick={() => trackClick('work_format_card', title)}
      className="work-card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        padding: '28px 26px',
        background: BG_CARD,
        border: `1px solid ${BORDER}`,
        borderRadius: 14,
        textDecoration: 'none',
        color: TEXT_PRIMARY,
        position: 'relative',
      }}
    >
      <div style={{
        position: 'absolute',
        top: 18,
        right: 22,
        fontSize: 11,
        fontWeight: 600,
        color: TEXT_MUTED,
        letterSpacing: '0.12em',
      }}>
        0{index + 1}
      </div>
      <div>{renderWorkIcon(iconKey)}</div>
      <div style={{ fontSize: 19, fontWeight: 600, lineHeight: 1.25 }}>{title}</div>
      <div style={{ fontSize: 14, color: TEXT_SECONDARY, lineHeight: 1.65, flex: 1 }}>{body}</div>
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        color: CORAL,
        fontSize: 13,
        fontWeight: 500,
        marginTop: 4,
      }}>
        <span>{linkLabel}</span>
        <ArrowRight />
      </div>
    </Link>
  );
}

function IndustryPill({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      onClick={() => trackClick('industry_pill', label)}
      className="industry-pill"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '9px 16px',
        background: BG_CARD,
        border: `1px solid ${BORDER}`,
        borderRadius: 999,
        color: TEXT_SECONDARY,
        fontSize: 13,
        fontWeight: 500,
        textDecoration: 'none',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </Link>
  );
}

function FoerderCard({ title, body, linkLabel, linkHref }: { title: string; body: string; linkLabel: string; linkHref: string }) {
  return (
    <div style={{
      padding: 24,
      background: BG_CARD,
      border: `1px solid ${BORDER}`,
      borderRadius: 14,
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
    }}>
      <div style={{ fontSize: 16, fontWeight: 600, color: TEXT_PRIMARY }}>{title}</div>
      <div style={{ fontSize: 13, color: TEXT_SECONDARY, lineHeight: 1.7, flex: 1 }}>{body}</div>
      <a
        href={linkHref}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackClick('foerder_link_out', title)}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          color: CORAL,
          fontSize: 13,
          fontWeight: 500,
          textDecoration: 'none',
        }}
      >
        <span>{linkLabel}</span>
        <ExternalIcon />
      </a>
    </div>
  );
}

function FaqItem({ q, a }: { q: string; a: string }) {
  return (
    <details style={{
      borderTop: `1px solid ${BORDER}`,
      padding: '18px 0',
    }}>
      <summary style={{
        cursor: 'pointer',
        listStyle: 'none',
        fontSize: 16,
        fontWeight: 500,
        color: TEXT_PRIMARY,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 16,
      }}>
        <span>{q}</span>
        <span style={{ color: CORAL, flexShrink: 0 }}>+</span>
      </summary>
      <div style={{
        marginTop: 12,
        fontSize: 14,
        color: TEXT_SECONDARY,
        lineHeight: 1.75,
      }}>
        {a}
      </div>
    </details>
  );
}

function CaseStudyBlock({ language }: { language: Language }) {
  const { t } = useLanguage();
  const cs = hausverwaltungBW;
  return (
    <section className="section-pad" style={{ padding: '96px 32px', background: BG }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <FadeUp>
          <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>
            {cs.eyebrow[language]}
          </div>
          <h2 className="headline-underline casestudy-h2" style={{ fontSize: 32, fontWeight: 600, lineHeight: 1.22, margin: 0, marginBottom: 20, maxWidth: 900 }}>
            {cs.title[language]}
          </h2>
          <p style={{ fontSize: 16, color: TEXT_SECONDARY, lineHeight: 1.75, maxWidth: 840, marginBottom: 44 }}>
            {cs.lead[language]}
          </p>
        </FadeUp>

        <FadeUp delay={0.08}>
          <div className="cs-grid" style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: 28,
            alignItems: 'start',
          }}>
            {/* Daten-Box */}
            <div style={{
              padding: 24,
              background: BG_ELEVATED,
              border: `1px solid ${BORDER}`,
              borderRadius: 14,
              position: 'sticky',
              top: 96,
            }} className="cs-meta">
              <div style={{ fontSize: 11, fontWeight: 600, color: TEXT_MUTED, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
                {t('casestudy.kicker')}
              </div>
              <dl style={{ margin: 0, display: 'grid', gap: 12 }}>
                <div>
                  <dt style={{ fontSize: 11, color: TEXT_MUTED, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>{t('casestudy.meta.branche.label')}</dt>
                  <dd style={{ margin: 0, fontSize: 14, color: TEXT_PRIMARY }}>{cs.meta.branche[language]}</dd>
                </div>
                <div>
                  <dt style={{ fontSize: 11, color: TEXT_MUTED, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>{t('casestudy.meta.region.label')}</dt>
                  <dd style={{ margin: 0, fontSize: 14, color: TEXT_PRIMARY }}>{cs.meta.region[language]}</dd>
                </div>
                <div>
                  <dt style={{ fontSize: 11, color: TEXT_MUTED, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>{t('casestudy.meta.groesse.label')}</dt>
                  <dd style={{ margin: 0, fontSize: 14, color: TEXT_PRIMARY }}>{cs.meta.groesse[language]}</dd>
                </div>
                <div>
                  <dt style={{ fontSize: 11, color: TEXT_MUTED, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>{t('casestudy.meta.status.label')}</dt>
                  <dd style={{ margin: 0, fontSize: 14, color: TEXT_PRIMARY }}>{cs.meta.status[language]}</dd>
                </div>
                <div>
                  <dt style={{ fontSize: 11, color: TEXT_MUTED, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 3 }}>{t('casestudy.meta.datum.label')}</dt>
                  <dd style={{ margin: 0, fontSize: 14, color: TEXT_PRIMARY }}>{cs.meta.datum}</dd>
                </div>
              </dl>
            </div>

            {/* Inhalts-Box */}
            <div>
              <h3 style={{ fontSize: 20, fontWeight: 600, margin: 0, marginBottom: 20 }}>
                {t('casestudy.hebel.sectionTitle')}
              </h3>
              <ol style={{ margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: 14 }}>
                {cs.hebel.map((h) => (
                  <li
                    key={h.num}
                    style={{
                      padding: '18px 22px',
                      background: h.biggestLever ? `linear-gradient(135deg, ${BG_CARD} 0%, rgba(232,71,42,0.08) 100%)` : BG_CARD,
                      border: `1px solid ${h.biggestLever ? CORAL + '55' : BORDER}`,
                      borderRadius: 12,
                      position: 'relative',
                    }}
                  >
                    {h.biggestLever && (
                      <div style={{
                        position: 'absolute',
                        top: 18,
                        right: 22,
                        fontSize: 10,
                        fontWeight: 700,
                        color: CORAL,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                      }}>
                        {t('casestudy.hebel.biggest.badge')}
                      </div>
                    )}
                    <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 10 }}>
                      <span style={{ fontSize: 13, color: TEXT_MUTED, fontVariantNumeric: 'tabular-nums' }}>{String(h.num).padStart(2, '0')}</span>
                      <span style={{ fontSize: 16, fontWeight: 600, color: TEXT_PRIMARY }}>{h.title[language]}</span>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '6px 14px', fontSize: 13, color: TEXT_SECONDARY, lineHeight: 1.65 }}>
                      <span style={{ fontSize: 11, color: TEXT_MUTED, textTransform: 'uppercase', letterSpacing: '0.05em', paddingTop: 3 }}>{t('casestudy.hebel.today.label')}</span>
                      <span>{h.today[language]}</span>
                      <span style={{ fontSize: 11, color: CORAL, textTransform: 'uppercase', letterSpacing: '0.05em', paddingTop: 3 }}>{t('casestudy.hebel.potential.label')}</span>
                      <span>{h.potential[language]}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </FadeUp>

        <FadeUp delay={0.16}>
          <div style={{
            marginTop: 40,
            padding: '28px 32px',
            background: `linear-gradient(135deg, rgba(232,71,42,0.12) 0%, rgba(232,71,42,0.03) 100%)`,
            border: `1px solid ${CORAL}55`,
            borderRadius: 14,
            fontSize: 18,
            lineHeight: 1.5,
            fontWeight: 500,
            color: TEXT_PRIMARY,
          }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: CORAL, letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: 10 }}>
              {t('casestudy.insight.label')}
            </div>
            {cs.insight[language]}
          </div>
        </FadeUp>

        <FadeUp delay={0.22}>
          <div style={{ marginTop: 36, display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
            <a
              href={SITE_CONFIG.calendly}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackClick('casestudy_cta', 'erstgespraech')}
              className="cta-primary"
              style={{
                background: CORAL,
                color: '#fff',
                padding: '13px 24px',
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
            >
              {cs.cta[language]}
            </a>
          </div>
        </FadeUp>

        <div style={{ marginTop: 24, fontSize: 11, color: TEXT_MUTED, lineHeight: 1.6, maxWidth: 720 }}>
          {cs.disclaimer[language]}
        </div>
      </div>
    </section>
  );
}

export default function HomePage() {
  const { t, language } = useLanguage();

  useEffect(() => {
    initTracking();
    trackPageView();
  }, []);

  return (
    <main style={{
      background: BG,
      color: TEXT_PRIMARY,
      fontFamily: 'inherit',
      minHeight: '100vh',
    }}>
      <style>{`
        /* ── Marken-Mikrointeraktion 1: Card-Tilt auf Work- und Case-Study-Cards ── */
        .work-card {
          transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.25s ease, box-shadow 0.4s ease;
          transform-style: preserve-3d;
          will-change: transform;
        }
        .work-card:hover {
          border-color: ${BORDER_HOVER} !important;
          transform: translateY(-4px) rotateX(1.5deg) rotateY(-1.4deg);
          box-shadow: 0 18px 40px -20px rgba(232,71,42,0.35);
        }

        /* ── Marken-Mikrointeraktion 2: Pill-Pulse ── */
        @keyframes pnvPillPulse {
          0%   { box-shadow: 0 0 0 0 rgba(232,71,42,0.55); }
          60%  { box-shadow: 0 0 0 10px rgba(232,71,42,0.0); }
          100% { box-shadow: 0 0 0 0 rgba(232,71,42,0.0); }
        }
        .industry-pill {
          transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease, transform 0.25s ease;
        }
        .industry-pill:hover {
          background: ${CORAL} !important;
          color: #fff !important;
          border-color: ${CORAL} !important;
          transform: translateY(-2px);
          animation: pnvPillPulse 0.9s ease-out;
        }

        /* ── Marken-Mikrointeraktion 3: Underline-Draw ── */
        @keyframes pnvUnderlineDraw {
          from { transform: scaleX(0); }
          to   { transform: scaleX(1); }
        }
        .headline-underline {
          position: relative;
          display: inline-block;
          padding-bottom: 10px;
        }
        .headline-underline::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 60px;
          height: 3px;
          background: ${CORAL};
          transform-origin: left center;
          transform: scaleX(0);
          animation: pnvUnderlineDraw 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) 0.15s forwards;
        }

        /* ── Marken-Mikrointeraktion 4: Hero-Orb subtle float ── */
        @keyframes pnvOrbFloat {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-14px) rotate(2deg); }
        }
        .hero-orb {
          animation: pnvOrbFloat 9s ease-in-out infinite;
        }

        .cta-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(232,71,42,0.25); }
        .cta-secondary:hover { border-color: ${CORAL} !important; color: ${CORAL} !important; }
        details[open] summary span:last-child { transform: rotate(45deg); transition: transform 0.2s; }

        /* Industries-Section: Asymmetrische Pill-Verteilung */
        .pill-wrap {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 8px;
          justify-content: center;
          max-width: 980px;
          margin: 0 auto;
        }
        .pill-wrap .industry-pill:nth-child(3n)   { transform: translateY(4px); }
        .pill-wrap .industry-pill:nth-child(5n+1) { transform: translateY(-2px); }
        .pill-wrap .industry-pill:nth-child(7n+2) { transform: translateY(6px); }
        .pill-wrap .industry-pill:hover           { transform: translateY(-2px) !important; }

        /* Work-Formats Grid, asymmetrisch staggered statt 4-in-Reihe */
        .work-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 18px;
        }
        .work-grid > :nth-child(1) { grid-column: 1 / 8; }
        .work-grid > :nth-child(2) { grid-column: 8 / 13; }
        .work-grid > :nth-child(3) { grid-column: 1 / 6; }
        .work-grid > :nth-child(4) { grid-column: 6 / 13; }

        /* Hero-Grid: links Text, rechts Orb */
        .hero-grid {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          gap: 48px;
          align-items: center;
        }

        @media (max-width: 1000px) {
          .work-grid { grid-template-columns: 1fr 1fr; }
          .work-grid > :nth-child(1),
          .work-grid > :nth-child(2),
          .work-grid > :nth-child(3),
          .work-grid > :nth-child(4) { grid-column: auto; }
        }
        @media (max-width: 900px) {
          .hero-h1 { font-size: 40px !important; line-height: 1.12 !important; }
          .section-pad { padding: 56px 24px !important; }
          .hero-grid { grid-template-columns: 1fr; gap: 28px; }
          .hero-orb-wrap { max-width: 320px; margin: 0 auto; order: -1; }
          .foerder-grid { grid-template-columns: 1fr !important; }
          .cs-grid { grid-template-columns: 1fr !important; }
          .cs-meta { position: static !important; }
          .pill-scroll {
            overflow-x: auto;
            flex-wrap: nowrap !important;
            justify-content: flex-start !important;
            padding: 4px 24px 12px;
            scroll-snap-type: x mandatory;
            -webkit-overflow-scrolling: touch;
          }
          .pill-scroll .industry-pill { scroll-snap-align: start; flex-shrink: 0; }
        }
        @media (max-width: 700px) {
          .work-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .hero-h1 { font-size: 32px !important; }
          .cta-row { flex-direction: column !important; align-items: stretch !important; }
          .cta-primary, .cta-secondary { text-align: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .work-card, .work-card:hover, .industry-pill, .industry-pill:hover, .hero-orb {
            animation: none !important;
            transform: none !important;
            transition: none !important;
          }
          .headline-underline::after { animation: none; transform: scaleX(1); }
        }
      `}</style>

      <Nav />

      {/* HERO */}
      <section className="section-pad" style={{ padding: '88px 32px 72px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <div className="hero-grid">
            <div>
              <FadeUp>
                <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 22 }}>
                  {t('home.hero.eyebrow')}
                </div>
              </FadeUp>
              <FadeUp delay={0.06}>
                <h1 className="hero-h1" style={{
                  fontSize: 56,
                  fontWeight: 700,
                  lineHeight: 1.08,
                  letterSpacing: '-0.02em',
                  color: TEXT_PRIMARY,
                  margin: 0,
                  marginBottom: 22,
                }}>
                  {t('home.hero.title.part1')}{' '}
                  <span style={{ color: CORAL }}>{t('home.hero.title.part2')}</span>
                </h1>
              </FadeUp>
              <FadeUp delay={0.14}>
                <p style={{
                  fontSize: 18,
                  color: TEXT_SECONDARY,
                  lineHeight: 1.65,
                  maxWidth: 560,
                  margin: 0,
                  marginBottom: 32,
                }}>
                  {t('home.hero.sub')}
                </p>
              </FadeUp>
              <FadeUp delay={0.22}>
                <div className="cta-row" style={{
                  display: 'flex',
                  gap: 14,
                  flexWrap: 'wrap',
                }}>
                  <a
                    href={SITE_CONFIG.calendly}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => trackClick('hero_cta_primary', 'erstgespraech')}
                    className="cta-primary"
                    style={{
                      background: CORAL,
                      color: '#fff',
                      padding: '14px 26px',
                      borderRadius: 8,
                      fontSize: 15,
                      fontWeight: 600,
                      textDecoration: 'none',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                    }}
                  >
                    {t('home.hero.cta.primary')}
                  </a>
                  <a
                    href="#so-arbeiten-wir"
                    onClick={() => trackClick('hero_cta_secondary', 'so_arbeiten_wir')}
                    className="cta-secondary"
                    style={{
                      background: 'transparent',
                      color: TEXT_PRIMARY,
                      padding: '14px 26px',
                      border: `1px solid ${BORDER_HOVER}`,
                      borderRadius: 8,
                      fontSize: 15,
                      fontWeight: 500,
                      textDecoration: 'none',
                      transition: 'border-color 0.2s, color 0.2s',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                    }}
                  >
                    {t('home.hero.cta.secondary')}
                    <ArrowRight />
                  </a>
                </div>
              </FadeUp>
            </div>
            <FadeUp delay={0.1}>
              <div className="hero-orb-wrap hero-orb" style={{ width: '100%', maxWidth: 440, marginLeft: 'auto' }}>
                <HeroOrb />
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* SO ARBEITEN WIR */}
      <section id="so-arbeiten-wir" className="section-pad" style={{ padding: '80px 32px', background: BG_ELEVATED, scrollMarginTop: 80 }}>
        <div style={{ maxWidth: 1180, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ marginBottom: 40, maxWidth: 720 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>
                {t('work.kicker')}
              </div>
              <h2 className="headline-underline" style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.2, margin: 0, marginBottom: 14 }}>
                {t('work.title')}
              </h2>
              <p style={{ fontSize: 15, color: TEXT_SECONDARY, lineHeight: 1.7, margin: 0 }}>
                {t('work.subtitle')}
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.08}>
            <div className="work-grid">
              {WORK_FORMATS.map((fmt, idx) => (
                <WorkFormatCard
                  key={fmt.id}
                  index={idx}
                  iconKey={fmt.icon}
                  title={t(fmt.titleKey)}
                  body={t(fmt.bodyKey)}
                  linkLabel={t(fmt.linkLabelKey)}
                  href={fmt.href}
                />
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* INDUSTRIES BREADTH */}
      <section className="section-pad" style={{ padding: '72px 32px', background: BG }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ textAlign: 'center', marginBottom: 32, maxWidth: 760, marginLeft: 'auto', marginRight: 'auto' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>
                {t('industries.kicker')}
              </div>
              <p style={{ fontSize: 16, color: TEXT_SECONDARY, lineHeight: 1.7, margin: 0 }}>
                {t('industries.overline')}
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.06}>
            <div className="pill-wrap pill-scroll" role="list">
              {INDUSTRIES.map((industry) => (
                <IndustryPill
                  key={industry.slug}
                  href={`/branchen/${industry.slug}`}
                  label={t(industry.i18nKey)}
                />
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CASE STUDY */}
      <CaseStudyBlock language={language} />

      {/* FOERDER-NAVIGATOR */}
      <section className="section-pad" style={{ padding: '80px 32px', background: BG_ELEVATED }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ textAlign: 'center', marginBottom: 36, maxWidth: 820, marginLeft: 'auto', marginRight: 'auto' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
                {t('home.foerder.kicker')}
              </div>
              <h2 className="headline-underline" style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.25, margin: 0, marginBottom: 12 }}>
                {t('home.foerder.title')}
              </h2>
              <p style={{ fontSize: 15, color: TEXT_SECONDARY, lineHeight: 1.7, margin: 0 }}>
                {t('home.foerder.intro')}
              </p>
            </div>
          </FadeUp>

          <FadeUp delay={0.08}>
            <div className="foerder-grid" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 16,
              marginBottom: 28,
            }}>
              <FoerderCard
                title={t('home.foerder.card1.title')}
                body={t('home.foerder.card1.body')}
                linkLabel={t('home.foerder.card1.link')}
                linkHref={BAFA_BERATERBOERSE_GO_DIGITAL}
              />
              <FoerderCard
                title={t('home.foerder.card2.title')}
                body={t('home.foerder.card2.body')}
                linkLabel={t('home.foerder.card2.link')}
                linkHref={BAFA_BERATERBOERSE_UWM}
              />
              <FoerderCard
                title={t('home.foerder.card3.title')}
                body={t('home.foerder.card3.body')}
                linkLabel={t('home.foerder.card3.link')}
                linkHref={ARBEITSAGENTUR_AZAV}
              />
            </div>
          </FadeUp>

          <FadeUp delay={0.16}>
            <div style={{
              padding: '14px 18px',
              background: BG_CARD,
              border: `1px solid ${BORDER}`,
              borderRadius: 10,
              fontSize: 12,
              color: TEXT_MUTED,
              lineHeight: 1.7,
            }}>
              {t('home.foerder.disclaimer')}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad" style={{ padding: '80px 32px' }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ textAlign: 'center', marginBottom: 36 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
                {t('home.faq.kicker')}
              </div>
              <h2 className="headline-underline" style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.25, margin: 0 }}>
                {t('home.faq.title')}
              </h2>
            </div>
          </FadeUp>
          <FadeUp delay={0.08}>
            <div>
              <FaqItem q={t('home.faq.q1')} a={t('home.faq.a1')} />
              <FaqItem q={t('home.faq.q2')} a={t('home.faq.a2')} />
              <FaqItem q={t('home.faq.q3')} a={t('home.faq.a3')} />
              <FaqItem q={t('home.faq.q4')} a={t('home.faq.a4')} />
              <FaqItem q={t('home.faq.q5')} a={t('home.faq.a5')} />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="section-pad" style={{ padding: '80px 32px', background: BG_ELEVATED }}>
        <div style={{ maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
          <FadeUp>
            <h2 style={{ fontSize: 32, fontWeight: 600, lineHeight: 1.2, margin: 0, marginBottom: 16 }}>
              {t('home.closing.title')}
            </h2>
            <p style={{ fontSize: 15, color: TEXT_SECONDARY, lineHeight: 1.7, marginBottom: 28 }}>
              {t('home.closing.sub')}
            </p>
            <a
              href={SITE_CONFIG.calendly}
              target="_blank"
              rel="noreferrer"
              onClick={() => trackClick('closing_cta', 'erstgespraech')}
              className="cta-primary"
              style={{
                display: 'inline-block',
                background: CORAL,
                color: '#fff',
                padding: '14px 28px',
                borderRadius: 8,
                fontSize: 15,
                fontWeight: 600,
                textDecoration: 'none',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
            >
              {t('home.closing.cta')}
            </a>
          </FadeUp>
        </div>
      </section>

      <Footer />
    </main>
  );
}
