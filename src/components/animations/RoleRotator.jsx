'use client';

import { useEffect, useRef } from 'react';

export default function RoleRotator() {
  const rotatorRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const rotator = rotatorRef.current;
    const track = trackRef.current;
    if (!rotator || !track) return;

    const items = Array.from(track.querySelectorAll('.role-item'));
    const totalOriginalRoles = 6;
    if (items.length <= 1) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((item, idx) => {
        if (idx !== 0) item.style.display = 'none';
      });
      return;
    }

    const measureWidest = () => {
      let maxWidth = 0;
      items.forEach((item) => {
        const w = item.getBoundingClientRect().width;
        if (w > maxWidth) maxWidth = w;
      });
      if (maxWidth > 0) {
        rotator.style.width = `${Math.ceil(maxWidth + 4)}px`;
      }
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureWidest);
    } else {
      setTimeout(measureWidest, 100);
    }
    window.addEventListener('resize', measureWidest, { passive: true });

    let currentIndex = 0;
    let timer = null;
    const HOLD_DURATION = 2800;
    const TRANSITION_DURATION = 620;

    const stepNextRole = () => {
      if (document.hidden) return;

      currentIndex++;
      const itemHeight = items[0].getBoundingClientRect().height || 24;

      track.style.transition = `transform ${TRANSITION_DURATION}ms cubic-bezier(0.16, 1, 0.3, 1)`;
      track.style.transform = `translateY(-${currentIndex * itemHeight}px)`;

      if (currentIndex >= totalOriginalRoles) {
        setTimeout(() => {
          track.style.transition = 'none';
          track.style.transform = 'translateY(0px)';
          currentIndex = 0;
          void track.offsetHeight;
        }, TRANSITION_DURATION);
      }
    };

    const startTimer = setTimeout(() => {
      timer = setInterval(stepNextRole, HOLD_DURATION + TRANSITION_DURATION);
    }, 1200);

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      } else {
        if (!timer) {
          timer = setInterval(stepNextRole, HOLD_DURATION + TRANSITION_DURATION);
        }
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      clearTimeout(startTimer);
      if (timer) clearInterval(timer);
      window.removeEventListener('resize', measureWidest);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return (
    <span className="role-rotator" aria-hidden="true" ref={rotatorRef} data-role-rotator>
      <span className="role-track" ref={trackRef} data-role-track>
        <span className="role-item role-item--1" data-role-index="0">FULL STACK DEVELOPER</span>
        <span className="role-item role-item--2" data-role-index="1">FRONTEND DEVELOPER</span>
        <span className="role-item role-item--3" data-role-index="2">BACKEND DEVELOPER</span>
        <span className="role-item role-item--4" data-role-index="3">UI/UX DESIGNER</span>
        <span className="role-item role-item--5" data-role-index="4">WEB DEVELOPER</span>
        <span className="role-item role-item--6" data-role-index="5">APPLICATION DEVELOPER</span>
        <span className="role-item role-item--1 role-item--clone" aria-hidden="true">FULL STACK DEVELOPER</span>
      </span>
    </span>
  );
}

