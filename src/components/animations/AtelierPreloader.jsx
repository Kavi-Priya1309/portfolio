'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

// Deterministic particle positions for ambient stardust without hydration discrepancies
const PARTICLES = [
  { x: 14, y: 72, size: 4, delay: 0.1, duration: 3.4 },
  { x: 22, y: 44, size: 5, delay: 0.7, duration: 3.8 },
  { x: 30, y: 82, size: 3, delay: 1.3, duration: 4.0 },
  { x: 40, y: 62, size: 6, delay: 0.3, duration: 3.6 },
  { x: 50, y: 32, size: 4, delay: 1.0, duration: 3.9 },
  { x: 60, y: 78, size: 5, delay: 0.5, duration: 3.5 },
  { x: 70, y: 48, size: 3, delay: 1.5, duration: 4.2 },
  { x: 78, y: 84, size: 6, delay: 0.2, duration: 3.7 },
  { x: 86, y: 40, size: 4, delay: 1.2, duration: 4.0 },
  { x: 18, y: 26, size: 3, delay: 1.9, duration: 3.8 },
  { x: 82, y: 24, size: 4, delay: 1.7, duration: 3.6 },
  { x: 46, y: 86, size: 5, delay: 0.8, duration: 3.9 },
  { x: 64, y: 18, size: 3, delay: 2.1, duration: 4.1 },
  { x: 36, y: 16, size: 4, delay: 1.4, duration: 3.5 },
  { x: 10, y: 56, size: 5, delay: 0.6, duration: 3.7 },
  { x: 90, y: 68, size: 3, delay: 2.0, duration: 4.0 },
];

// Exact name words structured to prevent mid-word wrapping and enable choreographed reveals
const WORDS = [
  { text: 'KAVI', chars: ['K', 'A', 'V', 'I'], key: 'kavi' },
  { text: 'PRIYA', chars: ['P', 'R', 'I', 'Y', 'A'], key: 'priya' },
  { text: 'MOHAN', chars: ['M', 'O', 'H', 'A', 'N'], key: 'mohan' },
];

export default function AtelierPreloader() {
  const [isGone, setIsGone] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(null);
  const loaderRef = useRef(null);

  useEffect(() => {
    const loader = loaderRef.current;
    if (!loader) return;

    // 1. Theme Detection & Synchronization (Match saved preference or system default)
    let isDark = true;
    try {
      const saved = localStorage.getItem('midnight-theme');
      if (saved === 'dark') {
        isDark = true;
      } else if (saved === 'light') {
        isDark = false;
      } else {
        isDark =
          document.documentElement.classList.contains('dark') ||
          document.body.classList.contains('dark') ||
          window.matchMedia('(prefers-color-scheme: dark)').matches;
      }
    } catch (e) {
      isDark = true;
    }

    const themeStr = isDark ? 'dark' : 'light';
    setCurrentTheme(themeStr);

    // Synchronize both <html> and <body> immediately to prevent theme flashing
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
      document.body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
      document.body.classList.remove('dark');
    }

    // 2. Lifecycle & Reduced-Motion Checks (Never block reduced-motion or repeat visits)
    let visited = false;
    try {
      visited = Boolean(sessionStorage.getItem('midnight-atelier-visited'));
    } catch (e) { }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    if (visited || motionQuery.matches) {
      try {
        sessionStorage.setItem('midnight-atelier-visited', 'true');
      } catch (e) { }
      root.classList.add('atelier-visited');
      document.body.classList.remove('preloader-active');
      setIsGone(true);
      return;
    }

    try {
      sessionStorage.setItem('midnight-atelier-visited', 'true');
    } catch (e) { }
    document.body.classList.add('preloader-active');

    // 3. Removal, Skip & Cleanup Lifecycle Handlers
    let safetyTimer = null;
    let isCleaned = false;
    let ctx = null;

    const removeLoader = () => {
      if (isCleaned) return;
      isCleaned = true;
      if (safetyTimer) clearTimeout(safetyTimer);
      root.classList.add('atelier-visited');
      if (loader) loader.classList.add('is-gone');
      document.body.classList.remove('preloader-active');
      setIsGone(true);
    };

    const dismissNow = () => {
      if (isCleaned) return;
      if (ctx) {
        ctx.revert();
      }
      removeLoader();
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        dismissNow();
      }
    };

    const onMotionChange = (e) => {
      if (e.matches) {
        dismissNow();
      }
    };

    const onPageHide = () => {
      document.body.classList.remove('preloader-active');
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pagehide', onPageHide);
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', onMotionChange);
    }

    // Fail-safe timeout guarantees the preloader can never hang or trap the visitor
    safetyTimer = setTimeout(dismissNow, 2800);

    // 4. GSAP Choreographed Animation Timeline (Target: ~2.0 seconds crisp sequence)
    ctx = gsap.context(() => {
      const glow = loader.querySelector('.atelier-loader__glow');
      const emblem = loader.querySelector('.atelier-loader__emblem');
      const kaviChars = loader.querySelectorAll('.atelier-loader__char--kavi');
      const priyaChars = loader.querySelectorAll('.atelier-loader__char--priya');
      const mohanChars = loader.querySelectorAll('.atelier-loader__char--mohan');
      const allChars = loader.querySelectorAll('.atelier-loader__char');
      const divider = loader.querySelector('.atelier-loader__divider');
      const role = loader.querySelector('.atelier-loader__role');
      const curtainTop = loader.querySelector('.atelier-loader__curtain--top');
      const curtainBottom = loader.querySelector('.atelier-loader__curtain--bottom');

      const tl = gsap.timeline({
        onComplete: removeLoader,
      });

      gsap.set(allChars, { y: 22, opacity: 0, scale: 0.95 });
      gsap.set(emblem, { scale: 0, opacity: 0, rotation: -20 });
      gsap.set(divider, { scaleX: 0, opacity: 0 });
      gsap.set(role, { y: 12, opacity: 0 });
      gsap.set(glow, { scale: 0.8, opacity: 0 });

      // Step 1 (0.00s – 0.42s): Ambient glow & crystal emblem
      tl.to(glow, { scale: 1.12, opacity: 1, duration: 0.45, ease: 'power2.out' }, 0);
      tl.to(
        emblem,
        { scale: 1, opacity: 1, rotation: 0, duration: 0.38, ease: 'back.out(1.7)' },
        0.05
      );

      // Step 2 (0.28s – 0.62s): KAVI staggered letter reveal
      tl.to(
        kaviChars,
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: 'power3.out',
          stagger: 0.04,
        },
        0.28
      );

      // Step 3 (0.50s – 0.98s): PRIYA & MOHAN
      tl.to(
        priyaChars,
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.28,
          ease: 'power3.out',
          stagger: 0.036,
        },
        0.50
      );

      tl.to(
        mohanChars,
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.28,
          ease: 'power3.out',
          stagger: 0.036,
        },
        0.72
      );

      // Step 4 (0.95s – 1.35s): Horizon divider & role subtitle
      tl.to(divider, { scaleX: 1, opacity: 1, duration: 0.32, ease: 'power2.out' }, 0.95);
      tl.to(role, { y: 0, opacity: 1, duration: 0.3, ease: 'power2.out' }, 1.04);

      // Step 5 (1.55s – 2.04s): Smooth curtain lift into homepage
      tl.to(
        [emblem, allChars, divider, role],
        {
          y: -14,
          opacity: 0,
          duration: 0.22,
          ease: 'power2.in',
          stagger: 0.006,
        },
        1.55
      );

      tl.to(
        curtainTop,
        {
          yPercent: -100,
          duration: 0.42,
          ease: 'power3.inOut',
        },
        1.62
      );

      tl.to(
        curtainBottom,
        {
          yPercent: 100,
          duration: 0.42,
          ease: 'power3.inOut',
        },
        1.62
      );

      tl.to(
        loader,
        {
          opacity: 0,
          duration: 0.16,
          ease: 'none',
        },
        1.88
      );
    }, loaderRef);

    return () => {
      if (safetyTimer) clearTimeout(safetyTimer);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pagehide', onPageHide);
      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', onMotionChange);
      }
      if (ctx) ctx.revert();
      document.body.classList.remove('preloader-active');
    };
  }, []);

  if (isGone) return null;

  return (
    <div
      ref={loaderRef}
      className={`atelier-loader ${currentTheme ? `atelier-loader--${currentTheme}` : ''}`}
      data-atelier-loader
      {...(currentTheme ? { 'data-theme': currentTheme } : {})}
      role="status"
      aria-live="polite"
      aria-label="Kavi Priya Mohan — Midnight Atelier"
    >
      <span className="atelier-loader__sr-text">Kavi Priya Mohan — Midnight Atelier</span>

      {/* Screen curtain shutters for cinematic opening reveal */}
      <div className="atelier-loader__curtain atelier-loader__curtain--top" aria-hidden="true" />
      <div className="atelier-loader__curtain atelier-loader__curtain--bottom" aria-hidden="true" />

      {/* Ambient glowing radial halo */}
      <div className="atelier-loader__glow" aria-hidden="true" />

      {/* Subtle floating light particles */}
      <div className="atelier-loader__particles" aria-hidden="true">
        {PARTICLES.map((p, index) => (
          <span
            key={index}
            className="atelier-loader__particle"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
            }}
          />
        ))}
      </div>

      {/* Center Stage: Monogram Emblem, Name Typography & Role Subtitle */}
      <div className="atelier-loader__center" aria-hidden="true">
        <div className="atelier-loader__emblem">
          <span className="atelier-loader__sparkle">✦</span>
        </div>

        <div className="atelier-loader__title-wrapper">
          <p className="atelier-loader__name">
            {WORDS.map((word) => (
              <span
                key={word.key}
                className={`atelier-loader__word atelier-loader__word--${word.key}`}
                data-word={word.key}
              >
                {word.chars.map((char, cIdx) => (
                  <span
                    key={cIdx}
                    className={`atelier-loader__char atelier-loader__char--${word.key}`}
                    data-char={char}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </p>
        </div>

        <div className="atelier-loader__divider">
          <span className="atelier-loader__divider-line" />
          <span className="atelier-loader__divider-gem">◆</span>
          <span className="atelier-loader__divider-line" />
        </div>

        <p className="atelier-loader__role">
          <span>FULL STACK DEVELOPER</span>
          <span className="atelier-loader__dot">·</span>
          <span>UI/UX DESIGNER</span>
        </p>
      </div>
    </div>
  );
}
