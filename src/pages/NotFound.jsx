import { Link } from 'react-router-dom';
import { Scissors, ArrowRight, Home } from 'lucide-react';
import logo from '../assets/logo.png';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 relative overflow-hidden">
      {/* Decorative rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary-50 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-primary-50 rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] border border-primary-100 rounded-full pointer-events-none" />
 
      <div className="text-center relative z-10 max-w-lg">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-10">
          <Link to="/">
            <img 
              src={logo} 
              alt="Eminence Logo" 
              className="h-10 w-auto opacity-80" 
            />
          </Link>
        </div>
 
        {/* 404 */}
        <p className="font-display text-[120px] md:text-[160px] text-primary-50 leading-none select-none -mb-8">
          404
        </p>
 
        <div className="relative">
          <h1 className="font-display text-3xl md:text-4xl text-primary-900 mb-3">
            Page Not Found
          </h1>
          <div className="w-12 h-px bg-primary-900 mx-auto mb-5" />
          <p className="font-body text-primary-400 text-base leading-relaxed mb-8 italic">
            Looks like this page wandered off for a haircut and hasn't come back yet. Let's get you back on track.
          </p>
        </div>
 
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="btn-rosewood inline-flex items-center gap-2"
          >
            <Home size={14} /> Go Home
          </Link>
          <Link
            to="/booking"
            className="border border-primary-100 text-primary-900 px-6 py-3 font-sans font-bold tracking-widest text-[10px] uppercase hover:bg-primary-900 hover:text-white transition-all duration-300 inline-flex items-center gap-2"
          >
            Book Appointment <ArrowRight size={13} />
          </Link>
        </div>
 
        {/* Quick links */}
        <div className="mt-10 pt-8 border-t border-primary-50">
          <p className="font-sans text-[10px] text-primary-300 uppercase tracking-widest mb-4 font-bold">Or jump to</p>
          <div className="flex flex-wrap justify-center gap-4">
            {[['/', 'Home'], ['/services', 'Services'], ['/portfolio', 'Portfolio'], ['/contact', 'Contact']].map(([path, label]) => (
              <Link
                key={path}
                to={path}
                className="font-sans text-[10px] text-primary-400 hover:text-primary-900 transition-colors tracking-[0.2em] uppercase font-bold"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
