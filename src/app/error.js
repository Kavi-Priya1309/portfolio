'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    // Log unexpected client runtime errors safely
    console.error('Midnight Atelier Runtime Error:', error);
  }, [error]);

  return (
    <main
      className="section-pad"
      style={{
        paddingTop: '180px',
        paddingBottom: '140px',
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div className="section-label" style={{ marginBottom: '24px' }}>
        <span>Notice</span>
        <span className="label-line" />
        <span>Unexpected Pause</span>
      </div>

      <h1
        className="display"
        style={{
          margin: '0 0 24px',
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          lineHeight: 1.1,
        }}
      >
        Something drifted<br />
        <em>off course.</em>
      </h1>

      <p
        className="hero-intro"
        style={{
          maxWidth: '540px',
          margin: '0 auto 40px',
          color: 'var(--subtle-text, #a89bb8)',
          fontSize: '1.15rem',
          lineHeight: 1.6,
        }}
      >
        An unexpected error occurred while rendering this view. You can reload this section or return home.
      </p>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          type="button"
          onClick={() => reset()}
          className="button button-dark"
          style={{ cursor: 'pointer' }}
        >
          Try Again <span>↻</span>
        </button>
        <Link href="/" className="text-link" style={{ alignSelf: 'center' }}>
          Back to Homepage <span>↗</span>
        </Link>
      </div>
    </main>
  );
}

