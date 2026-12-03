'use client';

import { useState } from 'react';

const TARGET =
  'https://card.gift/product/go-to-visa-gift-card/configure?cardType=digital&cardValue=150';

export default function Home() {
  const [status, setStatus] = useState('product page framed');

  const openFull = () => {
    setStatus('opening full flow top-level (checkout blocks iframes)');
    window.open(TARGET, '_blank', 'noopener,noreferrer');
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: '#000',
        color: '#fff',
      }}
    >
      <header
        style={{
          padding: '12px 20px',
          borderBottom: '1px solid #222',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
          background: '#0a0a0a',
        }}
      >
        <div style={{ fontWeight: 600, letterSpacing: '0.02em' }}>Gift Proxy</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <a href="/gift" style={linkStyle}>
            rewrite /gift
          </a>
          <button type="button" onClick={openFull} style={btnStyle}>
            open full flow (new tab)
          </button>
        </div>
      </header>

      <div
        style={{
          padding: '8px 20px',
          fontSize: 13,
          color: '#aaa',
          borderBottom: '1px solid #1a1a1a',
          background: '#111',
        }}
      >
        {status}
        {' \u00b7 '}
        checkout.card.gift sets X-Frame-Options: DENY + frame-ancestors none \u2014 cannot load inside iframe.
      </div>

      <div style={{ flex: 1, position: 'relative' }}>
        <iframe
          title="card.gift configure"
          src={TARGET}
          style={{
            width: '100%',
            height: 'calc(100vh - 100px)',
            border: 'none',
            background: '#000',
          }}
          allow="payment *; clipboard-write"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation allow-top-navigation"
          onLoad={() => setStatus('product page loaded in frame')}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 16,
            right: 16,
            background: 'rgba(0,0,0,0.9)',
            border: '1px solid #333',
            borderRadius: 8,
            padding: '14px 16px',
            maxWidth: 340,
            fontSize: 13,
            lineHeight: 1.45,
          }}
        >
          <div style={{ marginBottom: 8, fontWeight: 600, color: '#f5e642' }}>
            Checkout will refuse this frame
          </div>
          When you hit payment, checkout.card.gift blocks framing. Use the button below to open the full purchase flow in a new tab (no break).
          <div style={{ marginTop: 12 }}>
            <button type="button" onClick={openFull} style={btnStyle}>
              continue to checkout (top)
            </button>
          </div>
        </div>
      </div>

      <footer
        style={{
          padding: '10px 20px',
          fontSize: 12,
          color: '#666',
          borderTop: '1px solid #1a1a1a',
          background: '#0a0a0a',
        }}
      >
        Product page: frameable. Checkout domain: hard DENY. Purchase only completes on their origin.
      </footer>
    </main>
  );
}

const btnStyle = {
  color: '#111',
  background: '#f5e642',
  border: '1px solid #f5e642',
  padding: '8px 14px',
  borderRadius: 999,
  fontWeight: 600,
  fontSize: 13,
  cursor: 'pointer',
};

const linkStyle = {
  color: '#f5e642',
  border: '1px solid #f5e642',
  padding: '8px 14px',
  borderRadius: 999,
  fontWeight: 600,
  fontSize: 13,
  textDecoration: 'none',
  display: 'inline-block',
};
