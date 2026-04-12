// hooks/useScrollFade.js
// ─── Single Responsibility: manages Intersection Observer for fade-in ─────────
// Usage: const ref = useScrollFade();  →  <div ref={ref} className="fade-up">

import { useEffect, useRef } from 'react';

/**
 * Attaches an IntersectionObserver to a container ref.
 * All `.fade-up` descendants inside that container get the `visible` class
 * when they cross the viewport threshold.
 *
 * @param {number} threshold - 0–1, fraction visible before triggering
 * @returns {React.RefObject} - attach to the section root element
 */
export function useScrollFade(threshold = 0.1) {
  const ref = useRef(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const targets = container.querySelectorAll('.fade-up');
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Unobserve after triggering — no re-animation on scroll back
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}