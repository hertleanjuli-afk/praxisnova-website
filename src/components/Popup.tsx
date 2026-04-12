'use client';
import { useEffect, useState } from 'react';

const CORAL = '#E8472A';
const BG_CARD = '#0F1629';
const BG_ELEVATED = '#0D1225';
const BORDER = '#1A2340';
const TEXT_PRIMARY = '#F0F0F5';
const TEXT_SECONDARY = '#A0A8C0';
const TEXT_MUTED = '#5A6380';

const DISMISS_KEY = 'pn_popup_dismissed';
const SUBMITTED_KEY = 'pn_popup_submitted';
const CONSENT_KEY = 'pn_cookie_consent';
const SEVEN_DAYS = 7 * 24 * 60 * 60 * 1000;

function isValidEmail(email: string) {
  return email.includes('@') && email.includes('.');
}

export default function Popup() {
  const [show, setShow] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [sent, setSent] = useState(false);
  const [dsgvo, setDsgvo] = useState(false);
  const [emailError, setEmailError] = useState(false);

  useEffect(() => {
    const submitted = localStorage.getItem(SUBMITTED_KEY);
    if (submitted) return;
    const dismissed = localStorage.getItem(DISMISS_KEY);
    if (dismissed) {
      const elapsed = Date.now() - parseInt(dismissed, 10);
      if (elapsed < SEVEN_DAYS) return;
    }


    // Respect marketing consent: if user explicitly rejected marketing, don't show popup
    const consent = localStorage.getItem(CONSENT_KEY);
    if (consent) {
      try {
        const parsed = JSON.parse(consent);
        if (parsed.marketing === false) return;
      } catch { /* show popup if consent is corrupted */ }
    }

    const timer = setTimeout(() => setShow(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  function handleDismiss() {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setShow(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValidEmail(email)) { setEmailError(true); return; }
    const visitorId = typeof window !== 'undefined' ? localStorage.getItem('pn_vid') || '' : '';
    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, visitorId }),
      });
    } catch { /* silently ignore */ }
    localStorage.setItem(SUBMITTED_KEY, '1');
    setSent(true);
  }

  if (!show) return null;

  return (
    <>
      <style>{`
        @media (max-width: 640px) {
          .pn-popup { bottom: 0 !important; right: 0 !important; left: 0 !important; max-width: 100% !important; border-radius: 16px 16px 0 0 !important; }
        }
      `}</style>
      <div className="pn-popup" style={{
        position: 'fixed', bottom: 32, right: 32, zIndex: 1000,
        background: BG_CARD, border: `1px solid ${BORDER}`, borderRadius: 16,
        padding: 32, maxWidth: 380, boxShadow: '0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03)',
      }}>
        <button onClick={handleDismiss} style={{
            position: 'absolute', top: 14, right: 18, background: 'none',
            border: 'none', color: TEXT_MUTED, fontSize: 20, cursor: 'pointer',
        }} aria-label="Schließen">×</button>
        {sent ? (
          <div style={{ textAlign: 'center', padding: '12px 0' }}>
            <div style={{ fontSize: 32, marginBottom: 8, color: CORAL }}>✓</div>
            <p style={{ color: TEXT_PRIMARY, fontWeight: 600, fontSize: 16, marginBottom: 8 }}>Danke! Wir melden uns innerhalb von 24 Stunden.</p>
            <p style={{ color: TEXT_SECONDARY, fontSize: 13, lineHeight: 1.6, marginBottom: 16 }}>Prüfen Sie Ihr Postfach für die Bestätigung. Oder buchen Sie direkt Ihren kostenlosen Audit:</p>
            <a href="https://calendar.app.google/B6L2rJDf2hjRjMpZ8" target="_blank" rel="noopener noreferrer"
              style={{ display: 'inline-block', background: CORAL, color: '#fff', padding: '12px 24px', borderRadius: 8, fontSize: 14, fontWeight: 700, textDecoration: 'none' }}>Kostenlosen Audit buchen</a>
          </div>
        ) : (
          <>
            <p style={{ fontSize: 14, color: CORAL, fontWeight: 600, marginBottom: 6 }}>Kostenlosen Erstcheck sichern</p>
            <p style={{ fontSize: 17, color: TEXT_PRIMARY, fontWeight: 700, marginBottom: 8, lineHeight: 1.4, letterSpacing: '-0.01em' }}>Wir zeigen Ihnen in 15 Min., wo Sie Zeit verlieren.</p>
            <p style={{ fontSize: 13, color: TEXT_MUTED, marginBottom: 20, lineHeight: 1.75 }}>Kein Risiko. Keine Verpflichtung.</p>
            <form onSubmit={handleSubmit}>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ihr Name" required
                style={{ width: '100%', background: BG_ELEVATED, border: `1px solid ${BORDER}`, borderRadius: 10, padding: '12px 14px', color: TEXT_PRIMARY, fontSize: 14, marginBottom: 10, boxSizing: 'border-box', outline: 'none', transition: 'border-color 0.2s' }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#2A3660'}
                onBlur={(e) => e.currentTarget.style.borderColor = BORDER} />
              <input value={email} onChange={(e) => { setEmail(e.target.value); setEmailError(false); }} type="email" placeholder="Ihre E-Mail" required
                style={{ width: '100%', background: BG_ELEVATED, border: `1px solid ${emailError ? CORAL : BORDER}`, borderRadius: 10, padding: '12px 14px', color: TEXT_PRIMARY, fontSize: 14, marginBottom: emailError ? 4 : 14, boxSizing: 'border-box', outline: 'none', transition: 'border-color 0.2s' }}
                onFocus={(e) => { if (!emailError) e.currentTarget.style.borderColor = '#2A3660'; }}
                onBlur={(e) => { if (!emailError) e.currentTarget.style.borderColor = BORDER; }} />
              {emailError && (<p style={{ fontSize: 11, color: CORAL, margin: '0 0 8px' }}>Bitte geben Sie eine gültige E-Mail-Adresse ein.</p>)}
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 11, color: TEXT_MUTED, marginBottom: 14, cursor: 'pointer', lineHeight: 1.4 }}>
                <input type="checkbox" checked={dsgvo} onChange={(e) => setDsgvo(e.target.checked)} required style={{ marginTop: 2, accentColor: CORAL }} />
                <span>Ich stimme zu, dass PraxisNova AI mich per E-Mail kontaktiert.{' '}<a href="/datenschutz" target="_blank" style={{ color: CORAL, textDecoration: 'underline' }}>Datenschutz</a>.</span>
              </label>
              <button type="submit" style={{ width: '100%', background: CORAL, color: '#fff', border: 'none', borderRadius: 10, padding: '14px', fontSize: 14, fontWeight: 700, cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', letterSpacing: '-0.01em' }}>
                Jetzt Erstcheck sichern →
              </button>
            </form>
          </>
        )}
      </div>
    </>
  );
}
