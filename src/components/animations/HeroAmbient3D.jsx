'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createSoftGlowTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.28, 'rgba(246, 224, 245, 0.72)');
  grad.addColorStop(0.65, 'rgba(205, 178, 245, 0.22)');
  grad.addColorStop(1, 'rgba(185, 155, 234, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export default function HeroAmbient3D() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === 'undefined') return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    const isCompactViewport = window.innerWidth < 768;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isCompactViewport,
        powerPreference: 'high-performance',
      });
    } catch (e) {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 40);
    camera.position.set(0, 0, 7.4);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isCompactViewport ? 1.5 : 2));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.className = 'hero-3d-canvas';
    renderer.domElement.setAttribute('aria-hidden', 'true');
    container.appendChild(renderer.domElement);

    // Sculpted pastel atelier lighting rig
    const hemiLight = new THREE.HemisphereLight(0xfbe8f3, 0xb99bea, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff6eb, 1.85);
    keyLight.position.set(4.2, 5.4, 5.2);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xeca9cb, 2.8, 18);
    rimLight.position.set(-4.1, -2.1, 3.6);
    scene.add(rimLight);

    const accentLight = new THREE.PointLight(0xb99bea, 2.5, 18);
    accentLight.position.set(3.6, 2.6, 2.4);
    scene.add(accentLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Primary Sculptural Iridescent Ribbon (fast MeshPhysicalMaterial without heavy transmission pass)
    const knotSegments = isCompactViewport ? 96 : 160;
    const knotGeo = new THREE.TorusKnotGeometry(1.38, 0.27, knotSegments, 24, 2, 3);
    const knotMat = new THREE.MeshPhysicalMaterial({
      color: 0xd9c7f7,
      emissive: 0x3b2459,
      emissiveIntensity: 0.16,
      roughness: 0.22,
      metalness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
      iridescence: 0.55,
      iridescenceIOR: 1.32,
      sheen: 0.7,
      sheenColor: new THREE.Color(0xf8dce8),
      sheenRoughness: 0.35,
      transparent: true,
      opacity: 0.64,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    knotMesh.position.set(0.14, 0.08, -1.25);
    knotMesh.rotation.set(0.45, -0.32, 0.18);
    rootGroup.add(knotMesh);

    // 2. Delicate Tilted Orbital Ring
    const ringGeo = new THREE.TorusGeometry(2.16, 0.017, 14, isCompactViewport ? 72 : 120);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0xf4c8df,
      emissive: 0x7b568e,
      emissiveIntensity: 0.2,
      roughness: 0.24,
      metalness: 0.35,
      transparent: true,
      opacity: 0.52,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(0.08, 0.05, -0.75);
    ringMesh.rotation.set(1.12, 0.36, -0.25);
    rootGroup.add(ringMesh);

    // 3. Faceted Amethyst-Rose Crystal Prism
    const crystalGeo = new THREE.OctahedronGeometry(0.41, 0);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xf5bddb,
      emissive: 0x4b2449,
      emissiveIntensity: 0.14,
      roughness: 0.14,
      metalness: 0.14,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.86,
    });
    const crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    crystalMesh.position.set(-2.02, 1.32, 0.42);
    rootGroup.add(crystalMesh);

    // 4. Three Pastel Pearl Satellites for Balanced Depth
    const pearlGeoA = new THREE.SphereGeometry(0.31, 28, 28);
    const pearlMatA = new THREE.MeshPhysicalMaterial({
      color: 0xe3d4f8,
      roughness: 0.2,
      metalness: 0.08,
      clearcoat: 0.85,
      transparent: true,
      opacity: 0.84,
    });
    const pearlA = new THREE.Mesh(pearlGeoA, pearlMatA);
    pearlA.position.set(2.08, -1.06, 0.56);
    rootGroup.add(pearlA);

    const pearlGeoB = new THREE.SphereGeometry(0.19, 22, 22);
    const pearlMatB = new THREE.MeshStandardMaterial({
      color: 0xfbe8d8,
      roughness: 0.26,
      metalness: 0.06,
      transparent: true,
      opacity: 0.8,
    });
    const pearlB = new THREE.Mesh(pearlGeoB, pearlMatB);
    pearlB.position.set(1.88, 1.52, -0.35);
    rootGroup.add(pearlB);

    const pearlGeoC = new THREE.SphereGeometry(0.12, 18, 18);
    const pearlMatC = new THREE.MeshStandardMaterial({
      color: 0xcfb9f2,
      roughness: 0.24,
      metalness: 0.1,
      transparent: true,
      opacity: 0.72,
    });
    const pearlC = new THREE.Mesh(pearlGeoC, pearlMatC);
    pearlC.position.set(-1.68, -1.42, 0.25);
    rootGroup.add(pearlC);

    // 5. Ethereal Micro-Particle Orbit Field
    const dustCount = isCompactViewport ? 22 : 42;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      const theta = i * 2.39996;
      const radius = 1.65 + (i % 5) * 0.28;
      dustPositions[i * 3] = Math.cos(theta) * radius;
      dustPositions[i * 3 + 1] = ((i % 9) - 4) * 0.42;
      dustPositions[i * 3 + 2] = Math.sin(theta) * (radius * 0.48) - 0.5;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
    const glowTexture = createSoftGlowTexture();
    const dustMat = new THREE.PointsMaterial({
      size: 0.22,
      map: glowTexture || undefined,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      color: 0xf4dcf0,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    rootGroup.add(dustPoints);

    const syncThemeColors = () => {
      const isDark =
        document.documentElement.classList.contains('dark') ||
        document.body.classList.contains('dark');
      if (isDark) {
        knotMat.color.setHex(0xb99bea);
        knotMat.emissive.setHex(0x3a205d);
        knotMat.emissiveIntensity = 0.24;
        knotMat.opacity = 0.58;
        ringMat.color.setHex(0xdcbdf8);
        ringMat.opacity = 0.46;
        crystalMat.color.setHex(0xeca9cb);
        crystalMat.emissive.setHex(0x4c1d3e);
        pearlMatA.color.setHex(0x9a7ad4);
        pearlMatB.color.setHex(0xf6d4e5);
        pearlMatC.color.setHex(0xc4a7f2);
        dustMat.color.setHex(0xf6d4ee);
        dustMat.opacity = 0.72;
        hemiLight.intensity = 1.15;
        rimLight.intensity = 3.0;
        accentLight.intensity = 2.8;
      } else {
        knotMat.color.setHex(0xdccaf8);
        knotMat.emissive.setHex(0x8862b9);
        knotMat.emissiveIntensity = 0.08;
        knotMat.opacity = 0.66;
        ringMat.color.setHex(0xd99bbc);
        ringMat.opacity = 0.44;
        crystalMat.color.setHex(0xf3b3d4);
        crystalMat.emissive.setHex(0x8c4f73);
        crystalMat.emissiveIntensity = 0.06;
        pearlMatA.color.setHex(0xd6c2f5);
        pearlMatB.color.setHex(0xf9dec9);
        pearlMatC.color.setHex(0xcdb8e8);
        dustMat.color.setHex(0xb99bea);
        dustMat.opacity = 0.42;
        hemiLight.intensity = 1.45;
        rimLight.intensity = 2.2;
        accentLight.intensity = 2.0;
      }
    };
    syncThemeColors();

    const resize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    resize();

    let pointerX = 0;
    let pointerY = 0;
    let scrollFactor = 0;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.46;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.34;
    };

    const onPointerLeave = () => {
      pointerX = 0;
      pointerY = 0;
    };

    const onScroll = () => {
      scrollFactor = Math.min(Math.max(window.scrollY / 680, 0), 1);
    };

    let animId = null;
    let isVisible = true;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const t = clock.getElapsedTime();

      if (!reducedMotion) {
        knotMesh.rotation.y = -0.32 + t * 0.14 + scrollFactor * 0.42;
        knotMesh.rotation.x = 0.45 + Math.sin(t * 0.34) * 0.11 - scrollFactor * 0.18;
        knotMesh.position.y = 0.08 + Math.sin(t * 0.68) * 0.11;

        ringMesh.rotation.z = -0.25 + t * 0.09;
        ringMesh.rotation.y = 0.36 + Math.sin(t * 0.28) * 0.16;

        crystalMesh.rotation.y = t * 0.36;
        crystalMesh.rotation.x = t * 0.22;
        crystalMesh.position.y = 1.32 + Math.sin(t * 0.88 + 1.2) * 0.15;

        pearlA.position.y = -1.06 + Math.cos(t * 0.82) * 0.14;
        pearlB.position.y = 1.52 + Math.sin(t * 1.05 + 2.4) * 0.12;
        pearlC.position.y = -1.42 + Math.sin(t * 0.92 + 0.8) * 0.11;

        dustPoints.rotation.y = t * 0.05;
        dustPoints.position.y = Math.sin(t * 0.4) * 0.08;

        rimLight.position.x = -4.1 + Math.sin(t * 0.45) * 0.6;
        accentLight.position.y = 2.6 + Math.cos(t * 0.38) * 0.5;

        rootGroup.rotation.y += (pointerX - rootGroup.rotation.y) * 0.05;
        rootGroup.rotation.x += (-pointerY - rootGroup.rotation.x) * 0.05;
        rootGroup.position.z += (-scrollFactor * 0.45 - rootGroup.position.z) * 0.08;
      }

      renderer.render(scene, camera);
    };

    const tick = () => {
      if (!isVisible || document.hidden || reducedMotion) {
        animId = null;
        return;
      }
      renderFrame();
      animId = window.requestAnimationFrame(tick);
    };

    if (reducedMotion) {
      renderFrame();
    } else {
      tick();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const active = entries.some((entry) => entry.isIntersecting);
        isVisible = active;
        if (active && !reducedMotion && !animId && !document.hidden) {
          tick();
        } else if (!active && animId) {
          window.cancelAnimationFrame(animId);
          animId = null;
        }
      },
      { threshold: 0.04 }
    );
    observer.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden && animId) {
        window.cancelAnimationFrame(animId);
        animId = null;
      } else if (!document.hidden && isVisible && !reducedMotion && !animId) {
        tick();
      }
    };

    const onMotionChange = (e) => {
      reducedMotion = e.matches;
      if (reducedMotion && animId) {
        window.cancelAnimationFrame(animId);
        animId = null;
        renderFrame();
      } else if (!reducedMotion && isVisible && !document.hidden && !animId) {
        tick();
      }
    };

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(container);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('themechange', syncThemeColors);
    document.addEventListener('visibilitychange', onVisibilityChange);
    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', onMotionChange);
    }

    return () => {
      if (animId) window.cancelAnimationFrame(animId);
      observer.disconnect();
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('themechange', syncThemeColors);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', onMotionChange);
      }

      knotGeo.dispose();
      knotMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      crystalGeo.dispose();
      crystalMat.dispose();
      pearlGeoA.dispose();
      pearlMatA.dispose();
      pearlGeoB.dispose();
      pearlMatB.dispose();
      pearlGeoC.dispose();
      pearlMatC.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      if (glowTexture) glowTexture.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="hero-3d-shell" aria-hidden="true" />;
}
