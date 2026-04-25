import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

export default function StickyCartBar({ isVisible, product, quantity, onAddToCart }) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          exit={{ y: 100 }}
          className="fixed bottom-0 left-0 w-full bg-white border-t border-primary-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-40 p-4 md:p-6"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            <div className="flex items-center gap-4 hidden sm:flex">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-12 h-12 object-cover rounded"
              />
              <div>
                <h4 className="font-sans font-bold text-primary-900 text-sm truncate max-w-[200px] md:max-w-[300px]">
                  {product.name}
                </h4>
                <div className="flex items-center gap-2">
                  <p className="font-sans font-bold text-primary-900">₹{product.price.toLocaleString('en-IN')}</p>
                  {product.originalPrice && (
                    <p className="font-sans text-xs text-primary-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</p>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-4 w-full sm:w-auto">
              <div className="text-right hidden sm:block">
                <span className="font-sans text-xs text-primary-500 uppercase tracking-wider block">Quantity</span>
                <span className="font-sans font-bold text-primary-900">{quantity}</span>
              </div>
              <button
                onClick={onAddToCart}
                className="w-full sm:w-auto flex-1 sm:flex-none bg-primary-900 text-white font-sans text-xs uppercase tracking-widest font-bold py-4 px-8 flex items-center justify-center gap-2 hover:bg-primary-800 transition-colors rounded-sm"
              >
                <ShoppingBag size={16} /> Add to Cart - ₹{(product.price * quantity).toLocaleString('en-IN')}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
