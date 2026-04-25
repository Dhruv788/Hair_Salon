// src/pages/Pricing.jsx
import { Link } from 'react-router-dom';
import { Check, ArrowRight, Star } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionWrapper from '../components/SectionWrapper';
import AnimatedDivider from '../components/AnimatedDivider';
import useScrollAnimation from '../hooks/useScrollAnimation';

const salonPricing = [
  {
    category: 'Hair Cuts & Styling',
    items: [
      { name: 'Ladies Haircut (Basic)', price: '₹300' },
      { name: 'Ladies Haircut (Expert Stylist)', price: '₹600' },
      { name: 'Ladies Haircut (Senior Stylist)', price: '₹1,000' },
      { name: 'Gents Haircut', price: '₹200 – ₹400' },
      { name: 'Kids Haircut', price: '₹150 – ₹250' },
      { name: 'Blow Dry & Set', price: '₹400 – ₹800' },
      { name: 'Hair Ironing / Straightening', price: '₹500 – ₹1,200' },
    ],
  },
  {
    category: 'Colour & Chemical Treatments',
    items: [
      { name: 'Global Colour', price: '₹1,500+' },
      { name: 'Highlights (Full)', price: '₹2,500+' },
      { name: 'Balayage', price: '₹3,500+' },
      { name: 'Ombre / Sombre', price: '₹4,000+' },
      { name: 'Keratin Treatment', price: '₹3,000 – ₹8,000' },
      { name: 'Rebonding', price: '₹2,500 – ₹6,000' },
      { name: 'Smoothening', price: '₹2,000 – ₹5,000' },
    ],
  },
  {
    category: 'Hair Spa & Treatments',
    items: [
      { name: 'Basic Hair Spa', price: '₹500 – ₹800' },
      { name: 'Deep Conditioning Spa', price: '₹1,000 – ₹2,000' },
      { name: 'Scalp Treatment', price: '₹800 – ₹1,500' },
      { name: 'Anti-Dandruff Treatment', price: '₹700 – ₹1,200' },
      { name: 'PRP Hair Treatment', price: '₹3,000 – ₹8,000' },
    ],
  },
  {
    category: 'Makeup Services',
    items: [
      { name: 'Party Makeup', price: '₹2,000 – ₹4,000' },
      { name: 'Engagement Makeup', price: '₹4,000 – ₹8,000' },
      { name: 'Bridal Makeup (Trial)', price: '₹3,000 – ₹5,000' },
      { name: 'Bridal Makeup (Wedding Day)', price: '₹8,000 – ₹20,000' },
      { name: 'Bridal Full Package', price: '₹15,000 – ₹35,000' },
    ],
  },
];

const packages = [
  {
    name: 'Glow',
    tagline: 'Perfect for a quick refresh',
    price: '₹1,499',
    period: 'per visit',
    color: 'border-primary-100',
    highlight: false,
    includes: [
      'Expert haircut',
      'Blow dry & styling',
      'Hair mask treatment',
      'Scalp massage',
      'Tea / Coffee service',
    ],
    excludes: ['Colour services', 'Makeup'],
  },
  {
    name: 'Eminence',
    tagline: 'Our most popular choice',
    price: '₹3,999',
    period: 'per visit',
    color: 'border-primary-900',
    highlight: true,
    badge: 'Most Popular',
    includes: [
      'Senior stylist haircut',
      'Full blow dry & styling',
      'Deep conditioning spa',
      'Scalp treatment',
      'Basic face cleanup',
      'Head & shoulder massage',
      'Complimentary refreshments',
    ],
    excludes: ['Colour services'],
  },
  {
    name: 'Royale',
    tagline: 'The complete luxury experience',
    price: '₹7,999',
    period: 'per visit',
    color: 'border-primary-200',
    highlight: false,
    includes: [
      'Creative director haircut',
      'Premium colour consultation',
      'Full balayage / highlights',
      'Keratin or deep spa treatment',
      'Party makeup',
      'Scalp & shoulder massage',
      'Hair care product kit',
      'Priority booking',
    ],
    excludes: [],
  },
];

const academyPackages = [
  {
    name: 'Starter',
    duration: '1 Month',
    price: '₹15,000',
    courses: ['Basic Haircut Techniques', 'Tools & Equipment', 'Client Consultation', 'Basic Styling'],
  },
  {
    name: 'Professional',
    duration: '3 Months',
    price: '₹35,000',
    popular: true,
    courses: ['All Starter content', 'Advanced Cutting', 'Hair Colouring', 'Chemical Treatments', 'Bridal Hair', 'Salon Hygiene & Management'],
  },
  {
    name: 'Master Diploma',
    duration: '12 Months',
    price: '₹80,000',
    courses: ['Complete curriculum', 'Bridal Makeup', 'Photoshoot Styling', 'Business Management', 'Internship included', 'Job placement assistance'],
  },
];

export default function Pricing() {
  useScrollAnimation();

  return (
    <div>
      <PageHeader
        label="Transparent Pricing"
        title="Our Rates"
        subtitle="Honest, upfront pricing with no hidden charges. Quality that's worth every rupee."
      />

      {/* Packages / Bundles */}
      <SectionWrapper className="bg-white">
        <div className="text-center mb-14 animate-on-scroll">
          <p className="section-label">Value Packages</p>
          <h2 className="section-title">Choose Your Experience</h2>
          <AnimatedDivider />
          <p className="font-body text-primary-500 text-lg max-w-lg mx-auto italic">
            Curated bundles for every need and budget
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {packages.map((pkg, i) => (
            <div
              key={pkg.name}
              className={`relative border bg-white flex flex-col animate-on-scroll transition-all duration-500 hover:-translate-y-2 hover:shadow-xl ${pkg.color} ${pkg.highlight ? 'ring-1 ring-primary-900' : ''}`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {pkg.badge && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-900 text-white font-sans text-[10px] font-bold px-4 py-1 tracking-widest uppercase flex items-center gap-1.5 shadow-lg">
                  <Star size={10} fill="currentColor" /> {pkg.badge}
                </div>
              )}

              <div className={`p-8 ${pkg.highlight ? 'bg-primary-50' : 'bg-white border-b border-primary-50'}`}>
                <p className={`font-sans text-[10px] tracking-[0.3em] uppercase mb-1 ${pkg.highlight ? 'text-primary-900' : 'text-primary-400'}`}>
                  {pkg.name}
                </p>
                <h3 className="font-display text-2xl mb-1 text-primary-900">{pkg.tagline}</h3>
                <div className="mt-4 mb-2">
                  <span className="font-display text-4xl text-primary-900">{pkg.price}</span>
                </div>
                <p className={`font-sans text-[10px] uppercase tracking-wider ${pkg.highlight ? 'text-primary-400' : 'text-primary-300'}`}>{pkg.period}</p>
              </div>

              <div className="p-8 flex flex-col flex-1">
                <ul className="space-y-2.5 mb-6 flex-1">
                  {pkg.includes.map(item => (
                    <li key={item} className="flex items-start gap-2.5">
                      <div className="w-4 h-4 rounded-full bg-primary-50 flex items-center justify-center shrink-0 mt-0.5">
                        <Check size={10} className="text-primary-400" />
                      </div>
                      <span className="font-sans text-sm text-primary-600">{item}</span>
                    </li>
                  ))}
                  {pkg.excludes.map(item => (
                    <li key={item} className="flex items-start gap-2.5 opacity-30">
                      <div className="w-4 h-4 rounded-full bg-primary-50 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="text-[8px] text-primary-300">✕</span>
                      </div>
                      <span className="font-sans text-sm text-primary-300 line-through">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className={`w-full text-center py-3 font-sans text-[10px] tracking-widest uppercase font-bold transition-all duration-300 ${
                    pkg.highlight
                      ? 'bg-primary-900 text-white hover:bg-primary-800'
                      : 'border border-primary-100 text-primary-900 hover:bg-primary-900 hover:text-white'
                  }`}
                >
                  Book This Package
                </Link>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center font-sans text-[10px] text-primary-300 mt-4 tracking-wider uppercase">
          * Prices are indicative. Final pricing may vary based on hair length, density and stylist level. All prices inclusive of GST.
        </p>
      </SectionWrapper>

      {/* À la carte price list */}
      <SectionWrapper className="bg-white">
        <div className="text-center mb-14 animate-on-scroll">
          <p className="section-label">À La Carte</p>
          <h2 className="section-title">Full Price List</h2>
          <AnimatedDivider />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {salonPricing.map((section, i) => (
            <div key={section.category} className="animate-on-scroll" style={{ transitionDelay: `${i * 0.1}s` }}>
              <h3 className="font-display text-xl text-primary-900 mb-4 pb-3 border-b border-primary-100">
                {section.category}
              </h3>
              <div className="space-y-0">
                {section.items.map(item => (
                  <div key={item.name} className="flex items-center justify-between py-3 border-b border-primary-50 group hover:bg-primary-50 px-2 -mx-2 transition-colors">
                    <span className="font-sans text-sm text-primary-600 group-hover:text-primary-900 transition-colors">{item.name}</span>
                    <span className="font-display text-base text-primary-900 shrink-0 ml-4">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 bg-primary-50 border border-primary-100 p-6 text-center animate-on-scroll">
          <p className="font-sans text-sm text-primary-600">
            Prices may vary based on hair length, density & product used. 
            <Link to="/booking" className="text-primary-900 font-bold hover:underline ml-1">Book a consultation</Link> for an exact quote.
          </p>
        </div>
      </SectionWrapper>

      {/* Academy Pricing */}
      <SectionWrapper className="bg-primary-50">
        <div className="text-center mb-14 animate-on-scroll">
          <p className="section-label">Hair Academy</p>
          <h2 className="font-display text-4xl md:text-5xl text-primary-900">Academy Course Fees</h2>
          <AnimatedDivider />
          <p className="font-sans text-primary-500 text-lg max-w-lg mx-auto">
            Invest in your future with professional certification that opens real doors
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {academyPackages.map((pkg, i) => (
            <div
              key={pkg.name}
              className={`relative border bg-white animate-on-scroll transition-all duration-500 hover:-translate-y-1 ${
                pkg.popular ? 'border-primary-900 shadow-xl shadow-primary-900/5' : 'border-primary-100'
              }`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-900 text-white font-sans text-[10px] font-bold px-4 py-1 tracking-widest uppercase">
                  Recommended
                </div>
              )}
              <div className="p-7">
                <p className="font-sans text-[10px] text-primary-400 tracking-[0.3em] uppercase mb-1">{pkg.duration}</p>
                <h3 className="font-display text-2xl text-primary-900 mb-4">{pkg.name}</h3>
                <p className="font-display text-3xl text-primary-900 mb-6 font-bold">{pkg.price}</p>
                <ul className="space-y-2.5 mb-7">
                  {pkg.courses.map(c => (
                    <li key={c} className="flex items-start gap-2.5">
                      <Check size={13} className="text-primary-400 shrink-0 mt-0.5" />
                      <span className="font-sans text-sm text-primary-500">{c}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/booking"
                  className={`block text-center py-3 font-sans text-[10px] tracking-widest uppercase font-bold transition-all duration-300 ${
                    pkg.popular
                      ? 'bg-primary-900 text-white hover:bg-primary-800'
                      : 'border border-primary-100 text-primary-900 hover:bg-primary-900 hover:text-white'
                  }`}
                >
                  Enroll Now
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center animate-on-scroll">
          <p className="font-sans text-[10px] text-primary-300 mb-4 uppercase tracking-wider">
            EMI options available · Certificate recognised by Gujarat Skill Development Corporation
          </p>
          <a
            href="tel:+919876543210"
            className="btn-primary inline-flex items-center gap-2"
          >
            Call for Free Counseling <ArrowRight size={13} />
          </a>
        </div>
      </SectionWrapper>
    </div>
  );
}
