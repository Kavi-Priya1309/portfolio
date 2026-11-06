'use client';

import { useEffect, useRef } from 'react';

export default function AuraCursor() {
  const dotRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const canUse =
      window.matchMedia('(pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!canUse) return;

    document.body.classList.add('custom-cursor');
    const dot = dotRef.current;
    const follower = followerRef.current;
    if (!dot || !follower) return;

    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;
    let visible = false;
    let lastStarX = 0;
    let lastStarY = 0;
    let starCount = 0;
    const maxStars = 6;
    const activeStars = [];
    let animId = null;

    const onPointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      visible = true;
      dot.style.transform = `translate(${targetX}px, ${targetY}px)`;

      if (Math.hypot(targetX - lastStarX, targetY - lastStarY) > 48) {
        if (activeStars.length >= maxStars) {
          const oldStar = activeStars.shift();
          if (oldStar && oldStar.parentNode) oldStar.remove();
        }
        const star = document.createElement('span');
        star.className = 'cursor-star';
        star.textContent = starCount++ % 3 === 0 ? '✦' : '✧';
        star.style.left = `${targetX}px`;
        star.style.top = `${targetY}px`;
        star.style.setProperty(
          '--star-rotation',
          `${(starCount % 2 ? -1 : 1) * (12 + (starCount % 5) * 7)}deg`
        );
        star.style.setProperty('--star-scale', `${0.65 + (starCount % 4) * 0.12}`);
        document.body.appendChild(star);
        activeStars.push(star);

        window.setTimeout(() => {
          const idx = activeStars.indexOf(star);
          if (idx !== -1) activeStars.splice(idx, 1);
          if (star.parentNode) star.remove();
        }, 720);

        lastStarX = targetX;
        lastStarY = targetY;
      }
    };

    const onMouseLeave = () => {
      visible = false;
      follower.classList.remove('is-visible');
      dot.style.opacity = '0';
    };

    const onMouseEnter = () => {
      visible = true;
      follower.classList.add('is-visible');
      dot.style.opacity = '1';
    };

    const followLoop = () => {
      x += (targetX - x) * 0.15;
      y += (targetY - y) * 0.15;
      follower.style.transform = `translate(${x}px, ${y}px)`;
      follower.classList.toggle('is-visible', visible);
      animId = requestAnimationFrame(followLoop);
    };
    animId = requestAnimationFrame(followLoop);

    // Interactive hover highlights using event delegation (SPA-safe & no listener leaks)
    const onPointerOver = (e) => {
      const target = e.target;
      if (!target || !follower) return;

      const isInput = target.closest('input, textarea, select, [contenteditable="true"]');
      if (isInput) {
        follower.style.opacity = '0';
        dot.style.opacity = '0';
        return;
      } else {
        dot.style.opacity = '1';
        follower.style.opacity = visible ? '1' : '0';
      }

      const isProject = target.closest('.project-card');
      const isInteractive = target.closest('a, button, .button, .nav-cta, [role="button"]');

      follower.classList.toggle('project-hover', !!isProject);
      follower.classList.toggle('active', !!isInteractive && !isProject);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerover', onPointerOver, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      document.body.classList.remove('custom-cursor');
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerover', onPointerOver);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      activeStars.forEach((s) => s.parentNode && s.remove());
    };
  }, []);

  return (
    <>
      <span ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <span ref={followerRef} className="cursor-follower" aria-hidden="true" />
    </>
  );
}

