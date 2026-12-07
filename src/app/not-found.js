import Link from 'next/link';
import { ArrowUpRight, Compass } from 'lucide-react';
import CrystalGlassButton from '@/components/ui/CrystalGlassButton';

export const metadata = {
  title: 'Page Not Found — Midnight Atelier',
  description: 'The requested page could not be found in Midnight Atelier.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <main id="top" tabIndex={-1} className="dreamy-status-page section-pad">
      <div className="dreamy-status-card">
        <span className="dreamy-status-card__code">
          <Compass size={14} aria-hidden="true" />
          <span>404 · Lost in the Atelier</span>
        </span>

        <h1>
          A quiet corner
          <br />
          <em>unwritten.</em>
        </h1>

        <p>
          The page you are looking for does not exist or has moved to another part of the portfolio.
        </p>

        <div className="dreamy-status-card__actions">
          <CrystalGlassButton href="/">
            <span className="crystal-text">Return to Studio</span>
            <ArrowUpRight size={15} className="crystal-arrow" aria-hidden="true" />
          </CrystalGlassButton>

          <Link href="/work" className="dreamy-ghost-btn">
            <span>Explore Selected Work</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
