import { useEffect, useState } from 'react';
import logo from '../assets/logo.png';

export default function LoadingScreen({ onComplete }) {
  const [phase, setPhase] = useState('enter'); // 'enter' | 'visible' | 'exit'
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress bar
    const progressTimer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) { clearInterval(progressTimer); return 100; }
        return prev + Math.random() * 18 + 4;
      });
    }, 80);

    // Hold then exit
    const exitTimer = setTimeout(() => {
      setPhase('exit');
      setTimeout(onComplete, 800);
    }, 1600);

    return () => { clearInterval(progressTimer); clearTimeout(exitTimer); };
  }, [onComplete]);

  return (
    <div
      className={`
        fixed inset-0 z-[99999] flex flex-col items-center justify-center
        bg-white overflow-hidden
        transition-all duration-700 ease-in-out
        ${phase === 'exit' ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100 scale-100'}
      `}
    >
      {/* Background ambient shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-primary-50 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary-50 blur-[100px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] rounded-full border border-primary-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full border border-primary-50" style={{ animationDelay: '0.3s' }} />
      </div>

      {/* Center content */}
      <div className="relative flex flex-col items-center">
        {/* Scissors icon ring */}
        <div className="relative mb-8">
          {/* Outer ring */}
          <div className="w-24 h-24 rounded-full border border-primary-200 flex items-center justify-center animate-spin-slow">
            {/* Tick marks */}
            {Array.from({ length: 12 }).map((_, i) => (
              <span
                key={i}
                className="absolute w-1 h-2.5 bg-primary-300 rounded-full origin-bottom"
                style={{ transform: `rotate(${i * 30}deg) translateY(-44px)` }}
              />
            ))}
          </div>
          {/* Inner diamond */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-10 h-10 rotate-45 border border-primary-300 flex items-center justify-center">
              <div className="w-2 h-2 bg-primary-400 rotate-45" />
            </div>
          </div>
        </div>

        {/* Brand Logo with pulse */}
        <div className="flex flex-col items-center mb-10 animate-fade-in-up">
          <img 
            src={logo} 
            alt="Eminence Logo" 
            className="h-16 md:h-20 w-auto grayscale brightness-0 opacity-80 animate-pulse mb-6"
          />
          <p className="font-sans text-[10px] tracking-[0.5em] uppercase text-primary-400">
            Hair Salon &amp; Academy
          </p>
        </div>

        {/* Progress bar */}
        <div className="w-48 h-px bg-primary-100 relative overflow-hidden rounded-full">
          <div
            className="absolute left-0 top-0 h-full bg-primary-900 transition-all duration-200 ease-out rounded-full"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        <p className="font-sans text-[9px] tracking-[0.4em] uppercase text-primary-300 mt-4 animate-pulse">
          Preparing your experience
        </p>
      </div>

      {/* Bottom tagline */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center">
        <p className="font-sans text-[9px] tracking-[0.3em] uppercase text-primary-200">
          Crafted with passion · Est. 2012
        </p>
      </div>
    </div>
  );
}
