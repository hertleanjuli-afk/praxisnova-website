'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { SITE_CONFIG } from '@/config/site';
import { useLanguage } from '@/context/LanguageContext';
import { trackPageView, initTracking, trackClick } from '@/lib/tracking';
import { hausverwaltungBW } from '@/data/case-studies/hausverwaltung-bw';

const CORAL = '#E8472A';
const TEXT_PRIMARY = '#F0F0F5';
const TEXT_SECONDARY = '#A0A8C0';
const TEXT_MUTED = '#5A6380';
const BG = '#080C1A';
const BG_ELEVATED = '#0D1225';
const BG_CARD = '#0F1629';
const BORDER = '#1A2340';

export default function ReferenzenClient() {
  const { t, language } = useLanguage();
  const cs = hausverwaltungBW;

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
      <Nav />

      <section style={{ padding: '96px 32px 48px', maxWidth: 960, margin: '0 auto' }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>
          {t('casestudy.kicker')}
        </div>
        <h1 style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.15, margin: 0, marginBottom: 20, letterSpacing: '-0.01em' }}>
          {language === 'de' ? 'Referenzen' : 'References'}
        </h1>
        <p style={{ fontSize: 16, color: TEXT_SECONDARY, lineHeight: 1.7, maxWidth: 720, margin: 0 }}>
          {language === 'de'
            ? 'Dokumentierte Projekte aus laufender und abgeschlossener Zusammenarbeit. Aktuell eine anonymisierte Referenz, weitere folgen.'
            : 'Documented projects from ongoing and completed engagements. Currently one anonymised reference, more to follow.'}
        </p>
      </section>

      <section style={{ padding: '24px 32px 96px', maxWidth: 1100, margin: '0 auto' }}>
        <Link
          href="/"
          onClick={() => trackClick('referenzen_case_link', cs.slug)}
          style={{
            display: 'block',
            padding: 32,
            background: BG_CARD,
            border: `1px solid ${BORDER}`,
            borderRadius: 16,
            textDecoration: 'none',
            color: TEXT_PRIMARY,
            transition: 'border-color 0.25s ease, transform 0.25s ease',
          }}
          className="ref-card"
        >
          <div style={{ fontSize: 11, fontWeight: 600, color: CORAL, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
            {cs.eyebrow[language]}
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 600, lineHeight: 1.3, margin: 0, marginBottom: 14 }}>
            {cs.title[language]}
          </h2>
          <p style={{ fontSize: 15, color: TEXT_SECONDARY, lineHeight: 1.7, margin: 0, marginBottom: 20 }}>
            {cs.lead[language]}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: 12, color: TEXT_MUTED }}>
            <span>{t('casestudy.meta.branche.label')}: {cs.meta.branche[language]}</span>
            <span>•</span>
            <span>{t('casestudy.meta.region.label')}: {cs.meta.region[language]}</span>
            <span>•</span>
            <span>{t('casestudy.meta.datum.label')}: {cs.meta.datum}</span>
          </div>
          <div style={{
            marginTop: 20,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            color: CORAL,
            fontSize: 13,
            fontWeight: 500,
          }}>
            {language === 'de' ? 'Details auf der Homepage ansehen' : 'See details on homepage'} →
          </div>
        </Link>

        <div style={{ marginTop: 28, fontSize: 11, color: TEXT_MUTED, lineHeight: 1.65, maxWidth: 720 }}>
          {cs.disclaimer[language]}
        </div>

        <div style={{ marginTop: 56, textAlign: 'center' }}>
          <a
            href={SITE_CONFIG.calendly}
            target="_blank"
            rel="noreferrer"
            onClick={() => trackClick('referenzen_cta', 'erstgespraech')}
            style={{
              display: 'inline-block',
              background: CORAL,
              color: '#fff',
              padding: '14px 28px',
              borderRadius: 8,
              fontSize: 15,
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            {language === 'de' ? 'Erstgespräch buchen' : 'Book intro call'}
          </a>
        </div>
      </section>

      <style>{`
        .ref-card:hover { border-color: #2A3660 !important; transform: translateY(-3px); }
      `}</style>

      <Footer />
    </main>
  );
}
