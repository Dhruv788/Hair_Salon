// src/components/CursorSpotlight.jsx
import { useEffect, useRef } from 'react';
import { Scissors } from 'lucide-react';

/**
 * Gold cursor spotlight:
 * - A small gold dot that follows the cursor exactly
 * - A larger translucent ring that lags behind (spring physics)
 * - Both hide when the cursor leaves the window
 */
export default function CursorSpotlight() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Current positions
    let mx = 0, my = 0;   // mouse
    let rx = 0, ry = 0;   // ring (lerped)
    let rafId;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px)`;
      dot.style.opacity = '1';
      ring.style.opacity = '1';
    };

    const onLeave = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };

    // Animate ring with lerp
    const lerp = (a, b, t) => a + (b - a) * t;
    const animate = () => {
      rx = lerp(rx, mx, 0.12);
      ry = lerp(ry, my, 0.12);
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Scale up dot on button/link hover via CSS
  return (
    <>
      {/* Trailing ring */}
      <div
        ref={ringRef}
        className="cursor-ring"
        style={{ opacity: 0 }}
        aria-hidden="true"
      />
      {/* Scissors Icon Cursor with Ambient Glow */}
      <div
        ref={dotRef}
        className="cursor-dot flex items-center justify-center"
        style={{ opacity: 0 }}
        aria-hidden="true"
      >
        {/* Soft light halo */}
        <div className="absolute w-40 h-40 bg-primary-900/[0.03] rounded-full blur-3xl -z-10" />
        <div className="absolute w-12 h-12 bg-primary-900/[0.05] rounded-full blur-xl -z-10" />

        <Scissors size={18} className="text-primary-900 fill-primary-900/10 rotate-45" />
      </div>
    </>
  );
}
