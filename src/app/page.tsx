'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { SITE_CONFIG } from '@/config/site';
import { trackClick, trackPageView, initTracking } from '@/lib/tracking';
import { useLanguage } from '@/context/LanguageContext';
import { INDUSTRIES } from '@/config/industries';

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

function IcpIconHausverwaltung() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke={CORAL} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 24V11l10-7 10 7v13" />
      <rect x="11" y="15" width="6" height="9" />
      <line x1="4" y1="24" x2="24" y2="24" />
    </svg>
  );
}

function IcpIconKanzlei() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke={CORAL} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="14" y1="3" x2="14" y2="25" />
      <path d="M6 10h16" />
      <path d="M6 10l-2 6a4 4 0 0 0 8 0l-2-6" />
      <path d="M22 10l-2 6a4 4 0 0 0 8 0l-2-6" transform="translate(-4 0)" />
      <line x1="9" y1="25" x2="19" y2="25" />
    </svg>
  );
}

function IcpIconAgentur() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke={CORAL} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 14l14-8v16z" />
      <line x1="18" y1="14" x2="24" y2="14" />
      <circle cx="9" cy="16" r="2" />
      <line x1="9" y1="18" x2="9" y2="24" />
    </svg>
  );
}

function IcpIconProptech() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke={CORAL} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="6" width="16" height="16" rx="2" />
      <rect x="10" y="10" width="8" height="8" />
      <line x1="3" y1="10" x2="6" y2="10" />
      <line x1="3" y1="18" x2="6" y2="18" />
      <line x1="22" y1="10" x2="25" y2="10" />
      <line x1="22" y1="18" x2="25" y2="18" />
      <line x1="10" y1="3" x2="10" y2="6" />
      <line x1="18" y1="3" x2="18" y2="6" />
      <line x1="10" y1="22" x2="10" y2="25" />
      <line x1="18" y1="22" x2="18" y2="25" />
    </svg>
  );
}

function IcpCard({ href, icon, label, tagline, hero = false, moreLabel }: {
  href: string;
  icon: React.ReactNode;
  label: string;
  tagline: string;
  hero?: boolean;
  moreLabel: string;
}) {
  return (
    <Link
      href={href}
      onClick={() => trackClick('icp_card', label)}
      className={`icp-card ${hero ? 'icp-card--hero' : 'icp-card--side'}`}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: hero ? 18 : 12,
        padding: hero ? 36 : 22,
        background: hero
          ? `linear-gradient(145deg, ${BG_CARD} 0%, ${BG_ELEVATED} 100%)`
          : BG_CARD,
        border: `1px solid ${hero ? BORDER_HOVER : BORDER}`,
        borderRadius: hero ? 18 : 12,
        textDecoration: 'none',
        color: TEXT_PRIMARY,
        justifyContent: hero ? 'space-between' : 'flex-start',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {hero && (
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: -60,
            right: -60,
            width: 220,
            height: 220,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${CORAL}22 0%, transparent 70%)`,
            pointerEvents: 'none',
          }}
        />
      )}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ marginBottom: hero ? 14 : 10 }}>{icon}</div>
        <div style={{ fontSize: hero ? 22 : 16, fontWeight: 600, lineHeight: 1.25, marginBottom: hero ? 10 : 6 }}>{label}</div>
        <div style={{ fontSize: hero ? 14 : 13, color: TEXT_SECONDARY, lineHeight: 1.6 }}>{tagline}</div>
      </div>
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        color: CORAL,
        fontSize: 13,
        fontWeight: 500,
        marginTop: hero ? 8 : 4,
        position: 'relative',
        zIndex: 1,
      }}>
        <span>{moreLabel}</span>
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

function JourneyStep({ num, title, body }: { num: string; title: string; body: string }) {
  return (
    <div style={{
      display: 'flex',
      gap: 20,
      padding: '24px 0',
      borderTop: `1px solid ${BORDER}`,
    }}>
      <div style={{
        flexShrink: 0,
        width: 44,
        height: 44,
        borderRadius: 10,
        background: `${CORAL}15`,
        color: CORAL,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 600,
        fontSize: 18,
      }}>
        {num}
      </div>
      <div>
        <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 6 }}>{title}</div>
        <div style={{ fontSize: 14, color: TEXT_SECONDARY, lineHeight: 1.7 }}>{body}</div>
      </div>
    </div>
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

export default function HomePage() {
  const { t } = useLanguage();

  useEffect(() => {
    initTracking();
    trackPageView();
  }, []);

  return (
    <main style={{
      background: BG,
      color: TEXT_PRIMARY,
      fontFamily: 'system-ui, -apple-system, sans-serif',
      minHeight: '100vh',
    }}>
      <style>{`
        /* ── Marken-Mikrointeraktion 1: Card-Tilt ── */
        /* Leichte 3D-Neigung on hover, perspective auf Container, rotate auf Card. */
        .icp-grid { perspective: 1200px; }
        .icp-card {
          transition: transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.25s ease, box-shadow 0.4s ease;
          transform-style: preserve-3d;
          will-change: transform;
        }
        .icp-card:hover {
          border-color: ${BORDER_HOVER} !important;
          transform: translateY(-4px) rotateX(1.5deg) rotateY(-1.8deg);
          box-shadow: 0 18px 40px -20px rgba(232,71,42,0.35);
        }
        .icp-card--hero:hover {
          transform: translateY(-5px) rotateX(1deg) rotateY(-2.2deg);
          box-shadow: 0 28px 60px -25px rgba(232,71,42,0.45);
        }

        /* ── Marken-Mikrointeraktion 2: Pill-Pulse ── */
        /* Tag-Pill pulsiert subtil in Coral beim Hover. Keyframe custom, nicht Tailwind default. */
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

        /* ── Marken-Mikrointeraktion 3: Underline-Draw on scroll-into-view ── */
        /* Section-Headlines bekommen ein Pseudo-Element Underline, das beim In-View-Kommen gezeichnet wird. */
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

        .cta-primary:hover { transform: translateY(-1px); box-shadow: 0 8px 24px rgba(232,71,42,0.25); }
        .cta-secondary:hover { border-color: ${CORAL} !important; color: ${CORAL} !important; }
        details[open] summary span:last-child { transform: rotate(45deg); transition: transform 0.2s; }

        /* Industries-Section: Asymmetrische Pill-Verteilung via CSS variables auf pill-wrap */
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

        /* Asymmetrisches Bento-Grid fuer ICP-Cards (1 large + 3 stacked) */
        .icp-grid {
          display: grid;
          grid-template-columns: 1.35fr 1fr;
          grid-template-rows: repeat(3, minmax(0, 1fr));
          gap: 14px;
        }
        .icp-grid .icp-card--hero { grid-column: 1; grid-row: 1 / 4; min-height: 360px; }
        .icp-grid .icp-card--side  { grid-column: 2; }

        @media (max-width: 900px) {
          .hero-h1 { font-size: 38px !important; line-height: 1.15 !important; }
          .section-pad { padding: 48px 24px !important; }
          .icp-grid {
            grid-template-columns: 1fr;
            grid-template-rows: repeat(4, auto);
          }
          .icp-grid .icp-card--hero { grid-column: 1; grid-row: 1; min-height: auto; }
          .icp-grid .icp-card--side { grid-column: 1; }
          .foerder-grid { grid-template-columns: 1fr !important; }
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
        @media (max-width: 600px) {
          .hero-h1 { font-size: 30px !important; }
          .cta-row { flex-direction: column !important; align-items: stretch !important; }
          .cta-primary, .cta-secondary { text-align: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .icp-card, .icp-card:hover, .industry-pill, .industry-pill:hover {
            animation: none !important;
            transform: none !important;
            transition: none !important;
          }
          .headline-underline::after { animation: none; transform: scaleX(1); }
        }
      `}</style>

      <Nav />

      {/* HERO */}
      <section className="section-pad" style={{ padding: '96px 32px 80px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', textAlign: 'center' }}>
          <FadeUp>
            <Link
              href="/foerder-check"
              onClick={() => trackClick('hero_badge', 'foerder_check')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                background: `${CORAL}15`,
                color: CORAL,
                fontSize: 12,
                fontWeight: 600,
                borderRadius: 20,
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                marginBottom: 28,
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: CORAL }} />
              {t('home.hero.badge')}
            </Link>
          </FadeUp>

          <FadeUp delay={0.08}>
            <h1 className="hero-h1" style={{
              fontSize: 56,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.02em',
              color: TEXT_PRIMARY,
              margin: 0,
              marginBottom: 24,
            }}>
              {t('home.hero.title.part1')}{' '}
              <span style={{ color: CORAL, fontStyle: 'italic' }}>{t('home.hero.title.part2')}</span>
            </h1>
          </FadeUp>

          <FadeUp delay={0.16}>
            <p style={{
              fontSize: 18,
              color: TEXT_SECONDARY,
              lineHeight: 1.65,
              maxWidth: 720,
              margin: '0 auto 40px',
            }}>
              {t('home.hero.sub')}
            </p>
          </FadeUp>

          <FadeUp delay={0.24}>
            <div className="cta-row" style={{
              display: 'flex',
              gap: 14,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}>
              <a
                href={SITE_CONFIG.calendly}
                target="_blank"
                rel="noreferrer"
                onClick={() => trackClick('hero_cta_primary', 'potenzial_check')}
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
              <Link
                href="/angebot"
                onClick={() => trackClick('hero_cta_secondary', 'angebot')}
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
                }}
              >
                {t('home.hero.cta.secondary')}
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* 4-ICP SWITCHER, asymmetrisches Bento (1 hero + 3 stacked) */}
      <section className="section-pad" style={{ padding: '64px 32px', background: BG_ELEVATED }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ textAlign: 'center', marginBottom: 44 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
                {t('home.icp.kicker')}
              </div>
              <h2 className="headline-underline" style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.2, margin: 0, maxWidth: 680, marginLeft: 'auto', marginRight: 'auto' }}>
                {t('home.icp.title')}
              </h2>
            </div>
          </FadeUp>
          <FadeUp delay={0.08}>
            <div className="icp-grid">
              <IcpCard
                href="/ki-fuer-hausverwaltungen"
                icon={<IcpIconHausverwaltung />}
                label={t('home.icp.hv.label')}
                tagline={t('home.icp.hv.tagline')}
                moreLabel={t('home.icp.more')}
                hero
              />
              <IcpCard
                href="/ki-fuer-kanzleien"
                icon={<IcpIconKanzlei />}
                label={t('home.icp.kanzlei.label')}
                tagline={t('home.icp.kanzlei.tagline')}
                moreLabel={t('home.icp.more')}
              />
              <IcpCard
                href="/ki-fuer-proptech"
                icon={<IcpIconProptech />}
                label={t('home.icp.proptech.label')}
                tagline={t('home.icp.proptech.tagline')}
                moreLabel={t('home.icp.more')}
              />
              <IcpCard
                href="/ki-fuer-agenturen"
                icon={<IcpIconAgentur />}
                label={t('home.icp.agentur.label')}
                tagline={t('home.icp.agentur.tagline')}
                moreLabel={t('home.icp.more')}
              />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* INDUSTRIES BREADTH, 14 Pills, asymmetrisch verteilt */}
      <section className="section-pad" style={{ padding: '72px 32px', background: BG }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ textAlign: 'center', marginBottom: 36, maxWidth: 680, marginLeft: 'auto', marginRight: 'auto' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
                {t('industries.kicker')}
              </div>
              <h2 className="headline-underline" style={{ fontSize: 32, fontWeight: 600, lineHeight: 1.2, margin: 0, marginBottom: 14 }}>
                {t('industries.title')}
              </h2>
              <p style={{ fontSize: 15, color: TEXT_SECONDARY, lineHeight: 1.7, margin: 0 }}>
                {t('industries.subtitle')}
              </p>
            </div>
          </FadeUp>
          <FadeUp delay={0.08}>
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

      {/* SO LAEUFT ES */}
      <section className="section-pad" style={{ padding: '80px 32px' }}>
        <div style={{ maxWidth: 820, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ textAlign: 'center', marginBottom: 32 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
                {t('home.journey.kicker')}
              </div>
              <h2 style={{ fontSize: 34, fontWeight: 600, lineHeight: 1.2, margin: 0 }}>
                {t('home.journey.title')}
              </h2>
            </div>
          </FadeUp>
          <FadeUp delay={0.08}>
            <div>
              <JourneyStep num="1" title={t('home.journey.step1.title')} body={t('home.journey.step1.body')} />
              <JourneyStep num="2" title={t('home.journey.step2.title')} body={t('home.journey.step2.body')} />
              <JourneyStep num="3" title={t('home.journey.step3.title')} body={t('home.journey.step3.body')} />
            </div>
          </FadeUp>
        </div>
      </section>

      {/* FOERDER-NAVIGATOR */}
      <section className="section-pad" style={{ padding: '80px 32px', background: BG_ELEVATED }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ textAlign: 'center', marginBottom: 36, maxWidth: 820, marginLeft: 'auto', marginRight: 'auto' }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
                {t('home.foerder.kicker')}
              </div>
              <h2 style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.25, margin: 0, marginBottom: 12 }}>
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
              marginBottom: 32,
            }}>
              {t('home.foerder.disclaimer')}
            </div>
          </FadeUp>

          <FadeUp delay={0.24}>
            <div style={{
              textAlign: 'center',
              maxWidth: 640,
              margin: '0 auto',
            }}>
              <p style={{ fontSize: 15, color: TEXT_SECONDARY, lineHeight: 1.7, marginBottom: 18 }}>
                {t('home.foerder.cta.text')}
              </p>
              <Link
                href="/foerder-check"
                onClick={() => trackClick('foerder_cta', 'potenzial_check')}
                className="cta-primary"
                style={{
                  display: 'inline-block',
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
                {t('home.foerder.cta.button')}
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* CASE STUDY PLATZHALTER */}
      <section className="section-pad" style={{ padding: '80px 32px' }}>
        <div style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
          <FadeUp>
            <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
              {t('home.case.kicker')}
            </div>
            <h2 style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.25, margin: 0, marginBottom: 20 }}>
              {t('home.case.title')}
            </h2>
            <div style={{
              padding: 32,
              border: `1px dashed ${BORDER_HOVER}`,
              borderRadius: 14,
              color: TEXT_MUTED,
              fontSize: 14,
              lineHeight: 1.7,
            }}>
              {t('home.case.placeholder')}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-pad" style={{ padding: '80px 32px', background: BG_ELEVATED }}>
        <div style={{ maxWidth: 780, margin: '0 auto' }}>
          <FadeUp>
            <div style={{ textAlign: 'center', marginBottom: 36 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 10 }}>
                {t('home.faq.kicker')}
              </div>
              <h2 style={{ fontSize: 30, fontWeight: 600, lineHeight: 1.25, margin: 0 }}>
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

      {/* FOOTER CTA */}
      <section className="section-pad" style={{ padding: '80px 32px' }}>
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
              onClick={() => trackClick('closing_cta', 'potenzial_check')}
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
