'use client';

import { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import ProjectVisual from '@/components/ui/ProjectVisual';
import { projectsList } from '@/lib/projectsData';

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack & Mobile' },
  { id: 'ai', label: 'AI & Search' },
  { id: 'design', label: 'UI / UX Design' },
  { id: 'frontend', label: 'Frontend & API' },
];

function matchesFilter(project, filterId) {
  if (filterId === 'all') return true;
  if (filterId === 'fullstack') {
    return ['medtrack', 'bloodconnect', 'educonnect'].includes(project.slug);
  }
  if (filterId === 'ai') return project.slug === 'docmentor';
  if (filterId === 'design') return project.slug === 'neobank';
  if (filterId === 'frontend') return project.slug === 'ecommerce';
  return true;
}

export default function WorkGallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const gridRef = useRef(null);
  const didMountRef = useRef(false);

  const visibleProjects = useMemo(
    () => projectsList.filter((project) => matchesFilter(project, activeFilter)),
    [activeFilter]
  );

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    const grid = gridRef.current;
    if (!grid || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const cards = grid.querySelectorAll('.dreamy-gallery-card');
    if (!cards.length) return;
    gsap.fromTo(
      cards,
      { y: 12, opacity: 0.35 },
      {
        y: 0,
        opacity: 1,
        duration: 0.32,
        ease: 'power2.out',
        stagger: 0.04,
        clearProps: 'transform,opacity',
      }
    );
  }, [activeFilter]);

  return (
    <>
      <div className="dreamy-filter-bar" role="group" aria-label="Filter projects by discipline">
        {FILTERS.map((filter) => {
          const count = projectsList.filter((p) => matchesFilter(p, filter.id)).length;
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              className={`dreamy-filter-btn ${isActive ? 'is-active' : ''}`}
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label} <span>{count}</span>
            </button>
          );
        })}
      </div>

      <div ref={gridRef} className="dreamy-gallery-grid">
        {visibleProjects.map((project, index) => {
          const isFeatured = activeFilter === 'all' && index === 0;
          return (
            <Link
              key={project.slug}
              href={`/work/${project.slug}`}
              className={`dreamy-gallery-card ${isFeatured ? 'dreamy-gallery-card--featured' : ''}`}
            >
              <ProjectVisual
                coverImage={project.coverImage}
                coverAlt={project.coverAlt}
                title={project.title}
                visualClass={project.visualClass}
                tagLabel={project.category}
                className="dreamy-gallery-card__visual"
                sizes={isFeatured ? '(max-width: 1024px) 100vw, 580px' : '(max-width: 768px) 100vw, 540px'}
                priority={index < 2}
              />

              <div className="dreamy-gallery-card__body">
                <div className="dreamy-gallery-card__meta">
                  <span className="dreamy-gallery-card__num">
                    {project.number} / {project.shortName}
                  </span>
                  <span className="dreamy-gallery-card__cat">{project.category}</span>
                </div>

                <h2 className="dreamy-gallery-card__title">{project.title}</h2>
                <p className="dreamy-gallery-card__headline">{project.headline}</p>
                <p className="dreamy-gallery-card__desc">{project.desc}</p>

                <div className="dreamy-pill-wrap">
                  {project.tags.map((tag) => (
                    <span key={tag} className="dreamy-tech-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="dreamy-gallery-card__footer">
                  <span className="dreamy-gallery-card__cta">
                    <span>Read Case Study</span>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
