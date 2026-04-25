// src/hooks/useScrollAnimation.js
import { useEffect, useRef } from 'react';

/**
 * Adds 'visible' class to elements with 'animate-on-scroll' class when they enter viewport.
 * Usage: call useScrollAnimation() at the top of any page component.
 */
export default function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // animate once
          }
        });
      },
      { threshold: 0.12 }
    );

    const els = document.querySelectorAll('.animate-on-scroll');
    els.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
