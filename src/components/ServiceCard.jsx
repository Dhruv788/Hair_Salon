// src/components/ServiceCard.jsx
import { Check, ArrowRight } from 'lucide-react';

export default function ServiceCard({ service, variant = 'default' }) {
  if (variant === 'compact') {
    return (
      <div className="card-hover bg-white border border-primary-50 p-10 rounded-3xl shadow-sm group relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-primary-50/50 rounded-bl-full -mr-12 -mt-12 group-hover:bg-primary-50 transition-colors duration-500" />
        <div className="text-4xl mb-6 transform group-hover:scale-110 group-hover:-rotate-12 transition-transform duration-500">{service.icon}</div>
        <p className="section-label !mb-2">{service.category}</p>
        <h3 className="font-display text-2xl text-primary-900 mb-3 group-hover:text-primary-800 transition-colors duration-300">{service.title}</h3>
        <p className="font-sans text-sm text-primary-400 leading-relaxed mb-6 line-clamp-2 italic">{service.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="font-display text-primary-900 text-lg font-bold">{service.price}</span>
            <span className="font-sans text-[10px] text-primary-400 uppercase tracking-widest ml-2">{service.duration}</span>
          </div>
          <div className="w-8 h-8 rounded-full border border-primary-100 flex items-center justify-center group-hover:bg-primary-900 group-hover:border-primary-900 transition-all duration-300">
            <ArrowRight size={14} className="text-primary-400 group-hover:text-white" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card-hover bg-white border border-primary-50 overflow-hidden group flex flex-col h-full rounded-3xl shadow-sm hover:shadow-lg">
      {/* Top accent */}
      <div className="h-0.5 bg-primary-200 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
      
      <div className="p-12 flex flex-col h-full">
        <div className="flex items-start justify-between mb-8">
          <div>
            <p className="section-label !mb-2">{service.category}</p>
            <h3 className="font-display text-3xl text-primary-900 leading-tight group-hover:text-primary-800 transition-colors duration-300">{service.title}</h3>
          </div>
          <span className="text-5xl opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500">{service.icon}</span>
        </div>

        <p className="font-sans text-base text-primary-500 leading-relaxed mb-10 italic">
          {service.description}
        </p>

        <ul className="space-y-4 mb-10 mt-auto">
          {service.features.map((f, i) => (
            <li key={i} className="flex items-center gap-3 group/item">
              <div className="w-5 h-5 rounded-full bg-primary-50 flex items-center justify-center shrink-0">
                <Check size={12} className="text-primary-400" />
              </div>
              <span className="font-sans text-sm text-primary-600 group-hover/item:text-primary-900 transition-colors">{f}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between pt-8 border-t border-primary-50">
          <div>
            <p className="font-sans text-[10px] text-primary-400 uppercase tracking-[0.2em] mb-1">Investment</p>
            <p className="font-display text-2xl text-primary-900 font-bold">{service.price}</p>
          </div>
          <span className="font-sans text-[10px] bg-primary-900 text-white px-4 py-2 uppercase tracking-widest font-medium">
            {service.duration}
          </span>
        </div>
      </div>
    </div>
  );
}
