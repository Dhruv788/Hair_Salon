// src/components/PageHeader.jsx
import AnimatedDivider from './AnimatedDivider';
export default function PageHeader({ label, title, subtitle }) {
  return (
    <div className="relative bg-white pt-32 pb-16 overflow-hidden border-b border-primary-50">
      {/* Decorative lines */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-px h-full bg-primary-900/[0.03]" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-primary-900/[0.03]" />
        <div className="absolute top-1/3 left-0 w-full h-px bg-primary-900/[0.03]" />
      </div>

      {/* Grey circle */}
      <div className="absolute -top-20 -right-20 w-72 h-72 border border-primary-100 rounded-full" />
      <div className="absolute -top-10 -right-10 w-48 h-48 border border-primary-100 rounded-full" />

      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-primary-400 mb-3 font-bold">{label}</p>
        <h1 className="font-display text-4xl md:text-6xl text-primary-900 mb-4">{title}</h1>
        <AnimatedDivider />
        {subtitle && (
          <p className="font-body text-primary-500 text-lg max-w-lg mx-auto italic">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
