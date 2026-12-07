'use client';

import { useEffect, useState, useRef, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [isDark, setIsDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const pathname = usePathname();

  const headerRef = useRef(null);
  const navPillRef = useRef(null);
  const indicatorRef = useRef(null);
  const linksRef = useRef({});

  // Sync theme with localStorage & document classes without flash
  useEffect(() => {
    const syncState = () => {
      const dark =
        document.documentElement.classList.contains('dark') ||
        document.body.classList.contains('dark');
      document.body.classList.toggle('dark', dark);
      document.body.setAttribute('data-theme', dark ? 'dark' : 'light');
      setIsDark(dark);
    };
    syncState();
    window.addEventListener('themechange', syncState);
    return () => window.removeEventListener('themechange', syncState);
  }, []);

  const toggleTheme = () => {
    const applyTheme = () => {
      const nextDark = !document.documentElement.classList.contains('dark');
      const root = document.documentElement;
      if (nextDark) {
        root.classList.add('dark');
        root.setAttribute('data-theme', 'dark');
        document.body.classList.add('dark');
        document.body.setAttribute('data-theme', 'dark');
        localStorage.setItem('midnight-theme', 'dark');
      } else {
        root.classList.remove('dark');
        root.setAttribute('data-theme', 'light');
        document.body.classList.remove('dark');
        document.body.setAttribute('data-theme', 'light');
        localStorage.setItem('midnight-theme', 'light');
      }
      setIsDark(nextDark);
      window.dispatchEvent(new Event('themechange'));
    };

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (
      typeof document !== 'undefined' &&
      typeof document.startViewTransition === 'function' &&
      !reducedMotion
    ) {
      const vt = document.startViewTransition(applyTheme);
      vt.updateCallbackDone?.catch(() => {});
      vt.ready?.catch(() => {});
      vt.finished?.catch(() => {});
    } else {
      applyTheme();
    }
  };

  // Close mobile drawer on Escape or outside click
  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };

    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [menuOpen]);

  // Scrolled state
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    const x = targetRect.left - pillRect.left - navPill.clientLeft;
    const y = targetRect.top - pillRect.top - navPill.clientTop;

    indicator.style.width = `${targetRect.width}px`;
    indicator.style.height = `${targetRect.height}px`;
    indicator.style.transform = `translate(${x}px, ${y}px)`;
    indicator.style.opacity = '1';
  };

  const navLinks = useMemo(
    () => [
      { label: 'About', href: pathname === '/' ? '#about' : '/about', id: 'about' },
      { label: 'Experience', href: pathname === '/' ? '#experience' : '/#experience', id: 'experience' },
      { label: 'Education', href: pathname === '/' ? '#education' : '/#education', id: 'education' },
      { label: 'Work', href: pathname === '/' ? '#work' : '/work', id: 'work' },
      { label: 'Skills', href: pathname === '/' ? '#skills' : '/#skills', id: 'skills' },
      { label: 'Resume', href: '/resume', id: 'resume' },
    ],
    [pathname]
  );

  // Scrollspy & active subpage sync
  useEffect(() => {
    if (pathname !== '/') {
      const matched = navLinks.find(
        (link) => pathname === `/${link.id}` || pathname.startsWith(`/${link.id}/`)
      );
      if (matched && linksRef.current[matched.id]) {
        setActiveSection(matched.id);
        moveIndicator(linksRef.current[matched.id]);
      } else {
        setActiveSection('');
        moveIndicator(null);
      }

      const onResize = () => {
        if (matched && linksRef.current[matched.id]) {
          moveIndicator(linksRef.current[matched.id]);
        }
      };
      window.addEventListener('resize', onResize, { passive: true });
      return () => window.removeEventListener('resize', onResize);
    }

    const sectionIds = ['about', 'experience', 'education', 'work', 'skills'];

    const handleScrollSpy = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;

      if (scrollY < 120) {
        setActiveSection('');
        moveIndicator(null);
        return;
      }

      const focalLine = Math.min(180, windowHeight * 0.25);
      let active = null;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= focalLine && rect.bottom > focalLine) {
          active = id;
          break;
        }
      }

      if (!active) {
        let maxVisible = 0;
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          const visibleH = Math.max(0, Math.min(windowHeight, rect.bottom) - Math.max(0, rect.top));
          if (visibleH > maxVisible) {
            maxVisible = visibleH;
            active = id;
          }
        }
      }

      setActiveSection(active || '');
      if (active && linksRef.current[active]) {
        moveIndicator(linksRef.current[active]);
      } else {
        moveIndicator(null);
      }
    };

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

    const timer = setTimeout(() => {
      if (!checkHash()) {
        handleScrollSpy();
      }
    }, 100);

    const onScroll = () => window.requestAnimationFrame(handleScrollSpy);
    const onResize = () => handleScrollSpy();
    const onHashChange = () => {
      if (!checkHash()) handleScrollSpy();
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
  }, [pathname, navLinks]);

  return (
    <header ref={headerRef} className={`site-header ${scrolled ? 'scrolled' : ''}`} data-header>
      <Link href="/" className="wordmark" aria-label="Kavi Priya Mohan home">
        <span>KP</span> Kavi Priya Mohan
      </Link>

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
            const currentEl =
              linksRef.current[activeSection] ||
              (pathname !== '/' &&
                linksRef.current[
                navLinks.find(
                  (l) => pathname === `/${l.id}` || pathname.startsWith(`/${l.id}/`)
                )?.id
                ]);
            moveIndicator(currentEl || null);
          }}
        >
          <span
            className="nav-indicator"
            aria-hidden="true"
            data-nav-indicator
            ref={indicatorRef}
          />

          {navLinks.map((link) => {
            const isActive =
              (pathname === '/' && activeSection === link.id) ||
              (pathname !== '/' &&
                (pathname === `/${link.id}` || pathname.startsWith(`/${link.id}/`)));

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
          Let&apos;s talk <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </nav>

      <div className="header-controls">
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span>Menu</span>
          {menuOpen ? <X size={15} aria-hidden="true" /> : <Menu size={15} aria-hidden="true" />}
        </button>

        <button
          className="theme-toggle"
          type="button"
          aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          data-theme-toggle
          onClick={toggleTheme}
        >
          {isDark ? <Sun size={17} strokeWidth={2} aria-hidden="true" /> : <Moon size={17} strokeWidth={2} aria-hidden="true" />}
        </button>
      </div>
    </header>
  );
}
