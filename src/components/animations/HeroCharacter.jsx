'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function HeroCharacter() {
  const artRef = useRef(null);

  useEffect(() => {
    const art = artRef.current;
    if (!art) return;

    const canParallax =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canParallax) return;

    let ticking = false;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let animId = null;

    const updateParallax = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;

      art.style.setProperty('--hero-px', `${currentX.toFixed(2)}px`);
      art.style.setProperty('--hero-py', `${currentY.toFixed(2)}px`);
      art.style.setProperty('--hero-ry', `${(currentX * 0.6).toFixed(2)}deg`);
      art.style.setProperty('--hero-rx', `${(-currentY * 0.6).toFixed(2)}deg`);

      if (Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05) {
        animId = requestAnimationFrame(updateParallax);
      } else {
        ticking = false;
      }
    };

    const onPointerMove = (e) => {
      const rect = art.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      targetX = nx * 14;
      targetY = ny * 10;

      if (!ticking) {
        ticking = true;
        animId = requestAnimationFrame(updateParallax);
      }
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    art.addEventListener('pointermove', onPointerMove, { passive: true });
    art.addEventListener('pointerleave', onPointerLeave);

    return () => {
      art.removeEventListener('pointermove', onPointerMove);
      art.removeEventListener('pointerleave', onPointerLeave);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      ref={artRef}
      className="hero-art reveal"
      aria-label="3D illustration of Kavi Priya Mohan coding at a lavender laptop"
      role="img"
    >
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-stage" data-hero-stage>
        <Image
          className="hero-character-img"
          src="/assets/images/hero_character_3d.png"
          alt="3D character illustration of Kavi Priya Mohan, Full Stack Developer and UI/UX Designer"
          width={520}
          height={520}
          priority
        />
        <div className="hero-floor-shadow" aria-hidden="true" />
        <span className="hero-prop hero-prop--star1" aria-hidden="true">✦</span>
        <span className="hero-prop hero-prop--star2" aria-hidden="true">✦</span>
        <span className="hero-prop hero-prop--badge" aria-hidden="true">&lt;/&gt;</span>
      </div>
      <p className="art-caption">
        a little studio<br />for big ideas
      </p>
    </div>
  );
}

