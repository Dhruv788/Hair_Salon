// src/components/TiltCard.jsx
import { useRef } from 'react';

/**
 * Wraps children in a 3-D perspective tilt that tracks the cursor.
 * On mouse-leave, springs back to flat.
 */
export default function TiltCard({ children, className = '', intensity = 12 }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const { left, top, width, height } = el.getBoundingClientRect();
    const x = (e.clientX - left) / width  - 0.5;   // -0.5 … 0.5
    const y = (e.clientY - top)  / height - 0.5;
    el.style.transform = `
      perspective(900px)
      rotateY(${x * intensity}deg)
      rotateX(${-y * intensity}deg)
      scale3d(1.03, 1.03, 1.03)
    `;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) scale3d(1,1,1)';
  };

  return (
    <div
      ref={cardRef}
      className={`tilt-card ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </div>
  );
}
