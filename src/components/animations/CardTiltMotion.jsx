'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const CARD_SELECTOR = [
  '.dreamy-about__quote',
  '.dreamy-pillar',
  '.dreamy-exp__summary-card',
  '.dreamy-exp__pillar-card',
  '.dreamy-exp__resp-panel',
  '.dreamy-exp__resp-item',
  '.dreamy-edu__card',
  '.dreamy-work__hero-card',
  '.dreamy-work__card',
  '.dreamy-work__mini-pill',
  '.dreamy-skills__tab',
  '.dreamy-contact__invite-card',
  '.dreamy-contact__channel-card',
  '.contact-form',
  '.contact-success',
  '.dreamy-about-page__quote',
  '.dreamy-about-page__stage',
  '.dreamy-gallery-card',
  '.dreamy-case__meta-card',
  '.dreamy-case__stage',
  '.dreamy-case__arch-card',
  '.dreamy-case__stack-card',
  '.dreamy-case__pager-card',
  '.dreamy-resume__summary',
  '.dreamy-resume__panel',
  '.dreamy-resume__skill-box',
  '.dreamy-resume__project-card',
  '.dreamy-contact-page__note',
  '.dreamy-status-card',
].join(', ');

function resetCardTilt(card) {
  if (!card) return;
  card.style.setProperty('--tilt-x', '0deg');
  card.style.setProperty('--tilt-y', '0deg');
}

function isTiltBlocked(card) {
  if (!card) return true;
  if (card.classList.contains('contact-form')) {
    const stage = card.closest('.contact-form-stage');
    if (stage && (stage.classList.contains('is-shattering') || stage.classList.contains('is-sent'))) {
      return true;
    }
  }
  if (card.classList.contains('contact-success')) {
    const stage = card.closest('.contact-form-stage');
    if (!stage || !stage.classList.contains('is-sent')) {
      return true;
    }
  }
  return false;
}

export default function CardTiltMotion() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: fine)');

    let activeCard = null;
    let focusedCard = null;

    const clearPointerCard = () => {
      if (activeCard) {
        resetCardTilt(activeCard);
        activeCard = null;
      }
    };

    const onPointerMove = (e) => {
      if (motionQuery.matches || !pointerQuery.matches) {
        clearPointerCard();
        return;
      }

      const target = e.target instanceof Element ? e.target.closest(CARD_SELECTOR) : null;

      if (!target || isTiltBlocked(target)) {
        clearPointerCard();
        return;
      }

      if (activeCard && activeCard !== target) {
        resetCardTilt(activeCard);
      }
      activeCard = target;

      const rect = target.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      // Reference Tools & Stack perspective tilt: pushed corner tilts inward smoothly
      target.style.setProperty('--tilt-y', `${(nx * 8).toFixed(2)}deg`);
      target.style.setProperty('--tilt-x', `${(-ny * 8).toFixed(2)}deg`);
    };

    const onFocusIn = (e) => {
      if (motionQuery.matches) return;
      const el = e.target instanceof Element ? e.target : null;
      if (!el) return;

      // Avoid tilting form container while typing inside text inputs
      if (el.matches('input, textarea, select')) return;

      const card = el.closest(CARD_SELECTOR);
      if (!card || isTiltBlocked(card)) return;

      let matchesFocusVisible = false;
      try {
        matchesFocusVisible = el.matches(':focus-visible');
      } catch (err) {
        matchesFocusVisible = false;
      }
      if (!matchesFocusVisible) return;

      if (focusedCard && focusedCard !== card) {
        resetCardTilt(focusedCard);
      }
      focusedCard = card;

      if (card !== activeCard) {
        card.style.setProperty('--tilt-x', '-1.6deg');
        card.style.setProperty('--tilt-y', '1.6deg');
      }
    };

    const onFocusOut = (e) => {
      if (!focusedCard) return;
      const next = e.relatedTarget instanceof Element ? e.relatedTarget.closest(CARD_SELECTOR) : null;
      if (next !== focusedCard && focusedCard !== activeCard) {
        resetCardTilt(focusedCard);
        focusedCard = null;
      }
    };

    const onMotionChange = () => {
      if (motionQuery.matches) {
        clearPointerCard();
        if (focusedCard) {
          resetCardTilt(focusedCard);
          focusedCard = null;
        }
      }
    };

    document.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', clearPointerCard, { passive: true });
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    window.addEventListener('blur', clearPointerCard);
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', onMotionChange);
    }

    return () => {
      clearPointerCard();
      if (focusedCard) {
        resetCardTilt(focusedCard);
        focusedCard = null;
      }
      document.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', clearPointerCard);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      window.removeEventListener('blur', clearPointerCard);
      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', onMotionChange);
      }
    };
  }, [pathname]);

  return null;
}
