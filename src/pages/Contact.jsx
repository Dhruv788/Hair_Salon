// src/pages/Contact.jsx
import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ChevronDown, ChevronUp, Instagram, Facebook } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import SectionWrapper from '../components/SectionWrapper';
import AnimatedDivider from '../components/AnimatedDivider';
import useScrollAnimation from '../hooks/useScrollAnimation';

const faqs = [
  {
    q: 'Do I need to book in advance?',
    a: 'We recommend booking at least 2–3 days in advance for regular services and 2–4 weeks for bridal packages to guarantee your preferred date and time slot.',
  },
  {
    q: 'What products do you use?',
    a: 'We exclusively use premium professional-grade products including L\'Oréal Professionnel, Kérastase, Wella Professionals and other international salon brands.',
  },
  {
    q: 'Do you offer a trial for bridal makeup?',
    a: 'Yes! All bridal packages include a mandatory trial session 2–4 weeks before the wedding day so we can perfect your look together.',
  },
  {
    q: 'What is your cancellation policy?',
    a: 'We require 24 hours notice for cancellations. Late cancellations may incur a 50% service fee. Bridal package deposits are non-refundable within 7 days of the booking.',
  },
  {
    q: 'How do I enroll in the Hair Academy?',
    a: 'You can book a free counseling session via our booking page or call/WhatsApp us directly. We offer courses starting every month.',
  },
  {
    q: 'Do you offer home services?',
    a: 'We offer doorstep bridal makeup and hair services within Vadodara city limits. Additional travel charges may apply. Contact us for details.',
  },
];

function FAQItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-primary-100">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="font-display text-base text-primary-900 group-hover:text-primary-600 transition-colors pr-4">
          {item.q}
        </span>
        {open
          ? <ChevronUp size={16} className="text-primary-900 shrink-0" />
          : <ChevronDown size={16} className="text-primary-300 shrink-0 group-hover:text-primary-900 transition-colors" />}
      </button>
      <div className={`overflow-hidden transition-all duration-400 ${open ? 'max-h-40 pb-5' : 'max-h-0'}`}>
        <p className="font-sans text-sm text-primary-500 leading-relaxed">{item.a}</p>
      </div>
    </div>
  );
}

export default function Contact() {
  useScrollAnimation();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Demo: simulate send
    setTimeout(() => { setSent(true); setForm({ name: '', email: '', message: '' }); }, 800);
  };

  return (
    <div>
      <PageHeader
        label="Get In Touch"
        title="Contact Us"
        subtitle="We'd love to hear from you. Reach out for bookings, courses, or anything else."
      />

      <SectionWrapper className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info */}
          <div className="space-y-6 animate-on-scroll">
            <div>
              <p className="section-label">Reach Us</p>
              <h2 className="font-display text-3xl text-primary-900">Let's Connect</h2>
              <div className="w-10 h-px bg-primary-900 mt-4" />
            </div>

            {[
              {
                icon: MapPin,
                label: 'Address',
                value: '123 Salon Street, Alkapuri,\nVadodara, Gujarat 390007',
                href: 'https://maps.google.com',
              },
              { icon: Phone, label: 'Phone / WhatsApp', value: '+91 98765 43210', href: 'tel:+919876543210' },
              { icon: Mail, label: 'Email', value: 'hello@eminencesalon.in', href: 'mailto:hello@eminencesalon.in' },
            ].map(({ icon: Icon, label, value, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                <div className="w-10 h-10 border border-primary-100 flex items-center justify-center shrink-0 group-hover:bg-primary-900 transition-colors duration-300">
                  <Icon size={15} className="text-primary-400 group-hover:text-white transition-colors duration-300" />
                </div>
                <div>
                  <p className="font-sans text-[10px] text-primary-300 uppercase tracking-widest mb-0.5">{label}</p>
                  <p className="font-sans text-sm text-primary-900 group-hover:text-primary-600 transition-colors whitespace-pre-line">{value}</p>
                </div>
              </a>
            ))}

            {/* Hours */}
            <div className="bg-primary-50 p-6 border border-primary-100">
              <div className="flex items-center gap-2 mb-4">
                <Clock size={14} className="text-primary-900" />
                <p className="font-sans text-[10px] tracking-[0.25em] uppercase text-primary-900 font-bold">Opening Hours</p>
              </div>
              {[
                ['Mon – Fri', '9:00 AM – 7:00 PM'],
                ['Saturday', '8:30 AM – 8:00 PM'],
                ['Sunday', '10:00 AM – 6:00 PM'],
              ].map(([day, time]) => (
                <div key={day} className="flex justify-between py-2 border-b border-primary-100/50 last:border-0">
                  <span className="font-sans text-xs text-primary-400">{day}</span>
                  <span className="font-sans text-xs text-primary-900 font-bold">{time}</span>
                </div>
              ))}
            </div>

            {/* Social */}
            <div>
              <p className="font-sans text-[10px] text-primary-400 uppercase tracking-widest mb-3">Follow Us</p>
              <div className="flex gap-3">
                {[
                  { icon: Instagram, href: '#', label: 'Instagram' },
                  { icon: Facebook, href: '#', label: 'Facebook' },
                ].map(({ icon: Icon, href, label }) => (
                  <a key={label} href={href} className="w-10 h-10 border border-primary-100 flex items-center justify-center text-primary-400 hover:border-primary-900 hover:text-primary-900 transition-all duration-300">
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Message Form */}
          <div className="lg:col-span-2 animate-on-scroll" style={{ transitionDelay: '0.15s' }}>
            <div className="bg-white border border-primary-100 p-8 md:p-10 mb-8">
              <h3 className="font-display text-2xl text-primary-900 mb-1">Send a Message</h3>
              <p className="font-sans text-sm text-primary-400 mb-7">We typically reply within 2–3 hours during business hours.</p>

              {sent ? (
                <div className="bg-green-50 border border-green-200 p-6 text-center">
                  <p className="font-display text-xl text-green-700 mb-1">Message Sent! 🎉</p>
                  <p className="font-sans text-sm text-green-600">We'll get back to you shortly.</p>
                  <button onClick={() => setSent(false)} className="mt-4 btn-outline text-xs py-2">Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block font-sans text-[10px] tracking-[0.2em] uppercase text-primary-400 mb-2 font-bold">Name *</label>
                      <input
                        type="text" required
                        value={form.name}
                        onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                        placeholder="Your name"
                        className="w-full border border-primary-100 bg-primary-50 px-4 py-3 font-sans text-sm focus:outline-none focus:border-primary-900 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block font-sans text-[10px] tracking-[0.2em] uppercase text-primary-400 mb-2 font-bold">Email *</label>
                      <input
                        type="email" required
                        value={form.email}
                        onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                        placeholder="your@email.com"
                        className="w-full border border-primary-100 bg-primary-50 px-4 py-3 font-sans text-sm focus:outline-none focus:border-primary-900 transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block font-sans text-[10px] tracking-[0.2em] uppercase text-primary-400 mb-2 font-bold">Message *</label>
                    <textarea
                      required rows={5}
                      value={form.message}
                      onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
                      placeholder="How can we help you?"
                      className="w-full border border-primary-100 bg-primary-50 px-4 py-3 font-sans text-sm focus:outline-none focus:border-primary-900 transition-colors resize-none"
                    />
                  </div>
                  <button type="submit" className="btn-primary w-full py-3.5">Send Message</button>
                </form>
              )}
            </div>

            {/* Map embed placeholder */}
            <div className="relative overflow-hidden bg-primary-50 border border-primary-100 h-48 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={28} className="text-primary-900 mx-auto mb-2" />
                <p className="font-display text-sm text-primary-900 mb-1 font-bold">123 Salon Street, Alkapuri</p>
                <p className="font-sans text-[10px] text-primary-400 uppercase tracking-widest">Vadodara, Gujarat 390007</p>
                <a
                  href="https://maps.google.com/?q=Alkapuri+Vadodara"
                  target="_blank" rel="noopener noreferrer"
                  className="inline-block mt-3 font-sans text-[10px] text-primary-900 underline uppercase tracking-widest font-bold"
                >
                  Open in Google Maps →
                </a>
              </div>
              {/* Decorative grid */}
              <div className="absolute inset-0 opacity-10 pointer-events-none"
                style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '40px 40px' }}
              />
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* FAQ */}
      <SectionWrapper className="bg-white">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12 animate-on-scroll">
            <p className="section-label">FAQ</p>
            <h2 className="section-title">Frequently Asked Questions</h2>
            <AnimatedDivider />
          </div>
          <div className="animate-on-scroll">
            {faqs.map((item, i) => <FAQItem key={i} item={item} />)}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
