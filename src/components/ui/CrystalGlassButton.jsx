'use client';

import { useRef } from 'react';

export default function CrystalGlassButton({
  children,
  className = '',
  type = 'button',
  disabled = false,
  onClick,
  ...props
}) {
  const btnRef = useRef(null);

  const onPointerMove = (e) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    btn.style.setProperty('--mouse-x', `${x.toFixed(1)}%`);
    btn.style.setProperty('--mouse-y', `${y.toFixed(1)}%`);
  };

  const onPointerLeave = () => {
    const btn = btnRef.current;
    if (!btn) return;
    btn.style.setProperty('--mouse-x', '50%');
    btn.style.setProperty('--mouse-y', '30%');
  };

  return (
    <button
      ref={btnRef}
      type={type}
      className={`button-crystal-glass ${className}`}
      disabled={disabled}
      onClick={onClick}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      {...props}
    >
      <span className="crystal-sheen" aria-hidden="true" />
      <span className="crystal-glint crystal-glint--tl" aria-hidden="true">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
        </svg>
      </span>
      <span className="crystal-glint crystal-glint--br" aria-hidden="true">
        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
        </svg>
      </span>
      {children}
    </button>
  );
}

