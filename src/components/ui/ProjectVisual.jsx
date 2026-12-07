'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Image from 'next/image';
import { Maximize2, X, Sparkles } from 'lucide-react';

export default function ProjectVisual({
  coverImage,
  coverAlt,
  title,
  tagLabel,
  visualClass = '',
  className = '',
  sizes = '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 620px',
  priority = false,
  expandable = false,
}) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  const showImage = Boolean(coverImage) && !hasError;

  return (
    <>
      <div className={`project-visual dreamy-cover ${visualClass} ${className}`}>
        {tagLabel && <span className="visual-tag dreamy-cover__tag">{tagLabel}</span>}

        {showImage ? (
          <Image
            src={coverImage}
            alt={coverAlt || `${title || 'Project'} cover artwork`}
            fill
            sizes={sizes}
            priority={priority}
            className={`dreamy-cover__img ${loaded ? 'is-loaded' : ''}`}
            onLoad={() => setLoaded(true)}
            onError={() => setHasError(true)}
          />
        ) : (
          <div className="dreamy-cover__fallback" role="img" aria-label={coverAlt || tagLabel}>
            <Sparkles size={24} aria-hidden="true" />
            <strong>{title || tagLabel}</strong>
          </div>
        )}

        <div className="dreamy-cover__vignette" aria-hidden="true" />

        {expandable && showImage && (
          <button
            type="button"
            className="dreamy-cover__zoom-btn"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Inspect enlarged visual for ${title || 'this project'}`}
          >
            <Maximize2 size={14} aria-hidden="true" />
            <span>Inspect Visual</span>
          </button>
        )}
      </div>

      {expandable && lightboxOpen && showImage && mounted &&
        createPortal(
          <div
            className="dreamy-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={`${title || 'Project'} enlarged showcase`}
            onClick={() => setLightboxOpen(false)}
          >
            <div className="dreamy-lightbox__dialog" onClick={(e) => e.stopPropagation()}>
              <div className="dreamy-lightbox__bar">
                <span>{title || tagLabel}</span>
                <button
                  type="button"
                  className="dreamy-lightbox__close"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close enlarged image"
                >
                  <X size={16} aria-hidden="true" />
                  <span>Close</span>
                </button>
              </div>
              <div className="dreamy-lightbox__frame">
                <Image
                  src={coverImage}
                  alt={coverAlt || `${title || 'Project'} enlarged cover`}
                  fill
                  sizes="92vw"
                  className="dreamy-lightbox__img"
                  priority
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
