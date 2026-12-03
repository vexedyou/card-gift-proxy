'use client';

export default function Home() {
  const target =
    'https://card.gift/product/go-to-visa-gift-card/configure?cardType=digital&cardValue=150';

  return (
    <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <header
        style={{
          padding: '12px 20px',
          borderBottom: '1px solid #222',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: '#0a0a0a',
        }}
      >
        <div style={{ fontWeight: 600, letterSpacing: '0.02em' }}>Gift Proxy</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <a
            href="/gift"
            style={{
              color: '#111',
              background: '#f5e642',
              padding: '8px 14px',
              borderRadius: 999,
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Open via rewrite
          </a>
          <a
            href={target}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: '#f5e642',
              border: '1px solid #f5e642',
              padding: '8px 14px',
              borderRadius: 999,
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            Direct (new tab)
          </a>
        </div>
      </header>

      <div style={{ flex: 1, position: 'relative' }}>
        <iframe
          title="card.gift configure"
          src={target}
          style={{
            width: '100%',
            height: 'calc(100vh - 56px)',
            border: 'none',
            background: '#000',
          }}
          allow="payment *; clipboard-write"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
        />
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
        Methods: iframe embed (product page allows framing) · Vercel/Next rewrite /gift and /proxy/* · direct link.
        Checkout domain (checkout.card.gift) sends X-Frame-Options: DENY + CSP frame-ancestors none — purchase completes on their origin after handoff.
      </footer>
    </main>
  );
}
