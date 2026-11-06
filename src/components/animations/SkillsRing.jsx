'use client';

import { useEffect, useRef } from 'react';

const skillsList = [
  {
    number: '01',
    mark: '</>',
    kicker: 'Frontend development',
    headline: 'Interfaces with',
    emphasis: 'intention.',
    desc: 'HTML5 · CSS3 · JavaScript · React.js · Next.js',
    trail: 'HTML / CSS',
  },
  {
    number: '02',
    mark: 'N.',
    kicker: 'Backend development',
    headline: 'Systems that',
    emphasis: 'feel solid.',
    desc: 'Node.js · Express.js · NestJS · FastAPI · REST APIs',
    trail: 'Node / API',
  },
  {
    number: '03',
    mark: '◎',
    kicker: 'Databases',
    headline: 'Data, made',
    emphasis: 'useful.',
    desc: 'MongoDB · PostgreSQL · MySQL',
    trail: 'DB / DATA',
  },
  {
    number: '04',
    mark: 'AI',
    kicker: 'AI & development',
    headline: 'Curious about',
    emphasis: 'what’s next.',
    desc: 'Python · RAG · FAISS · LLM Integration',
    trail: 'PY / AI',
  },
  {
    number: '05',
    mark: '{ }',
    kicker: 'Programming languages',
    headline: 'Thinking in',
    emphasis: 'patterns.',
    desc: 'Python · Java · C · C++',
    trail: 'JAVA / C++',
  },
  {
    number: '06',
    mark: '✦',
    kicker: 'Design & tools',
    headline: 'Details make',
    emphasis: 'the difference.',
    desc: 'Figma · FigJam · Git · GitHub · VS Code · Postman',
    trail: 'FIGMA / GIT',
  },
];

export default function SkillsRing() {
  const galleryRef = useRef(null);

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const cards = Array.from(gallery.querySelectorAll('.skill-card'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stepAngle = 360 / Math.max(1, cards.length);

    let rotation = 0;
    let targetRotation = 0;
    let lastFrame = 0;
    let stopped = false;
    let dragging = false;
    let pointerStartX = 0;
    let pointerStartRotation = 0;
    let velocity = 0;
    let animId = null;

    const applyRotation = () => {
      gallery.style.setProperty('--skills-ring-rotation', `${rotation}deg`);
      cards.forEach((card, index) => {
        const angle = ((index * stepAngle + rotation) * Math.PI) / 180;
        card.style.zIndex = String(Math.round((Math.cos(angle) + 1) * 50));
      });
    };

    const rotateToNearestCard = () => {
      targetRotation = Math.round(targetRotation / stepAngle) * stepAngle;
    };

    gallery.classList.add('skills-ring');
    cards.forEach((card, index) => {
      card.style.setProperty('--ring-index', index);
      card.classList.add('visible', 'is-visible');
    });
    applyRotation();

    const step = (timestamp) => {
      if (stopped) {
        if (Math.abs(targetRotation - rotation) > 0.05) {
          rotation += (targetRotation - rotation) * 0.12;
          applyRotation();
          animId = window.requestAnimationFrame(step);
        }
        return;
      }
      if (document.visibilityState === 'visible') {
        const elapsed = lastFrame ? Math.min(timestamp - lastFrame, 64) : 16;
        if (!dragging) targetRotation += elapsed * 0.008;
        rotation += (targetRotation - rotation) * 0.12 + velocity;
        velocity *= 0.92;
        applyRotation();
      }
      lastFrame = timestamp;
      animId = window.requestAnimationFrame(step);
    };

    const startAutoScroll = () => {
      if (reducedMotion) return;
      if (!animId) {
        lastFrame = performance.now();
        animId = window.requestAnimationFrame(step);
      }
    };

    const onPointerDown = (e) => {
      pointerStartX = e.clientX;
      pointerStartRotation = targetRotation;
      dragging = true;
      try {
        gallery.setPointerCapture(e.pointerId);
      } catch (err) {}
    };

    const onPointerMove = (e) => {
      if (!dragging) return;
      targetRotation = pointerStartRotation + (e.clientX - pointerStartX) * 0.45;
      velocity = (e.clientX - pointerStartX) * 0.003;
    };

    const onPointerUp = (e) => {
      if (!dragging) return;
      dragging = false;
      try {
        if (gallery.hasPointerCapture(e.pointerId)) {
          gallery.releasePointerCapture(e.pointerId);
        }
      } catch (err) {}
      rotateToNearestCard();
    };

    gallery.addEventListener('pointerdown', onPointerDown, { passive: true });
    gallery.addEventListener('pointermove', onPointerMove, { passive: true });
    gallery.addEventListener('pointerup', onPointerUp, { passive: true });
    gallery.addEventListener('pointercancel', onPointerUp, { passive: true });

    const onClick = (e) => {
      const card = e.target.closest('.skill-card');
      if (!card) {
        if (stopped) {
          stopped = false;
          cards.forEach((c) => c.classList.remove('is-selected'));
          lastFrame = performance.now();
          animId = window.requestAnimationFrame(step);
        }
        return;
      }

      if (card.classList.contains('is-selected')) {
        card.classList.remove('is-selected');
        stopped = false;
        lastFrame = performance.now();
        animId = window.requestAnimationFrame(step);
      } else {
        cards.forEach((c) => c.classList.remove('is-selected'));
        card.classList.add('is-selected');
        stopped = true;
        const cardIndex = parseInt(card.style.getPropertyValue('--ring-index') || '0', 10);
        targetRotation = -cardIndex * stepAngle;
        if (!animId) {
          animId = window.requestAnimationFrame(step);
        }
      }
    };
    gallery.addEventListener('click', onClick);

    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        targetRotation -= stepAngle;
        stopped = false;
      }
      if (e.key === 'ArrowRight') {
        targetRotation += stepAngle;
        stopped = false;
      }
    };
    gallery.addEventListener('keydown', onKeyDown);

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startAutoScroll();
        }
      },
      { threshold: 0.02 }
    );
    observer.observe(gallery);

    return () => {
      if (animId) cancelAnimationFrame(animId);
      observer.disconnect();
      gallery.removeEventListener('pointerdown', onPointerDown);
      gallery.removeEventListener('pointermove', onPointerMove);
      gallery.removeEventListener('pointerup', onPointerUp);
      gallery.removeEventListener('pointercancel', onPointerUp);
      gallery.removeEventListener('click', onClick);
      gallery.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <div className="skills-gallery-shell">
      <div className="skills-gallery" ref={galleryRef} data-skills-gallery>
        <div className="skills-trail" aria-hidden="true" />
        {skillsList.map((skill, index) => (
          <article
            key={skill.number}
            className="skill-card is-visible"
            style={{ '--ring-index': index }}
            data-trail-label={skill.trail}
            tabIndex={0}
            role="group"
            aria-label={`Skill category ${index + 1} of ${skillsList.length}`}
          >
            <span className="skill-card__number">{skill.number}</span>
            <span className="skill-card__mark">{skill.mark}</span>
            <span className="skill-card__kicker">{skill.kicker}</span>
            <h3>
              {skill.headline}
              <br />
              <em>{skill.emphasis}</em>
            </h3>
            <p>{skill.desc}</p>
            <span className="skill-card__arrow">↗</span>
          </article>
        ))}
      </div>
    </div>
  );
}

