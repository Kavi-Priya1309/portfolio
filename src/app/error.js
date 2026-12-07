'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { RotateCcw, ArrowUpRight, AlertCircle } from 'lucide-react';
import CrystalGlassButton from '@/components/ui/CrystalGlassButton';

export default function GlobalError({ error, reset }) {
  useEffect(() => {
    console.error('Midnight Atelier Runtime Error:', error);
  }, [error]);

  return (
    <main id="top" tabIndex={-1} className="dreamy-status-page section-pad">
      <div className="dreamy-status-card">
        <span className="dreamy-status-card__code">
          <AlertCircle size={14} aria-hidden="true" />
          <span>Notice · Unexpected Pause</span>
        </span>

        <h1>
          Something drifted
          <br />
          <em>off course.</em>
        </h1>

        <p>
          An unexpected error occurred while rendering this view. You can reload this view or head
          back to the homepage.
        </p>

        <div className="dreamy-status-card__actions">
          <CrystalGlassButton type="button" onClick={() => reset()}>
            <RotateCcw size={15} className="crystal-icon" aria-hidden="true" />
            <span className="crystal-text">Try Again</span>
          </CrystalGlassButton>

          <Link href="/" className="dreamy-ghost-btn">
            <span>Back to Homepage</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
