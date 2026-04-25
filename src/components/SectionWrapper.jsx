// src/components/SectionWrapper.jsx
export default function SectionWrapper({ children, className = '', id = '' }) {
  return (
    <section id={id} className={`py-24 md:py-32 ${className}`}>
      <div className="max-w-7xl mx-auto px-6">
        {children}
      </div>
    </section>
  );
}
