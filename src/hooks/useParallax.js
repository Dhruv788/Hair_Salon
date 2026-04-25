// src/hooks/useParallax.js
import { useEffect, useRef } from 'react';

/**
 * Attaches a scroll-based parallax offset to the returned ref element.
 * @param {number} speed - Parallax multiplier. Positive = moves up slower (default 0.3)
 * @returns {React.RefObject}
 */
export default function useParallax(speed = 0.3) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Force hardware acceleration
    el.style.willChange = 'transform';

    let rafId;
    const onScroll = () => {
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2 - window.innerHeight / 2;
        el.style.transform = `translate3d(0, ${center * speed}px, 0)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll(); // initial position

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, [speed]);

  return ref;
}
