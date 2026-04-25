import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Heart, ShoppingBag, Plus, Minus, Star, ChevronRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { dummyProducts } from '../data/dummyData';
import { useShop } from '../context/ShopContext';
import { useToast } from '../context/ToastContext';
import Accordion from '../components/Accordion';
import StickyCartBar from '../components/StickyCartBar';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [showStickyCart, setShowStickyCart] = useState(false);
  const addToCartRef = useRef(null);
  
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const toast = useToast();

  useEffect(() => {
    const found = dummyProducts.find(p => p.id === id);
    if (found) {
      setProduct(found);
    } else {
      navigate('/shop');
    }
    // Scroll to top on load
    window.scrollTo(0, 0);
  }, [id, navigate]);

  // Handle sticky cart visibility
  useEffect(() => {
    const handleScroll = () => {
      if (addToCartRef.current) {
        const rect = addToCartRef.current.getBoundingClientRect();
        // Show sticky bar when the original add to cart button scrolls out of view
        setShowStickyCart(rect.bottom < 0);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!product) return null;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast.success(`${quantity}x ${product.name} added to cart`);
  };

  const handleWishlist = () => {
    toggleWishlist(product);
    if (!isInWishlist(product.id)) {
      toast.success(`${product.name} added to wishlist`);
    } else {
      toast.info(`${product.name} removed from wishlist`);
    }
  };

  // Setup gallery images
  const images = product.gallery || [product.image];

  return (
    <div className="pt-24 pb-32 max-w-7xl mx-auto px-4 md:px-6 relative">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 font-sans text-xs uppercase tracking-widest text-primary-400 mb-8 font-bold overflow-x-auto whitespace-nowrap pb-2">
        <Link to="/" className="hover:text-primary-900 transition-colors">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-primary-900 transition-colors">Shop</Link>
        <ChevronRight size={12} />
        <span className="text-primary-900 truncate">{product.name}</span>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
        {/* Product Gallery (Left) */}
        <div className="w-full lg:w-1/2 flex flex-col gap-4 sticky top-24 h-fit z-10">
          <div className="aspect-[4/5] bg-primary-50 rounded-lg overflow-hidden relative group">
             <motion.img 
               key={activeImage}
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 0.3 }}
               src={images[activeImage]} 
               alt={product.name}
               className="w-full h-full object-cover"
             />
             <button
               onClick={handleWishlist}
               className="absolute top-4 right-4 p-3 bg-white/80 backdrop-blur rounded-full shadow hover:bg-white transition-all z-10"
             >
               <Heart
                 size={20}
                 className={isInWishlist(product.id) ? "fill-red-500 text-red-500" : "text-primary-900"}
               />
             </button>
             
             {/* Product Tags */}
             {product.stock <= 5 && product.stock > 0 && (
               <div className="absolute top-4 left-4 bg-red-500 text-white font-sans text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-sm">
                 Only {product.stock} left
               </div>
             )}
          </div>
          
          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`relative w-20 h-24 flex-shrink-0 rounded-md overflow-hidden border-2 transition-all ${activeImage === index ? 'border-primary-900' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt={`${product.name} thumbnail ${index+1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details (Right) */}
        <div className="w-full lg:w-1/2 flex flex-col">
          <p className="font-sans text-[10px] uppercase tracking-[0.2em] font-bold text-primary-400 mb-2">{product.category}</p>
          <h1 className="font-display text-4xl lg:text-5xl text-primary-900 mb-4">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300"} />
              ))}
              <span className="font-sans text-sm text-primary-400 ml-2">
                {product.rating} {product.reviews ? `(${product.reviews} reviews)` : ''}
              </span>
            </div>
          </div>

          <div className="flex items-end gap-4 mb-8 flex-wrap">
            <span className="font-sans text-3xl lg:text-4xl text-primary-900 font-bold">₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice && (
              <span className="font-sans text-xl text-primary-400 line-through mb-1">₹{product.originalPrice.toLocaleString('en-IN')}</span>
            )}
            {product.originalPrice && (
              <span className="font-sans text-xs font-bold text-green-600 mb-2 bg-green-50 px-2 py-1 rounded-sm uppercase tracking-wider">
                Save ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <p className="font-body text-primary-600 mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Features List */}
          {product.features && (
            <ul className="mb-8 space-y-3">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-3 font-body text-primary-700">
                  <span className="mt-1 bg-primary-100 p-1 rounded-full text-primary-900"><Check size={12} /></span>
                  {feature}
                </li>
              ))}
            </ul>
          )}

          {/* Add to Cart Section */}
          <div className="bg-primary-50 p-6 rounded-lg mb-10" ref={addToCartRef}>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center bg-white border border-primary-200 rounded-sm w-full sm:w-auto h-14">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 h-full text-primary-400 hover:text-primary-900 hover:bg-primary-50 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <span className="font-sans text-sm font-bold w-12 text-center">{quantity}</span>
                <button 
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-4 h-full text-primary-400 hover:text-primary-900 hover:bg-primary-50 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="w-full flex-1 bg-primary-900 text-white font-sans text-xs uppercase tracking-widest font-bold h-14 flex items-center justify-center gap-2 hover:bg-primary-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed rounded-sm"
              >
                {product.stock > 0 ? (
                  <><ShoppingBag size={16} /> Add to Cart</>
                ) : (
                  "Out of Stock"
                )}
              </button>
            </div>
            {product.stock > 0 && product.stock <= 10 && (
              <p className="text-red-500 font-sans text-xs mt-3 flex items-center gap-1 font-bold">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                Hurry! Only {product.stock} units left in stock.
              </p>
            )}
          </div>

          {/* Accordions */}
          <div className="mt-4">
            {product.details && (
              <Accordion title="Product Details" defaultOpen={true}>
                <p>{product.details}</p>
              </Accordion>
            )}
            {product.howToUse && (
              <Accordion title="How To Use">
                <p className="whitespace-pre-line">{product.howToUse}</p>
              </Accordion>
            )}
            {product.shipping && (
              <Accordion title="Shipping & Returns">
                <p>{product.shipping}</p>
              </Accordion>
            )}
            {!product.details && !product.howToUse && !product.shipping && (
              <Accordion title="Product Details" defaultOpen={true}>
                <p>{product.description}</p>
                <p className="mt-2 font-bold text-primary-900">Category: {product.category}</p>
              </Accordion>
            )}
          </div>

          <div className="border-t border-primary-100 pt-6 mt-8">
            <div className="flex items-center justify-between text-sm font-sans text-primary-600">
              <span>Secure checkout</span>
              <div className="flex gap-2">
                <span className="px-2 py-1 bg-gray-100 rounded text-xs font-bold text-primary-900">VISA</span>
                <span className="px-2 py-1 bg-gray-100 rounded text-xs font-bold text-primary-900">UPI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Sticky Cart Bar */}
      <StickyCartBar 
        isVisible={showStickyCart && product.stock > 0} 
        product={product} 
        quantity={quantity}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}

