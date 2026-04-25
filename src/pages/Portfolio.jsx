// src/pages/Portfolio.jsx
import { useState } from 'react';
import { Expand } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionWrapper from '../components/SectionWrapper';
import Lightbox from '../components/Lightbox';
import TiltCard from '../components/TiltCard';
import useScrollAnimation from '../hooks/useScrollAnimation';
import AnimatedDivider from '../components/AnimatedDivider';
import { portfolioItems } from '../data/dummyData';

const categories = ['All', 'Hair Color', 'Haircut', 'Bridal', 'Treatment'];

export default function Portfolio() {
  useScrollAnimation();
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredId, setHoveredId]     = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  const filtered = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(p => p.category === activeCategory);

  const openLightbox = (e, idx) => { e.stopPropagation(); setLightboxIdx(idx); };
  const closeLightbox = () => setLightboxIdx(null);
  const prevItem = () => setLightboxIdx(i => (i - 1 + filtered.length) % filtered.length);
  const nextItem = () => setLightboxIdx(i => (i + 1) % filtered.length);

  return (
    <div>
      <PageHeader
        label="Our Work"
        title="Before & After"
        subtitle="Real transformations by our expert team. Every look tells a story."
      />

      <SectionWrapper className="bg-white">
        {/* Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-12 animate-on-scroll">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`font-sans text-xs tracking-[0.2em] uppercase px-5 py-2.5 transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-primary-900 text-white'
                  : 'border border-primary-100 text-primary-500 hover:border-primary-900 hover:text-primary-900'
              }`}
            >
              {cat}
              {cat !== 'All' && (
                <span className="ml-1.5 opacity-40 text-[10px]">
                  ({portfolioItems.filter(p => p.category === cat).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item, idx) => (
            <TiltCard key={item.id}>
              <div
                className="group relative overflow-hidden cursor-pointer animate-on-scroll h-full"
                style={{ transitionDelay: `${idx * 0.08}s` }}
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-primary-50 img-noise">
                  <img
                    src={item.after}
                    alt={`${item.title} after`}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                    style={{ opacity: hoveredId === item.id ? 0 : 1 }}
                  />
                  <img
                    src={item.before}
                    alt={`${item.title} before`}
                    className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
                    style={{ opacity: hoveredId === item.id ? 1 : 0 }}
                  />
                  <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                    hoveredId === item.id ? 'opacity-100 bg-primary-900/50' : 'opacity-0'
                  }`}>
                    <span className="font-sans text-xs tracking-[0.3em] uppercase text-white border border-white/50 px-4 py-2">Before</span>
                  </div>
                  <div className={`absolute top-3 left-3 transition-opacity duration-300 ${hoveredId === item.id ? 'opacity-0' : 'opacity-100'}`}>
                    <span className="font-sans text-xs tracking-[0.2em] uppercase bg-primary-900 text-white px-2.5 py-1">After</span>
                  </div>
                  <button
                    onClick={(e) => openLightbox(e, idx)}
                    className={`absolute top-3 right-3 w-8 h-8 bg-primary-900/70 border border-white/20 flex items-center justify-center text-white transition-all duration-300 hover:bg-primary-900 ${
                      hoveredId === item.id ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <Expand size={13} />
                  </button>
                </div>
                <div className="bg-white border border-primary-50 border-t-0 p-5 group-hover:bg-primary-50 transition-colors h-full flex flex-col">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-display text-lg text-primary-900">{item.title}</h3>
                      <p className="font-sans text-xs text-primary-400 mt-0.5">{item.description}</p>
                    </div>
                    <span className="font-sans text-xs bg-primary-50 text-primary-900 px-2.5 py-1 shrink-0 ml-3 border border-primary-100">{item.category}</span>
                  </div>
                  <p className="font-sans text-xs text-primary-300 mt-auto pt-3 italic text-center">Hover for before · Click ⤢ for full view</p>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </SectionWrapper>

      {/* Stats */}
      <div className="bg-primary-50 py-12 border-t border-b border-primary-100">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[['200+','Transformations'],['6','Categories'],['98%','Satisfaction'],['5★','Rating']].map(([v,l]) => (
            <div key={l} className="group">
              <p className="font-display text-3xl text-primary-900 mb-1 group-hover:scale-110 transition-transform">{v}</p>
              <p className="font-sans text-xs text-primary-400 uppercase tracking-wider">{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Instagram */}
      <div className="bg-white py-16 text-center">
        <div className="max-w-xl mx-auto px-6">
          <p className="section-label">Follow Our Work</p>
          <h2 className="font-display text-3xl text-primary-900 mb-2">@eminencesalon</h2>
          <AnimatedDivider />
          <p className="font-sans text-primary-500 mb-6">Daily inspiration and client transformations on Instagram.</p>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="btn-primary inline-block">
            Follow on Instagram
          </a>
        </div>
      </div>

      {lightboxIdx !== null && (
        <Lightbox items={filtered} activeIndex={lightboxIdx} onClose={closeLightbox} onPrev={prevItem} onNext={nextItem} />
      )}
    </div>
  );
}
