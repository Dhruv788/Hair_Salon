import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Search } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { dummyProducts } from '../data/dummyData';
import { useShop } from '../context/ShopContext';
import { useToast } from '../context/ToastContext';

export default function Shop() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const toast = useToast();

  const categories = ['All', ...new Set(dummyProducts.map(p => p.category))];

  const filtered = dummyProducts.filter(p => {
    const sMatch = p.name.toLowerCase().includes(search.toLowerCase());
    const cMatch = category === 'All' || p.category === category;
    return sMatch && cMatch;
  });

  const handleAddToCart = (product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart`);
  };

  const handleWishlist = (product) => {
    toggleWishlist(product);
    if (!isInWishlist(product.id)) {
      toast.success(`${product.name} added to wishlist`);
    } else {
      toast.info(`${product.name} removed from wishlist`);
    }
  };

  return (
    <div className="pt-24 pb-20">
      <PageHeader 
        title="Salon Shop" 
        subtitle="Premium products curated for your hair care needs." 
      />

      <div className="max-w-7xl mx-auto px-6 mt-12 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`font-sans text-[10px] uppercase tracking-widest font-bold px-4 py-2 border transition-colors whitespace-nowrap ${
                  category === cat
                    ? 'bg-primary-900 border-primary-900 text-white'
                    : 'bg-transparent border-primary-900 text-primary-900 hover:bg-primary-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-transparent border-b border-primary-200 py-2 pl-9 pr-4 font-sans text-xs focus:outline-none focus:border-primary-900 transition-colors"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-2xl text-primary-300">No products found.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {filtered.map(product => (
              <div key={product.id} className="group relative border border-primary-100 hover:border-primary-900 transition-colors bg-white">
                <div className="relative aspect-square overflow-hidden bg-primary-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <button
                    onClick={() => handleWishlist(product)}
                    className="absolute top-3 right-3 p-2 bg-white rounded-full shadow hover:bg-primary-50 transition-colors"
                  >
                    <Heart
                      size={16}
                      className={isInWishlist(product.id) ? "fill-red-500 text-red-500" : "text-primary-900"}
                    />
                  </button>
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/60 to-transparent">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-primary-900 text-white font-sans text-[10px] uppercase tracking-widest font-bold py-2.5 flex items-center justify-center gap-2 hover:bg-primary-800 transition-colors"
                    >
                      <ShoppingBag size={14} /> Add to Cart
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <p className="font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">{product.category}</p>
                  <Link to={`/shop/${product.id}`} className="block">
                    <h3 className="font-display text-lg text-primary-900 hover:text-primary-600 transition-colors line-clamp-1">{product.name}</h3>
                  </Link>
                  <div className="flex items-center justify-between mt-2">
                    <p className="font-sans text-sm text-primary-900 font-bold">₹{product.price.toLocaleString('en-IN')}</p>
                    <span className="font-sans text-xs text-primary-400">⭐ {product.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
