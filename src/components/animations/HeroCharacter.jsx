'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import HeroAmbient3D from '@/components/animations/HeroAmbient3D';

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
      art.style.setProperty('--hero-ry', `${(currentX * 0.55).toFixed(2)}deg`);
      art.style.setProperty('--hero-rx', `${(-currentY * 0.55).toFixed(2)}deg`);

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
      targetX = nx * 16;
      targetY = ny * 12;

      if (!ticking) {
        ticking = true;
        animId = requestAnimationFrame(updateParallax);
      }
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!ticking) {
        ticking = true;
        animId = requestAnimationFrame(updateParallax);
      }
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
      className="dreamy-hero__visual"
      data-hero-enter
    >
      <div className="dreamy-hero__halo" aria-hidden="true" />
      <HeroAmbient3D />

      <div className="dreamy-hero__glass-frame">
        <div className="hero-stage" data-hero-stage>
          <Image
            className="hero-character-img"
            src="/assets/images/hero_character_3d.webp"
            alt="3D character illustration of Kavi Priya Mohan, Full Stack Developer and UI/UX Designer"
            width={520}
            height={520}
            priority
          />
          <div className="hero-floor-shadow" aria-hidden="true" />
        </div>

        <span className="dreamy-float-chip dreamy-float-chip--tl" aria-hidden="true">
          <i /> Full-Stack
        </span>
        <span className="dreamy-float-chip dreamy-float-chip--br" aria-hidden="true">
          &lt;/&gt; UI / UX
        </span>
        <span className="hero-prop hero-prop--star1" aria-hidden="true">✦</span>
        <span className="hero-prop hero-prop--star2" aria-hidden="true">✦</span>
      </div>

      <p className="dreamy-hero__caption">
        a little studio <em>for big ideas</em>
      </p>
    </div>
  );
}
