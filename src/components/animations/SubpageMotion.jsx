'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function SubpageMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined' || pathname === '/') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const subpage = document.querySelector('.dreamy-subpage, .dreamy-status-page');
    if (!subpage) return;

    const animTargets = subpage.querySelectorAll(
      '.dreamy-subpage__header, .dreamy-about-page__grid > *, .dreamy-filter-bar, .dreamy-gallery-card, .dreamy-case__meta-card, .dreamy-case__stage, .dreamy-case__panel, .dreamy-case__pager, .dreamy-resume__banner, .dreamy-resume__card, .dreamy-contact-page__grid > *, .dreamy-status-card'
    );

    if (motionQuery.matches) {
      subpage.style.opacity = '1';
      subpage.style.transform = 'none';
      animTargets.forEach((el) => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      });
      return;
    }

    const revealed = new WeakSet();
    const ctx = gsap.context(() => {
      // Snappy route transition lift (never stalls above-the-fold readability)
      gsap.fromTo(
        subpage,
        { y: 8 },
        {
          y: 0,
          duration: 0.34,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );

      const aboveFold = [];
      const belowFold = [];
      const viewportLimit = window.innerHeight * 0.94;

      animTargets.forEach((el) => {
        if (el.getBoundingClientRect().top <= viewportLimit) {
          aboveFold.push(el);
        } else {
          belowFold.push(el);
        }
      });

      if (aboveFold.length) {
        aboveFold.forEach((el) => revealed.add(el));
        gsap.fromTo(
          aboveFold,
          { y: 10 },
          {
            y: 0,
            duration: 0.36,
            ease: 'power2.out',
            stagger: 0.035,
            clearProps: 'transform',
          }
        );
      }

      belowFold.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: 'top 92%',
          once: true,
          onEnter: () => {
            if (revealed.has(el)) return;
            revealed.add(el);
            gsap.fromTo(
              el,
              { y: 14, opacity: 0.45 },
              {
                y: 0,
                opacity: 1,
                duration: 0.38,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
              }
            );
          },
        });
      });
    }, subpage);

    const rafRefresh = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafRefresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
