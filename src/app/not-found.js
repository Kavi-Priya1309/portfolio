import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found — Midnight Atelier',
  description: 'The requested page could not be found in the Midnight Atelier.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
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
        <span>404</span>
        <span className="label-line" />
        <span>Lost in the Atelier</span>
      </div>

      <h1
        className="display"
        style={{
          margin: '0 0 24px',
          fontSize: 'clamp(2.5rem, 6vw, 4.5rem)',
          lineHeight: 1.1,
        }}
      >
        A quiet corner<br />
        <em>unwritten.</em>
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
        The page you are looking for doesn’t exist or has wandered into another realm of the atelier.
      </p>

      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Link href="/" className="button button-dark">
          Return to Studio <span>↗</span>
        </Link>
        <Link href="/work" className="text-link" style={{ alignSelf: 'center' }}>
          Explore Selected Work <span>↗</span>
        </Link>
      </div>
    </main>
  );
}

