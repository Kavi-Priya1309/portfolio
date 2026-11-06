'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function AtelierPreloader() {
  const [isGone, setIsGone] = useState(false);
  const loaderRef = useRef(null);

  useEffect(() => {
    const loader = loaderRef.current;
    if (!loader) return;

    const visited = sessionStorage.getItem('midnight-atelier-visited');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (visited || reduceMotion) {
      setIsGone(true);
      document.body.classList.remove('preloader-active');
      return;
    }

    sessionStorage.setItem('midnight-atelier-visited', 'true');
    document.body.classList.add('preloader-active');

    const name = loader.querySelector('.atelier-loader__name');
    const letters = loader.querySelectorAll('.atelier-loader__name span');
    const slices = loader.querySelectorAll('.atelier-loader__slices i');
    const frame = loader.querySelector('.atelier-loader__frame');
    const framePanels = loader.querySelectorAll('.atelier-loader__frame-panel');
    const frameWindow = loader.querySelector('.atelier-loader__frame-window');

    let safetyTimer = null;
    const removeLoader = () => {
      if (safetyTimer) clearTimeout(safetyTimer);
      if (loader) loader.classList.add('is-gone');
      document.body.classList.remove('preloader-active');
      setIsGone(true);
    };

    safetyTimer = setTimeout(removeLoader, 4200);

    const ctx = gsap.context(() => {
      const openFrame = (tl) => {
        tl.add('frame-start');
        tl.call(() => {
          if (frame) frame.classList.add('is-active');
        });
        tl.to(framePanels, {
          clipPath: 'inset(0% 0%)',
          duration: 0.84,
          ease: 'power2.out',
          stagger: 0.08,
        });
        tl.to(
          frameWindow,
          { clipPath: 'inset(0% 0%)', duration: 0.84, ease: 'power2.out' },
          '<'
        );
        tl.to(framePanels, {
          opacity: 0,
          duration: 0.08,
          ease: 'none',
          stagger: 0.04,
        });
        return 'frame-start';
      };

      const timeline = gsap.timeline({ onComplete: removeLoader });
      timeline.to(slices, {
        x: (index) => (index % 2 ? '105%' : '-105%'),
        duration: 0.68,
        ease: 'power3.inOut',
        stagger: { each: 0.035, from: 'start' },
      });
      timeline.set(name, { opacity: 1 });
      timeline.to(letters, {
        y: 0,
        opacity: 1,
        duration: 0.55,
        ease: 'power3.out',
        stagger: 0.055,
      });
      const frameStart = openFrame(timeline);
      timeline.to(
        name,
        { y: -12, opacity: 0, duration: 0.3, ease: 'power2.in' },
        frameStart
      );
    }, loaderRef);

    return () => {
      if (safetyTimer) clearTimeout(safetyTimer);
      ctx.revert();
      document.body.classList.remove('preloader-active');
    };
  }, []);

  if (isGone) return null;

  const nameLetters = [
    'K', 'A', 'V', 'I', ' ', 'P', 'R', 'I', 'Y', 'A', ' ', 'M', 'O', 'H', 'A', 'N'
  ];

  return (
    <div
      ref={loaderRef}
      className="atelier-loader"
      data-atelier-loader
      role="status"
      aria-live="polite"
      aria-label="KAVI PRIYA MOHAN"
    >
      <span className="atelier-loader__sr-text">KAVI PRIYA MOHAN</span>
      <div className="atelier-loader__name" aria-hidden="true">
        {nameLetters.map((char, index) =>
          char === ' ' ? (
            <span key={index}>&nbsp;</span>
          ) : (
            <span key={index}>{char}</span>
          )
        )}
      </div>
      <div className="atelier-loader__slices" aria-hidden="true">
        {Array.from({ length: 30 }).map((_, i) => (
          <i key={i} />
        ))}
      </div>
      <div className="atelier-loader__frame" aria-hidden="true">
        <div className="atelier-loader__frame-panel atelier-loader__frame-panel--pink" />
        <div className="atelier-loader__frame-panel atelier-loader__frame-panel--lavender" />
        <div className="atelier-loader__frame-panel atelier-loader__frame-panel--plum" />
        <div className="atelier-loader__frame-window" />
      </div>
    </div>
  );
}

