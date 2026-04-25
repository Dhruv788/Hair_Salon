// src/pages/Home.jsx
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Star, ShoppingBag, ShieldCheck, Heart, Sparkles, Tv } from 'lucide-react';
import { motion } from 'framer-motion';
import SectionWrapper from '../components/SectionWrapper';
import { dummyProducts, categories, testimonials } from '../data/dummyData';
import { useShop } from '../context/ShopContext';
import { useToast } from '../context/ToastContext';
import useScrollAnimation from '../hooks/useScrollAnimation';

export default function Home() {
  useScrollAnimation();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const toast = useToast();

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
    toast.success(`${product.name} added to cart`);
  };

  const handleWishlist = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
    if (!isInWishlist(product.id)) {
      toast.success(`${product.name} added to wishlist`);
    } else {
      toast.info(`${product.name} removed from wishlist`);
    }
  };

  return (
    <div className="overflow-x-hidden pt-16">
      {/* ── TOP ANNOUNCEMENT BAR ── */}
      <div className="bg-primary-900 text-white py-2 px-4 text-center text-xs font-sans tracking-widest uppercase animate-pulse">
        End of Season Sale: Flat 30% Off + 10% Extra - Valid till 26th April
      </div>

      {/* ── HERO BANNER ── */}
      <section className="relative h-[80vh] bg-primary-50 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1600&q=80"
            alt="Hair Originals Hero"
            className="w-full h-full object-cover opacity-90 object-top"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto px-6 animate-fade-up">
          <span className="inline-block py-1 px-3 bg-white/20 backdrop-blur-md border border-white/30 text-white text-[10px] font-bold tracking-[0.2em] uppercase rounded-full mb-6">
            100% Natural Human Hair
          </span>
          <h1 className="font-display text-5xl md:text-7xl text-white leading-tight mb-6 drop-shadow-lg">
            Transform Your Look <br />Instantly
          </h1>
          <p className="font-sans text-white/90 text-lg md:text-xl mb-10 font-light drop-shadow-md">
            Premium hair extensions, toppers, and patches designed to seamlessly blend with your natural hair.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/shop" className="bg-white text-primary-900 font-sans font-bold uppercase tracking-widest text-xs py-4 px-10 hover:bg-primary-50 transition-colors rounded-sm flex items-center justify-center gap-2">
              Shop Bestsellers <ArrowRight size={16} />
            </Link>
            <Link to="/shop?category=hair-loss" className="bg-transparent border border-white text-white font-sans font-bold uppercase tracking-widest text-xs py-4 px-10 hover:bg-white/10 transition-colors rounded-sm flex items-center justify-center">
              Hair Loss Solutions
            </Link>
          </div>
        </div>
      </section>

      {/* ── AS SEEN ON SHARK TANK STRIP ── */}
      <div className="bg-primary-900 border-y border-primary-800 overflow-hidden py-4 relative z-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-white">
          <div className="flex items-center gap-3">
            <Tv className="text-yellow-400" size={24} />
            <span className="font-display text-xl tracking-wider">AS SEEN ON SHARK TANK INDIA</span>
          </div>
          <div className="hidden md:block w-px h-8 bg-white/20" />
          <div className="flex items-center gap-6 opacity-80 text-sm font-sans font-bold uppercase tracking-widest">
            <span>Featured Brand</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
            <span>Premium Quality</span>
            <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
            <span>Trusted Choice</span>
          </div>
        </div>
      </div>

      {/* ── SHOP BY CATEGORY (CIRCLES) ── */}
      <SectionWrapper className="bg-white pb-10">
        <div className="text-center mb-12 animate-on-scroll">
          <h2 className="font-display text-4xl text-primary-900 mb-4">Shop By Category</h2>
          <p className="font-sans text-primary-400 uppercase tracking-widest text-xs font-bold">Find your perfect match</p>
        </div>
        
        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-8 max-w-5xl mx-auto">
          {categories.map((cat, i) => (
            <Link key={cat.id} to={cat.link} className="flex flex-col items-center group animate-on-scroll" style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-primary-50 group-hover:border-primary-200 transition-all duration-300 mb-4 shadow-sm relative">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/10 transition-colors" />
              </div>
              <span className="font-sans font-bold text-xs text-primary-900 uppercase tracking-wider text-center">{cat.name}</span>
            </Link>
          ))}
        </div>
      </SectionWrapper>

      {/* ── BESTSELLERS GRID ── */}
      <SectionWrapper className="bg-primary-50">
        <div className="flex items-end justify-between mb-12 animate-on-scroll">
          <div>
            <h2 className="font-display text-4xl text-primary-900 mb-2">Our Bestsellers</h2>
            <p className="font-sans text-primary-600">Loved by thousands of women worldwide</p>
          </div>
          <Link to="/shop" className="hidden md:flex items-center gap-2 font-sans text-xs uppercase tracking-widest font-bold text-primary-900 hover:text-primary-600 transition-colors border-b border-primary-900 pb-1">
            View All Products
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dummyProducts.slice(0, 4).map((product, i) => (
            <div key={product.id} className="bg-white rounded-md overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group animate-on-scroll cursor-pointer" style={{ transitionDelay: `${i * 0.1}s` }} onClick={() => navigate(`/shop/${product.id}`)}>
              <div className="relative aspect-[4/5] overflow-hidden bg-gray-100">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2">
                  {product.stock <= 10 && (
                    <span className="bg-red-500 text-white text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm">Selling Fast</span>
                  )}
                  {i === 0 && (
                    <span className="bg-primary-900 text-white text-[9px] font-bold uppercase tracking-widest px-2 py-1 rounded-sm">Bestseller</span>
                  )}
                </div>

                {/* Wishlist Button */}
                <button 
                  onClick={(e) => handleWishlist(e, product)}
                  className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur rounded-full shadow hover:bg-white transition-colors"
                >
                  <Heart size={16} className={isInWishlist(product.id) ? "fill-red-500 text-red-500" : "text-primary-900"} />
                </button>
              </div>

              <div className="p-5 flex flex-col h-full">
                <div className="flex items-center gap-1 mb-2">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} size={12} className={idx < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
                  ))}
                  <span className="text-xs text-primary-400 ml-1">({product.reviews || Math.floor(Math.random() * 200) + 50})</span>
                </div>
                
                <h3 className="font-sans font-bold text-primary-900 text-sm mb-1 group-hover:text-primary-500 transition-colors line-clamp-2">
                  {product.name}
                </h3>
                
                <p className="font-sans text-[10px] text-primary-400 uppercase tracking-widest mb-4">
                  {product.category}
                </p>

                <div className="mt-auto">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="font-sans font-bold text-primary-900">₹{product.price.toLocaleString('en-IN')}</span>
                    {product.originalPrice && (
                      <span className="font-sans text-xs text-primary-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                    )}
                  </div>
                  
                  <button 
                    onClick={(e) => handleAddToCart(e, product)}
                    disabled={product.stock === 0}
                    className="w-full bg-primary-50 text-primary-900 border border-primary-200 font-sans text-xs uppercase tracking-widest font-bold py-3 flex items-center justify-center gap-2 group-hover:bg-primary-900 group-hover:text-white group-hover:border-primary-900 transition-all rounded-sm disabled:opacity-50"
                  >
                    {product.stock > 0 ? <><ShoppingBag size={14} /> Add to Cart</> : "Out of Stock"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-10 text-center md:hidden animate-on-scroll">
          <Link to="/shop" className="btn-outline inline-block">
            View All Products
          </Link>
        </div>
      </SectionWrapper>

      {/* ── WHY CHOOSE US ── */}
      <SectionWrapper className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative animate-on-scroll">
            <div className="aspect-square md:aspect-[4/3] lg:aspect-square overflow-hidden rounded-2xl">
              <img src="https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?w=800&q=80" alt="Quality Hair" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-8 -right-8 md:-bottom-12 md:-right-12 bg-white p-6 rounded-xl shadow-2xl max-w-xs border border-primary-50 hidden sm:block">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center">
                  <ShieldCheck className="text-primary-500" size={24} />
                </div>
                <div>
                  <h4 className="font-sans font-bold text-primary-900">100% Remy Hair</h4>
                  <p className="font-sans text-xs text-primary-500">Ethically sourced</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="animate-on-scroll">
            <h2 className="font-display text-4xl lg:text-5xl text-primary-900 mb-6">Why Choose Hair Originals?</h2>
            <p className="font-sans text-primary-600 leading-relaxed mb-10">
              We believe everyone deserves to feel confident and beautiful. Our extensions are crafted from the highest quality 100% natural human hair, ensuring a seamless, undetectable blend with your own locks.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Sparkles, title: 'Seamless Blending', desc: 'Designed to mimic natural hair growth for a flawless finish.' },
                { icon: ShieldCheck, title: 'Premium Quality', desc: 'Can be washed, styled, and colored just like your own hair.' },
                { icon: Heart, title: 'Lightweight Comfort', desc: 'Breathable bases that you can wear comfortably all day long.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1">
                    <item.icon size={20} className="text-primary-500" />
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-primary-900 mb-1">{item.title}</h4>
                    <p className="font-sans text-sm text-primary-500">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-10">
              <Link to="/shop" className="btn-primary inline-flex items-center gap-2">
                Discover the Magic <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </SectionWrapper>

      {/* ── REVIEWS / TRANSFORMATIONS ── */}
      <SectionWrapper className="bg-primary-900 text-white">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="font-display text-4xl lg:text-5xl mb-4">Real Women. Real Transformations.</h2>
          <p className="font-sans text-white/70">Join our community of over 10,000+ happy customers</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={t.id} className="bg-white/5 border border-white/10 rounded-xl p-8 backdrop-blur-sm animate-on-scroll" style={{ transitionDelay: `${i * 0.15}s` }}>
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, idx) => (
                  <Star key={idx} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="font-body text-white/90 leading-relaxed mb-8 italic">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-display text-xl">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="font-sans font-bold">{t.name}</h4>
                  <p className="font-sans text-xs text-white/50 uppercase tracking-widest">{t.role === 'Academy Graduate' ? 'Verified Buyer' : t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </div>
  );
}
