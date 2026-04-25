import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag, User } from 'lucide-react';
import logo from '../assets/logo.png';
import { useShop } from '../context/ShopContext';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/shop', label: 'Shop' },
  { path: '/pricing', label: 'Pricing' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { cartItems } = useShop();

  const cartItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location]);

  const textColor = 'text-primary-900';
  const navItemColor = 'text-primary-500 hover:text-primary-900';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-white/80 backdrop-blur-md shadow-md border-b border-primary-100/50 py-4' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group relative z-50">
          <img 
            src={logo} 
            alt="Eminence Logo" 
            className="h-7 md:h-8 w-auto grayscale brightness-0 opacity-80"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-12">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-sans text-[10px] tracking-[0.25em] uppercase transition-all duration-300 relative group ${
                location.pathname === link.path
                  ? 'text-primary-900'
                  : navItemColor
              }`}
            >
              {link.label}
              <span className={`absolute -bottom-2 left-0 h-[1px] bg-primary-900 transition-all duration-300 ${
                location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
              }`} />
            </Link>
          ))}
          <Link 
            to="/admin" 
            className="font-sans text-[10px] tracking-[0.25em] uppercase text-primary-300 hover:text-primary-900 transition-colors duration-300"
          >
            Admin
          </Link>
        </div>

        {/* CTA Elements */}
        <div className="flex items-center gap-5">
          <Link to="/profile" className={`${navItemColor} transition-colors p-1 hidden sm:block`} title="Account">
            <User size={18} />
          </Link>
          
          <Link to="/cart" className={`${navItemColor} transition-colors p-1 relative`} title="Cart">
            <ShoppingBag size={18} />
            {cartItemsCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary-900 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
          </Link>

          <Link
            to="/booking"
            className="hidden md:block btn-primary !py-3 !px-8 !text-[11px] font-bold"
          >
            Book Now
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden transition-colors duration-500 ${textColor} ml-2`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
        isOpen ? 'max-h-screen opacity-100 py-10' : 'max-h-0 opacity-0'
      } bg-white border-t border-primary-50`}>
        <div className="px-8 flex flex-col gap-8 text-center">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-sans text-xs tracking-[0.3em] uppercase transition-all duration-300 ${
                location.pathname === link.path 
                  ? 'text-primary-900 font-bold' 
                  : 'text-primary-500'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link 
            to="/booking"
            className="mt-4 bg-primary-900 text-white py-4 font-sans text-xs tracking-[0.2em] uppercase font-bold"
          >
            Book Appointment
          </Link>
          <div className="flex justify-center gap-6 mt-4">
             <Link to="/profile" className="flex items-center gap-2 font-sans text-xs text-primary-500 uppercase tracking-widest"><User size={16}/> Profile</Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
