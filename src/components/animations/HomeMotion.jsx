'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function HomeMotion() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const heroItems = document.querySelectorAll('[data-hero-enter]');
    const sections = document.querySelectorAll('[data-gsap-section]');

    if (motionQuery.matches) {
      heroItems.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      sections.forEach((sec) => {
        sec.querySelectorAll('[data-gsap-stagger]').forEach((el) => {
          el.style.opacity = '1';
          el.style.transform = 'none';
        });
      });
      return;
    }

    const revealedSections = new WeakSet();
    const revealSection = (sec) => {
      if (revealedSections.has(sec)) return;
      revealedSections.add(sec);

      const items = sec.querySelectorAll('[data-gsap-stagger]');
      if (items.length) {
        gsap.fromTo(
          items,
          { y: 14, opacity: 0.42 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            ease: 'power2.out',
            stagger: 0.04,
            clearProps: 'transform,opacity',
          }
        );
      }

      const gauges = sec.querySelectorAll('.dreamy-edu__gauge-fill');
      if (gauges.length) {
        const circumference = 2 * Math.PI * 26;
        gauges.forEach((circle, idx) => {
          const targetOffset = parseFloat(circle.getAttribute('stroke-dashoffset') || '0');
          gsap.fromTo(
            circle,
            { strokeDashoffset: circumference },
            {
              strokeDashoffset: targetOffset,
              duration: 0.95,
              delay: 0.12 + idx * 0.1,
              ease: 'power2.out',
            }
          );
        });
      }
    };

    const ctx = gsap.context(() => {
      // 1. Snappy non-blocking hero entrance
      if (heroItems.length) {
        gsap.fromTo(
          heroItems,
          { y: 12 },
          {
            y: 0,
            duration: 0.5,
            ease: 'power3.out',
            stagger: 0.045,
            clearProps: 'transform',
          }
        );
      }

      // 2. Subtle atmospheric scrub depth in Hero & About portrait
      const heroHalo = document.querySelector('.dreamy-hero__halo');
      if (heroHalo) {
        gsap.to(heroHalo, {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: '.dreamy-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.9,
          },
        });
      }

      const orbitOne = document.querySelector('.dreamy-about__orbit--one');
      const orbitTwo = document.querySelector('.dreamy-about__orbit--two');
      if (orbitOne) {
        gsap.to(orbitOne, {
          rotation: 36,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        });
      }
      if (orbitTwo) {
        gsap.to(orbitTwo, {
          rotation: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: '#about',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.1,
          },
        });
      }

      // 3. Staggered section choreography via ScrollTrigger
      sections.forEach((sec) => {
        ScrollTrigger.create({
          trigger: sec,
          start: 'top 90%',
          once: true,
          onEnter: () => revealSection(sec),
        });
      });
    });

    // Safety fallback observer so hash jumps / instant scrolls always reveal cleanly
    const fallbackObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealSection(entry.target);
            fallbackObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '80px 0px' }
    );
    sections.forEach((sec) => fallbackObserver.observe(sec));

    const rafRefresh = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafRefresh);
      fallbackObserver.disconnect();
      ctx.revert();
    };
  }, []);

  return null;
}
