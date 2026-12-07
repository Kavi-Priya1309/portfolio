'use client';

import { useEffect, useRef } from 'react';

function createVolumetricBeamTexture() {
  const w = 360;
  const h = 240;
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const octx = off.getContext('2d');
  if (!octx) return off;

  const imgData = octx.createImageData(w, h);
  const data = imgData.data;
  const cy = h * 0.5;
  const minHalfH = 14;
  const maxHalfH = cy - 4;

  for (let y = 0; y < h; y++) {
    const dy = Math.abs(y - cy);
    for (let x = 0; x < w; x++) {
      const u = x / (w - 1);
      const halfH = minHalfH + (maxHalfH - minHalfH) * u;
      const v = dy / halfH;

      const idx = (y * w + x) * 4;
      if (v >= 1) {
        data[idx + 3] = 0;
        continue;
      }

      // Zero-edge transverse Gaussian-smoothstep profile (never leaves diagonal clip edges)
      const edgeMask = 1 - v * v;
      const crossProfile = Math.exp(-3.6 * v * v) * edgeMask * edgeMask;

      // Smooth entry from top-left vertex + gentle natural fadeout before screen edges
      const entryFade = u < 0.14 ? u / 0.14 : 1;
      const tailFade = Math.pow(1 - u, 1.9);
      const alpha = Math.max(0, Math.min(1, crossProfile * entryFade * tailFade));

      // Cool pearl-white core blending smoothly outward into soft lavender
      const coreMix = Math.exp(-4.5 * v * v);
      const r = Math.round(192 + 56 * coreMix);
      const g = Math.round(168 + 76 * coreMix);
      const b = Math.round(240 + 15 * coreMix);

      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = Math.round(alpha * 255);
    }
  }

  octx.putImageData(imgData, 0, 0);
  return off;
}

// 4 broad, clearly separated beams on desktop; 3 on mobile
const DESKTOP_BEAMS = [
  { baseAngle: 0.17, widthFactor: 0.25, lengthScale: 0.92, swayAmp: 0.022, swaySpeed: 0.042, pulseSpeed: 0.085, phase: 0.4, alpha: 0.22 },
  { baseAngle: 0.42, widthFactor: 0.29, lengthScale: 0.98, swayAmp: 0.026, swaySpeed: 0.038, pulseSpeed: 0.075, phase: 2.0, alpha: 0.25 },
  { baseAngle: 0.67, widthFactor: 0.27, lengthScale: 0.88, swayAmp: 0.024, swaySpeed: 0.047, pulseSpeed: 0.095, phase: 3.7, alpha: 0.20 },
  { baseAngle: 0.93, widthFactor: 0.23, lengthScale: 0.70, swayAmp: 0.020, swaySpeed: 0.040, pulseSpeed: 0.080, phase: 5.1, alpha: 0.14 },
];

const MOBILE_BEAMS = [
  { baseAngle: 0.44, widthFactor: 0.36, lengthScale: 0.86, swayAmp: 0.022, swaySpeed: 0.042, pulseSpeed: 0.085, phase: 0.6, alpha: 0.22 },
  { baseAngle: 0.78, widthFactor: 0.40, lengthScale: 0.90, swayAmp: 0.025, swaySpeed: 0.036, pulseSpeed: 0.075, phase: 2.4, alpha: 0.25 },
  { baseAngle: 1.10, widthFactor: 0.32, lengthScale: 0.70, swayAmp: 0.018, swaySpeed: 0.045, pulseSpeed: 0.090, phase: 4.3, alpha: 0.16 },
];

export default function DarkRaysCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const beamTexture = createVolumetricBeamTexture();
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    const isDarkTheme = () =>
      document.documentElement.classList.contains('dark') ||
      document.body.classList.contains('dark');

    // Floating dust particles catching the light rays with independent drift
    const dustCount = window.innerWidth < 600 ? 18 : 34;
    const dust = Array.from({ length: dustCount }, (_, index) => ({
      x: (index * 37.7 + 11) % 94 / 100,
      y: (index * 61.3 + 7) % 90 / 100,
      size: 1.0 + (index % 4) * 0.32,
      speedX: ((index % 5) - 2) * 0.0045 + 0.002,
      speedY: -0.0035 - (index % 3) * 0.0018,
      wobbleAmp: 6 + (index % 4) * 3.5,
      wobbleFreq: 0.22 + (index % 5) * 0.05,
      phase: index * 1.43,
    }));

    let width = 0;
    let height = 0;
    let startTime = performance.now();
    let animId = null;
    let isRunning = false;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const drawScene = (elapsed) => {
      if (!width || !height || !isDarkTheme()) return;

      ctx.clearRect(0, 0, width, height);

      // Anchor origin slightly offscreen top-left so roots never crowd or puddle
      const sourceX = -width * 0.07;
      const sourceY = -height * 0.07;
      const diagonal = Math.hypot(width, height);
      const beamConfigs = width < 600 ? MOBILE_BEAMS : DESKTOP_BEAMS;
      const activeBeams = [];

      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      beamConfigs.forEach((cfg) => {
        const sway = reducedMotion
          ? 0
          : Math.sin(elapsed * cfg.swaySpeed + cfg.phase) * cfg.swayAmp;
        const direction = cfg.baseAngle + sway;
        const beamLength = diagonal * cfg.lengthScale;
        const beamSpread = beamLength * cfg.widthFactor;
        const pulse = reducedMotion
          ? 0.5
          : (Math.sin(elapsed * cfg.pulseSpeed + cfg.phase * 1.3) + 1) * 0.5;
        const alpha = cfg.alpha * (0.84 + pulse * 0.32);

        activeBeams.push({
          beamLength,
          halfSpread: beamSpread * 0.34,
          endX: sourceX + Math.cos(direction) * beamLength,
          endY: sourceY + Math.sin(direction) * beamLength,
        });

        ctx.save();
        ctx.translate(sourceX, sourceY);
        ctx.rotate(direction);
        ctx.globalAlpha = alpha;
        ctx.drawImage(beamTexture, 0, -beamSpread * 0.5, beamLength, beamSpread);
        ctx.restore();
      });

      // Gentle soft top-left cool lavender halo (never dark or muddy)
      const glowRadius = Math.max(width, height) * 0.44;
      const originGlow = ctx.createRadialGradient(sourceX, sourceY, 0, sourceX, sourceY, glowRadius);
      originGlow.addColorStop(0, 'rgba(244, 236, 255, 0.14)');
      originGlow.addColorStop(0.35, 'rgba(203, 180, 245, 0.06)');
      originGlow.addColorStop(1, 'rgba(170, 140, 224, 0)');
      ctx.fillStyle = originGlow;
      ctx.fillRect(0, 0, width, height);

      // Illuminated floating dust particles inside the ray paths
      dust.forEach((p) => {
        const t = reducedMotion ? 0 : elapsed;
        const baseX = ((p.x + p.speedX * t) % 1 + 1) % 1;
        const baseY = ((p.y + p.speedY * t) % 1 + 1) % 1;
        const x = baseX * width + Math.sin(t * p.wobbleFreq + p.phase) * p.wobbleAmp;
        const y = baseY * height + Math.cos(t * (p.wobbleFreq * 0.85) + p.phase) * (p.wobbleAmp * 0.7);

        let minRatio = Infinity;
        activeBeams.forEach((b) => {
          const dx = b.endX - sourceX;
          const dy = b.endY - sourceY;
          const lenSq = dx * dx + dy * dy;
          const along = ((x - sourceX) * dx + (y - sourceY) * dy) / lenSq;
          if (along < 0.06 || along > 0.96) return;
          const bx = sourceX + dx * along;
          const by = sourceY + dy * along;
          const localHalf = Math.max(22, b.halfSpread * along);
          minRatio = Math.min(minRatio, Math.hypot(x - bx, y - by) / localHalf);
        });

        const shimmer = reducedMotion
          ? 0.55
          : 0.35 + (Math.sin(t * 0.9 + p.phase) + 1) * 0.325;
        const inRayBoost = minRatio < 1 ? (1 - minRatio) * 0.48 : 0.08;
        const particleAlpha = Math.min(0.75, shimmer * inRayBoost + 0.04);

        if (minRatio < 1) {
          ctx.fillStyle = `rgba(220, 200, 252, ${(particleAlpha * 0.28).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, p.size * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(250, 245, 255, ${particleAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    };

    const draw = (time) => {
      if (!isDarkTheme() || reducedMotion) {
        isRunning = false;
        return;
      }
      drawScene((time - startTime) / 1000);
      animId = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (!isDarkTheme()) return;
      if (reducedMotion) {
        isRunning = false;
        drawScene(0);
        return;
      }
      if (isRunning) return;
      isRunning = true;
      startTime = performance.now();
      draw(performance.now());
    };

    const stop = () => {
      isRunning = false;
      if (animId) window.cancelAnimationFrame(animId);
      animId = null;
      if (ctx && width && height) ctx.clearRect(0, 0, width, height);
    };

    const onResize = () => {
      resize();
      if (reducedMotion && isDarkTheme()) drawScene(0);
    };

    resize();
    window.addEventListener('resize', onResize, { passive: true });

    if (isDarkTheme()) {
      start();
    }

    const onThemeChange = () => {
      if (isDarkTheme()) {
        start();
      } else {
        stop();
      }
    };
    window.addEventListener('themechange', onThemeChange);

    const onVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else if (isDarkTheme()) {
        start();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onMotionChange = (e) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        if (animId) window.cancelAnimationFrame(animId);
        animId = null;
        isRunning = false;
        if (isDarkTheme()) drawScene(0);
      } else if (isDarkTheme()) {
        start();
      }
    };
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', onMotionChange);
    }

    return () => {
      stop();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('themechange', onThemeChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', onMotionChange);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="dark-rays" data-dark-rays aria-hidden="true" />;
}
