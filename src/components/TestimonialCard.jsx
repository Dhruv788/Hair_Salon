// src/components/TestimonialCard.jsx
import { Star } from 'lucide-react';

export default function TestimonialCard({ testimonial }) {
  return (
    <div className="bg-white border border-primary-50 p-10 relative rounded-3xl shadow-sm hover:shadow-md transition-shadow duration-300">
      {/* Quote mark - minimalist grey */}
      <div className="absolute top-6 right-8 font-display text-7xl text-primary-100 leading-none select-none opacity-50">
        "
      </div>

      <div className="flex gap-0.5 mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <Star key={i} size={14} className="text-primary-300 fill-primary-300" />
        ))}
      </div>

      <p className="font-sans text-primary-600 text-base leading-relaxed mb-6 italic relative z-10">
        "{testimonial.text}"
      </p>

      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-primary-900 text-white flex items-center justify-center font-sans text-xs font-bold">
          {testimonial.avatar}
        </div>
        <div>
          <p className="font-display text-sm text-primary-900">{testimonial.name}</p>
          <p className="font-sans text-xs text-primary-400 tracking-wider">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
}
