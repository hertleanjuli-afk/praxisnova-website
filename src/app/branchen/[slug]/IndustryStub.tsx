'use client';

import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { SITE_CONFIG } from '@/config/site';
import { useLanguage } from '@/context/LanguageContext';

const CORAL = '#E8472A';
const TEXT_PRIMARY = '#F0F0F5';
const TEXT_SECONDARY = '#A0A8C0';
const BG = '#080C1A';
const BG_CARD = '#0F1629';
const BORDER = '#1A2340';

export default function IndustryStub({ i18nKey, slug }: { i18nKey: string; slug: string }) {
  const { t } = useLanguage();
  return (
    <main style={{
      background: BG,
      color: TEXT_PRIMARY,
      fontFamily: 'system-ui, -apple-system, sans-serif',
      minHeight: '100vh',
    }}>
      <Nav />
      <section style={{ padding: '120px 32px 96px', maxWidth: 720, margin: '0 auto', textAlign: 'center' }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: CORAL, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 14 }}>
          {t('branchen.stub.kicker')}
        </div>
        <h1 style={{ fontSize: 40, fontWeight: 700, lineHeight: 1.15, margin: 0, marginBottom: 12 }}>
          {t(i18nKey)}
        </h1>
        <div style={{ fontSize: 16, color: CORAL, fontStyle: 'italic', marginBottom: 28 }}>
          {t('branchen.stub.comingSoon')}
        </div>
        <p style={{ fontSize: 16, color: TEXT_SECONDARY, lineHeight: 1.75, marginBottom: 36 }}>
          {t('branchen.stub.body')}
        </p>
        <div style={{
          padding: 28,
          background: BG_CARD,
          border: `1px solid ${BORDER}`,
          borderRadius: 14,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          alignItems: 'center',
        }}>
          <a
            href={SITE_CONFIG.calendly}
            target="_blank"
            rel="noreferrer"
            style={{
              background: CORAL,
              color: '#fff',
              padding: '14px 28px',
              borderRadius: 8,
              fontSize: 15,
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            {t('branchen.stub.cta')}
          </a>
          <Link href="/" style={{ color: TEXT_SECONDARY, fontSize: 13, textDecoration: 'none' }}>
            {t('branchen.stub.back')}
          </Link>
        </div>
        <div style={{ fontSize: 11, color: '#2D3A5C', marginTop: 28 }}>
          Slug: {slug}
        </div>
      </section>
      <Footer />
    </main>
  );
}
