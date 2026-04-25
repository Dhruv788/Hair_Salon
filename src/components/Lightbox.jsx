// src/components/Lightbox.jsx
import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ items, activeIndex, onClose, onPrev, onNext }) {
  const item = items[activeIndex];

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape')     onClose();
      if (e.key === 'ArrowLeft')  onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-[9990] bg-black/95 flex items-center justify-center px-4"
      onClick={onClose}
    >
      {/* Close */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all z-10"
      >
        <X size={18} />
      </button>

      {/* Counter */}
      <div className="absolute top-5 left-5 font-sans text-xs text-white/40 tracking-[0.2em]">
        {activeIndex + 1} / {items.length}
      </div>

      {/* Prev */}
      <button
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all z-10"
      >
        <ChevronLeft size={20} />
      </button>

      {/* Image */}
      <div
        className="relative max-w-4xl w-full max-h-[80vh] flex flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex gap-2 w-full max-h-[70vh]">
          <div className="flex-1 relative overflow-hidden">
            <p className="font-sans text-xs text-white/30 uppercase tracking-widest text-center mb-2">Before</p>
            <img
              src={item.before}
              alt="Before"
              className="w-full h-full object-cover max-h-[60vh]"
            />
          </div>
          <div className="flex-1 relative overflow-hidden">
            <p className="font-sans text-xs text-white/30 uppercase tracking-widest text-center mb-2">After</p>
            <img
              src={item.after}
              alt="After"
              className="w-full h-full object-cover max-h-[60vh]"
            />
          </div>
        </div>
        <div className="mt-4 text-center">
          <p className="font-display text-xl text-white">{item.title}</p>
          <p className="font-sans text-xs text-primary-400 mt-1 uppercase tracking-widest font-bold">{item.category}</p>
          <p className="font-sans text-xs text-white/40 mt-1">{item.description}</p>
        </div>
      </div>

      {/* Next */}
      <button
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-all z-10"
      >
        <ChevronRight size={20} />
      </button>

      {/* Thumbnails */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 max-w-sm overflow-x-auto px-4">
        {items.map((it, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); onClose(); setTimeout(() => {}, 0); }}
            className={`w-10 h-10 shrink-0 overflow-hidden border-2 transition-all ${
              i === activeIndex ? 'border-primary-900 opacity-100' : 'border-transparent opacity-40 hover:opacity-70'
            }`}
          >
            <img src={it.after} alt="" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
