'use client';

import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const pathname = usePathname();

  const navPillRef = useRef(null);
  const indicatorRef = useRef(null);
  const linksRef = useRef({});

  // Sync theme with localStorage & document.body
  useEffect(() => {
    const isBodyDark = document.body.classList.contains('dark');
    setIsDark(isBodyDark);

    const handleThemeChange = () => {
      setIsDark(document.body.classList.contains('dark'));
    };

    window.addEventListener('themechange', handleThemeChange);
    return () => window.removeEventListener('themechange', handleThemeChange);
  }, []);

  const toggleTheme = () => {
    const nextDark = !document.body.classList.contains('dark');
    if (nextDark) {
      document.body.classList.add('dark');
      localStorage.setItem('midnight-theme', 'dark');
    } else {
      document.body.classList.remove('dark');
      localStorage.setItem('midnight-theme', 'light');
    }
    setIsDark(nextDark);
    window.dispatchEvent(new Event('themechange'));
  };

  // Scrolled state
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Move indicator helper
  const moveIndicator = (target) => {
    const navPill = navPillRef.current;
    const indicator = indicatorRef.current;
    if (!navPill || !indicator) return;

    if (!target) {
      indicator.style.opacity = '0';
      return;
    }

    const pillRect = navPill.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();
    const x = targetRect.left - pillRect.left;
    const y = targetRect.top - pillRect.top;

    indicator.style.width = `${targetRect.width}px`;
    indicator.style.height = `${targetRect.height}px`;
    indicator.style.transform = `translate(${x}px, ${y}px)`;
    indicator.style.opacity = '1';
  };

  // Scrollspy & Active Section on Homepage
  useEffect(() => {
    if (pathname !== '/') {
      // If on sub-page, highlight the matching page link
      const matchingKey = pathname.replace('/', '');
      const targetEl = linksRef.current[matchingKey];
      if (targetEl) {
        moveIndicator(targetEl);
      } else {
        moveIndicator(null);
      }
      return;
    }

    const sectionIds = ['about', 'education', 'work', 'skills'];

    const handleScrollSpy = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near top hero section, clear active indicator
      if (scrollY < 140) {
        setActiveSection('');
        moveIndicator(null);
        return;
      }

      let active = null;
      // Evaluate from bottom section to top section
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        // Section is in active reading view
        if (rect.top <= windowHeight * 0.45 && rect.bottom >= 100) {
          active = id;
          break;
        }
      }

      // If scrolled to the bottom of the page, ensure last section is active
      if (scrollY + windowHeight >= docHeight - 50) {
        active = sectionIds[sectionIds.length - 1];
      }

      setActiveSection(active || '');
      if (active && linksRef.current[active]) {
        moveIndicator(linksRef.current[active]);
      } else if (!active) {
        moveIndicator(null);
      }
    };

    // Check hash on initial mount or hashchange (e.g. #work)
    const checkHash = () => {
      const hash = window.location.hash.replace('#', '');
      if (sectionIds.includes(hash)) {
        setActiveSection(hash);
        if (linksRef.current[hash]) {
          moveIndicator(linksRef.current[hash]);
          return true;
        }
      }
      return false;
    };

    // Initial check on mount
    const timer = setTimeout(() => {
      if (!checkHash()) {
        handleScrollSpy();
      }
    }, 120);

    const onScroll = () => {
      window.requestAnimationFrame(handleScrollSpy);
    };

    const onResize = () => {
      handleScrollSpy();
    };

    const onHashChange = () => {
      if (!checkHash()) {
        handleScrollSpy();
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('hashchange', onHashChange);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [pathname]);

  const navLinks = [
    { label: 'About', href: pathname === '/' ? '#about' : '/about', id: 'about' },
    { label: 'Education', href: pathname === '/' ? '#education' : '/#education', id: 'education' },
    { label: 'Work', href: pathname === '/' ? '#work' : '/work', id: 'work' },
    { label: 'Skills', href: pathname === '/' ? '#skills' : '/#skills', id: 'skills' },
    { label: 'Resume', href: '/resume', id: 'resume' },
  ];

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`} data-header>
      <Link href="/" className="wordmark" aria-label="Kavi Priya Mohan home">
        <span>KP</span> Kavi Priya Mohan
      </Link>

      <button
        className="menu-toggle"
        aria-expanded={menuOpen}
        aria-controls="site-nav"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        Menu <span className="menu-icon">{menuOpen ? '−' : '+'}</span>
      </button>

      <nav
        id="site-nav"
        className={`site-nav ${menuOpen ? 'open' : ''}`}
        aria-label="Main navigation"
      >
        <div
          className="nav-pill"
          data-nav-pill
          ref={navPillRef}
          onMouseLeave={() => {
            const currentEl = linksRef.current[activeSection] || (pathname !== '/' && linksRef.current[pathname.replace('/', '')]);
            moveIndicator(currentEl || null);
          }}
        >
          <span
            className="nav-indicator"
            aria-hidden="true"
            data-nav-indicator
            ref={indicatorRef}
          ></span>

          {navLinks.map((link) => {
            const isActive =
              (pathname === '/' && activeSection === link.id) ||
              (pathname !== '/' && pathname.startsWith(`/${link.id}`));

            return (
              <Link
                key={link.id}
                href={link.href}
                className={`nav-link ${isActive ? 'is-active' : ''}`}
                ref={(el) => (linksRef.current[link.id] = el)}
                onMouseEnter={(e) => moveIndicator(e.currentTarget)}
                onClick={() => {
                  setMenuOpen(false);
                  if (pathname === '/' && link.href.startsWith('#')) {
                    setActiveSection(link.id);
                    moveIndicator(linksRef.current[link.id]);
                  }
                }}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <Link
          href={pathname === '/' ? '#contact' : '/contact'}
          className="nav-cta"
          onClick={() => setMenuOpen(false)}
        >
          Let&apos;s talk <span>↗</span>
        </Link>
      </nav>

      <button
        className="theme-toggle"
        type="button"
        aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        data-theme-toggle
        onClick={toggleTheme}
      >
        {isDark ? '☼' : '◐'}
      </button>
    </header>
  );
}

