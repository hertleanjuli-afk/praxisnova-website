'use client';

import { useLanguage } from '@/context/LanguageContext';

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 13, fontWeight: 500 }}>
      <button
        onClick={() => setLanguage('de')}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: language === 'de' ? '#F0F0F5' : '#5A6380',
          fontSize: 13,
          fontWeight: language === 'de' ? 600 : 400,
          padding: '4px 6px',
          transition: 'color 0.2s',
        }}
        aria-label="Deutsch"
      >
        DE
      </button>
      <span style={{ color: '#5A6380', fontSize: 12, userSelect: 'none' }}>|</span>
      <button
        onClick={() => setLanguage('en')}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: language === 'en' ? '#F0F0F5' : '#5A6380',
          fontSize: 13,
          fontWeight: language === 'en' ? 600 : 400,
          padding: '4px 6px',
          transition: 'color 0.2s',
        }}
        aria-label="English"
      >
        EN
      </button>
    </div>
  );
}
