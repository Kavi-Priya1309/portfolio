'use client';

import { useState, useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { verifiedSkillGroups } from '@/lib/portfolioData';

export default function SkillsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stageRef = useRef(null);
  const didMountRef = useRef(false);

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const stage = stageRef.current;
    if (!stage || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const inner = stage.querySelectorAll(
      '.dreamy-skills__stage-title, .dreamy-skills__stage-desc, .dreamy-skill-pill'
    );
    if (!inner.length) return;
    gsap.fromTo(
      inner,
      { y: 8, opacity: 0.35 },
      {
        y: 0,
        opacity: 1,
        duration: 0.28,
        ease: 'power2.out',
        stagger: 0.022,
        clearProps: 'transform,opacity',
      }
    );
  }, [activeIndex]);

  const activeGroup = verifiedSkillGroups[activeIndex];

  const handleStep = (delta) => {
    setActiveIndex((prev) => (prev + delta + verifiedSkillGroups.length) % verifiedSkillGroups.length);
  };

  const onStagePointerMove = (e) => {
    const stage = stageRef.current;
    if (!stage) return;
    if (
      typeof window !== 'undefined' &&
      (window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        !window.matchMedia('(pointer: fine)').matches)
    ) {
      return;
    }
    const rect = stage.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    stage.style.setProperty('--tilt-y', `${(nx * 8).toFixed(2)}deg`);
    stage.style.setProperty('--tilt-x', `${(-ny * 8).toFixed(2)}deg`);
  };

  const onStagePointerLeave = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty('--tilt-y', '0deg');
    stage.style.setProperty('--tilt-x', '0deg');
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      handleStep(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      handleStep(-1);
    }
  };

  return (
    <div className="dreamy-skills__grid" onKeyDown={onKeyDown}>
      <div
        className="dreamy-skills__selector"
        role="tablist"
        aria-label="Technical skill categories"
      >
        {verifiedSkillGroups.map((group, idx) => {
          const isSelected = idx === activeIndex;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`skill-panel-${group.id}`}
              id={`skill-tab-${group.id}`}
              className={`dreamy-skills__tab ${isSelected ? 'is-active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            >
              <span className="dreamy-skills__tab-num">{group.number}</span>
              <span className="dreamy-skills__tab-name">{group.category}</span>
              <span className="dreamy-skills__tab-count">{group.skills.length}</span>
            </button>
          );
        })}
      </div>

      <div className="dreamy-skills__stage-wrap">
        <div
          ref={stageRef}
          id={`skill-panel-${activeGroup.id}`}
          role="tabpanel"
          aria-labelledby={`skill-tab-${activeGroup.id}`}
          className="dreamy-skills__stage"
          onPointerMove={onStagePointerMove}
          onPointerLeave={onStagePointerLeave}
        >
          <div className="dreamy-skills__stage-glow" aria-hidden="true" />

          <div className="dreamy-skills__stage-top">
            <span className="dreamy-skills__stage-badge">
              <Sparkles size={13} aria-hidden="true" />
              <span>
                {activeGroup.number} · {activeGroup.category}
              </span>
            </span>
            <span className="dreamy-skills__stage-mark" aria-hidden="true">
              {activeGroup.mark}
            </span>
          </div>

          <h3 className="dreamy-skills__stage-title">
            {activeGroup.headline} <em>{activeGroup.emphasis}</em>
          </h3>

          <p className="dreamy-skills__stage-desc">{activeGroup.summary}</p>

          <div className="dreamy-skills__chip-cloud">
            {activeGroup.skills.map((skill) => (
              <span key={skill} className="dreamy-skill-pill">
                {skill}
              </span>
            ))}
          </div>

          <div className="dreamy-skills__stage-footer">
            <div className="dreamy-skills__dots" aria-hidden="true">
              {verifiedSkillGroups.map((g, idx) => (
                <span
                  key={g.id}
                  className={`dreamy-skills__dot ${idx === activeIndex ? 'is-active' : ''}`}
                />
              ))}
            </div>

            <div className="dreamy-skills__nav-btns">
              <button
                type="button"
                className="dreamy-skills__arrow-btn"
                onClick={() => handleStep(-1)}
                aria-label="Previous skill category"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="dreamy-skills__arrow-btn"
                onClick={() => handleStep(1)}
                aria-label="Next skill category"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
