import React, { useEffect, useRef } from 'react';

const SPARK_ANGLES = [0, 60, 120, 180, 240, 300];

/**
 * LuxuryClickBurst spawns lightweight Web Animations API ripples & diamond
 * micro-sparkles directly on a container DOM node (zero React re-renders).
 */
export default function LuxuryClickBurst() {
  const containerRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const container = containerRef.current;
    if (!container) return;

    const handlePointerDown = (e) => {
      const wrap = document.createElement('div');
      wrap.style.cssText = `position:fixed;left:${e.clientX}px;top:${e.clientY}px;pointer-events:none;transform:translate(-50%,-50%);`;

      const ring = document.createElement('span');
      ring.style.cssText =
        'display:block;width:10px;height:10px;border-radius:9999px;border:1px solid var(--accent-primary);transform:translate(-50%,-50%);';
      wrap.appendChild(ring);

      ring.animate(
        [
          { width: '10px', height: '10px', opacity: 0.7 },
          { width: '58px', height: '58px', opacity: 0 },
        ],
        { duration: 500, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
      );

      for (let i = 0; i < SPARK_ANGLES.length; i++) {
        const deg = SPARK_ANGLES[i];
        const rad = (deg * Math.PI) / 180;
        const tx = Math.cos(rad) * 26;
        const ty = Math.sin(rad) * 26;
        const spark = document.createElement('span');
        const bg = deg % 120 === 0 ? 'var(--accent-primary)' : '#ffffff';
        spark.style.cssText = `position:absolute;top:0;left:0;width:4px;height:4px;background:${bg};transform:rotate(45deg);`;
        wrap.appendChild(spark);

        spark.animate(
          [
            { transform: 'translate(0,0) rotate(45deg) scale(1)', opacity: 0.9 },
            { transform: `translate(${tx}px,${ty}px) rotate(45deg) scale(0)`, opacity: 0 },
          ],
          { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' }
        );
      }

      container.appendChild(wrap);
      setTimeout(() => {
        wrap.remove();
      }, 540);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[175] overflow-hidden"
    />
  );
}
