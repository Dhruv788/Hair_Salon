import { Link } from 'react-router-dom';
import { Scissors, Instagram, Facebook, Phone, MapPin, Mail } from 'lucide-react';
import logo from '../assets/logo.png';

export default function Footer() {
  return (
    <footer className="relative bg-primary-50 text-primary-900 overflow-hidden border-t border-primary-100">
      <div className="absolute inset-0 z-0 bg-white" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <img 
                src={logo} 
                alt="Eminence Logo" 
                className="h-8 w-auto grayscale brightness-0 opacity-80"
              />
            </Link>
            <p className="font-sans text-primary-500 text-sm leading-relaxed max-w-xs mb-6">
              Where artistry meets elegance. Premium hair salon services and professional academy training in the heart of the city.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-9 h-9 border border-primary-200 flex items-center justify-center hover:border-primary-900 hover:text-primary-900 transition-all duration-300">
                <Instagram size={14} />
              </a>
              <a href="#" className="w-9 h-9 border border-primary-200 flex items-center justify-center hover:border-primary-900 hover:text-primary-900 transition-all duration-300">
                <Facebook size={14} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <p className="font-sans text-xs tracking-[0.25em] uppercase text-primary-400 mb-5">Navigation</p>
            <ul className="space-y-3">
              {[['/', 'Home'], ['/services', 'Services'], ['/portfolio', 'Portfolio'], ['/contact', 'Contact'], ['/booking', 'Book Now']].map(([path, label]) => (
                <li key={path}>
                  <Link to={path} className="font-sans text-sm text-primary-500 hover:text-primary-900 transition-colors duration-300">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-sans text-xs tracking-[0.25em] uppercase text-primary-400 mb-5">Contact</p>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={14} className="text-primary-400 mt-0.5 shrink-0" />
                <span className="font-sans text-sm text-primary-500">123 Salon Street, Alkapuri, Vadodara, Gujarat 390007</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={14} className="text-primary-400 shrink-0" />
                <a href="tel:+919876543210" className="font-sans text-sm text-primary-500 hover:text-primary-900 transition-colors duration-300">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail size={14} className="text-primary-400 shrink-0" />
                <a href="mailto:hello@eminencesalon.in" className="font-sans text-sm text-primary-500 hover:text-primary-900 transition-colors duration-300">
                  hello@eminencesalon.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-sans text-xs text-primary-300">
            © {new Date().getFullYear()} Eminence Hair Salon & Academy. All rights reserved.
          </p>
          <p className="font-sans text-xs text-primary-300">
            Crafted by <a href="https://4freshers.vercel.app" target="_blank" rel="noopener noreferrer" className="text-primary-400 hover:text-primary-900 hover:underline transition-all">4Freshers</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
