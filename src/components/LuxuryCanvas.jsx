import React, { useEffect, useRef } from 'react';

/**
 * LuxuryCanvas renders a fast, 60fps interactive particle & constellation
 * mesh synced to the active CSS theme accent.
 */
export default function LuxuryCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particleCount = width < 768 ? 16 : 30;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.26,
      vy: (Math.random() - 0.5) * 0.26,
      radius: Math.random() * 1.4 + 0.6,
      phase: Math.random() * Math.PI * 2,
      isAccent: Math.random() > 0.45,
    }));

    const pointer = { x: -9999, y: -9999 };
    const isFine = window.matchMedia('(pointer: fine)').matches;

    const onPointerMove = (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    if (isFine) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('mouseleave', onPointerLeave);
    }
    window.addEventListener('resize', resize, { passive: true });

    let accentRgb = '6, 182, 212';
    const parseHexToRgb = (hex) => {
      const clean = hex.replace('#', '').trim();
      if (clean.length !== 6) return '6, 182, 212';
      const num = parseInt(clean, 16);
      if (Number.isNaN(num)) return '6, 182, 212';
      return `${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}`;
    };

    const syncThemeColor = () => {
      const primary = getComputedStyle(document.documentElement)
        .getPropertyValue('--accent-primary')
        .trim();
      if (primary.startsWith('#')) {
        accentRgb = parseHexToRgb(primary);
      }
    };
    syncThemeColor();

    const observer = new MutationObserver(syncThemeColor);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    const maxDistSq = 110 * 110;
    const pointerRangeSq = 160 * 160;
    let tick = 0;

    const render = () => {
      if (document.hidden) {
        animId = requestAnimationFrame(render);
        return;
      }

      tick += 0.015;
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 0.65;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        else if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        else if (p.y > height) p.y = 0;

        const dxp = pointer.x - p.x;
        const dyp = pointer.y - p.y;
        const distPointerSq = dxp * dxp + dyp * dyp;
        if (distPointerSq < pointerRangeSq && distPointerSq > 4) {
          const distPointer = Math.sqrt(distPointerSq);
          p.x -= (dxp / distPointer) * 0.22;
          p.y -= (dyp / distPointer) * 0.22;
        }

        const pulse = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(tick + p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.isAccent
          ? `rgba(${accentRgb}, ${pulse})`
          : `rgba(226, 232, 240, ${pulse * 0.55})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const nearCursor = distPointerSq < pointerRangeSq * 1.4 ? 1.5 : 0.7;
            const alpha = (1 - distSq / maxDistSq) * 0.1 * nearCursor;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${accentRgb}, ${alpha})`;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      if (isFine) {
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('mouseleave', onPointerLeave);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none opacity-75"
    />
  );
}
