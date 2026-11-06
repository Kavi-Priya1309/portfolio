'use client';

import { useEffect, useRef } from 'react';

export default function DarkRaysCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const dust = Array.from({ length: window.innerWidth < 600 ? 16 : 28 }, (_, index) => ({
      x: (index * 47.3) % 1,
      y: (index * 83.7) % 1,
      size: 0.6 + (index % 3) * 0.35,
      phase: index * 1.7,
    }));

    let width = 0;
    let height = 0;
    let startTime = performance.now();
    let animId = null;
    let isRunning = false;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (time) => {
      if (!width || !height || !document.body.classList.contains('dark') || reducedMotion) {
        isRunning = false;
        return;
      }

      const elapsed = (time - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      const sourceX = -width * 0.035;
      const sourceY = -height * 0.045;
      const beamAngles =
        width < 600
          ? [0.26, 0.42, 0.58, 0.74, 0.91, 1.08, 1.25]
          : [0.18, 0.3, 0.42, 0.54, 0.66, 0.78, 0.9, 1.02, 1.14, 1.26, 1.38];
      const beamLength = Math.hypot(width, height) * 1.9;
      const beams = [];

      beamAngles.forEach((angle, index) => {
        const sway = Math.sin(elapsed * (0.08 + index * 0.009) + index * 1.7) * 0.035;
        const direction = angle + sway;
        const endX = sourceX + Math.cos(direction) * beamLength;
        const endY = sourceY + Math.sin(direction) * beamLength;
        const normalX = -Math.sin(direction);
        const normalY = Math.cos(direction);
        const widthFactor = 0.045 + (index % 4) * 0.025;
        const beamWidth = beamLength * widthFactor;
        const pulse = (Math.sin(elapsed * (0.12 + index * 0.013) + index * 2.1) + 1) * 0.5;
        const intensity = 0.026 + pulse * 0.024;
        beams.push({ sourceX, sourceY, endX, endY, normalX, normalY, beamWidth });

        const drawBeam = (spread, alpha) => {
          const gradient = ctx.createLinearGradient(sourceX, sourceY, endX, endY);
          gradient.addColorStop(0, `rgba(232,220,250,${alpha * 2.8})`);
          gradient.addColorStop(0.18, `rgba(205,183,243,${alpha})`);
          gradient.addColorStop(0.62, `rgba(155,126,207,${alpha * 0.42})`);
          gradient.addColorStop(1, 'rgba(120,92,170,0)');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.moveTo(sourceX, sourceY);
          ctx.lineTo(endX + normalX * spread, endY + normalY * spread);
          ctx.lineTo(endX - normalX * spread, endY - normalY * spread);
          ctx.closePath();
          ctx.fill();
        };

        drawBeam(beamWidth * 1.8, intensity * 0.32);
        drawBeam(beamWidth * 1.25, intensity * 0.6);
        drawBeam(beamWidth, intensity);
      });

      const sourceGlow = ctx.createRadialGradient(sourceX, sourceY, 0, sourceX, sourceY, width * 0.72);
      sourceGlow.addColorStop(0, 'rgba(242,232,255,.2)');
      sourceGlow.addColorStop(0.2, 'rgba(205,183,243,.08)');
      sourceGlow.addColorStop(1, 'rgba(185,155,234,0)');
      ctx.fillStyle = sourceGlow;
      ctx.fillRect(0, 0, width, height);

      dust.forEach((particle) => {
        const x = particle.x * width;
        const y = particle.y * height;
        let nearestBeamDistance = Infinity;
        beams.forEach((beam) => {
          const along =
            ((x - beam.sourceX) * (beam.endX - beam.sourceX) +
              (y - beam.sourceY) * (beam.endY - beam.sourceY)) /
            (beamLength * beamLength);
          if (along < 0 || along > 1) return;
          const beamX = beam.sourceX + (beam.endX - beam.sourceX) * along;
          const beamY = beam.sourceY + (beam.endY - beam.sourceY) * along;
          nearestBeamDistance = Math.min(
            nearestBeamDistance,
            Math.hypot(x - beamX, y - beamY) / beam.beamWidth
          );
        });
        if (nearestBeamDistance > 1.1) return;
        const glint = reducedMotion ? 0.28 : 0.12 + (Math.sin(elapsed * 0.7 + particle.phase) + 1) * 0.12;
        ctx.fillStyle = `rgba(248,220,235,${glint * (1 - nearestBeamDistance / 1.1)})`;
        ctx.beginPath();
        ctx.arc(x, y, particle.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animId = window.requestAnimationFrame(draw);
    };

    const start = () => {
      if (isRunning || reducedMotion || !document.body.classList.contains('dark')) return;
      isRunning = true;
      startTime = performance.now();
      draw(performance.now());
    };

    const stop = () => {
      isRunning = false;
      if (animId) window.cancelAnimationFrame(animId);
      if (ctx && width && height) ctx.clearRect(0, 0, width, height);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    if (document.body.classList.contains('dark')) {
      start();
    }

    const onThemeChange = () => {
      if (document.body.classList.contains('dark')) {
        start();
      } else {
        stop();
      }
    };
    window.addEventListener('themechange', onThemeChange);

    const onVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else if (document.body.classList.contains('dark')) {
        start();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      stop();
      window.removeEventListener('resize', resize);
      window.removeEventListener('themechange', onThemeChange);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return <canvas ref={canvasRef} className="dark-rays" data-dark-rays aria-hidden="true" />;
}

