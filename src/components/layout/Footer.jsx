'use client';

import Link from 'next/link';
import { Sparkles, ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <span className="site-footer__title">
            <span className="site-footer__badge" aria-hidden="true">
              <Sparkles size={14} />
            </span>
            Midnight Atelier
          </span>
          <p className="site-footer__copy">
            © <span data-year>{currentYear}</span> Kavi Priya Mohan · Full Stack Developer &amp; UI/UX Designer.
          </p>
        </div>

        <nav className="site-footer__links" aria-label="Footer navigation">
          <Link href="/about" className="site-footer__link">
            About
          </Link>
          <Link href="/work" className="site-footer__link">
            Work
          </Link>
          <Link href="/resume" className="site-footer__link">
            Resume
          </Link>
          <Link href="/contact" className="site-footer__link">
            Contact
          </Link>
          <a
            href="https://github.com/Kavi-Priya1309"
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer__link"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/kavi-priya-mohan-258953281/"
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer__link"
          >
            LinkedIn
          </a>
        </nav>

        <button
          type="button"
          className="site-footer__top"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
        >
          <span>Top</span>
          <ArrowUp size={13} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
