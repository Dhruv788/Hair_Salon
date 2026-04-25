import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, CheckCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useShop } from '../context/ShopContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { addDocument } from '../firebase/firestore-rest';
import CheckoutAuthModal from '../components/CheckoutAuthModal';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useShop();
  const { currentUser } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  // Save to Firestore — works even without Firebase Auth because rules allow open create
  const processOrder = async (user) => {
    if (!user || cartItems.length === 0) return;
    setIsProcessing(true);
    try {
      const orderData = {
        userId: user.uid,
        userEmail: user.email,
        userName: user.name || user.displayName || '',
        items: cartItems.map(i => ({
          id: i.id,
          name: i.name,
          price: i.price,
          quantity: i.quantity,
          image: i.image || '',
        })),
        total: cartTotal,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      };

      const doc = await addDocument('orders', orderData);
      clearCart();
      setOrderId(doc.id);
      setOrderPlaced(true);
      toast.success('Order confirmed! 🎉');
    } catch (err) {
      console.error('Order failed:', err);
      toast.error('Failed to place order: ' + err.message);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCheckoutClick = () => {
    if (!currentUser) {
      setIsAuthModalOpen(true);
      return;
    }
    processOrder(currentUser);
  };

  // ── Order success screen ──────────────────────────────────────────────
  if (orderPlaced) {
    return (
      <div className="pt-24 pb-20 min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <div className="bg-green-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-500" />
        </div>
        <h2 className="font-display text-4xl text-primary-900 mb-3">Order Confirmed!</h2>
        <p className="font-sans text-primary-400 mb-2 max-w-md mx-auto">
          Thank you for your purchase. Your order has been placed successfully.
        </p>
        <p className="font-sans text-xs text-primary-300 mb-8 font-bold uppercase tracking-widest">
          Order ID: {orderId.slice(-8).toUpperCase()}
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <button
            onClick={() => navigate('/profile')}
            className="bg-primary-900 text-white px-8 py-3 font-sans text-xs uppercase tracking-widest font-bold hover:bg-primary-800 transition-colors"
          >
            View My Orders
          </button>
          <Link
            to="/shop"
            className="border border-primary-200 text-primary-900 px-8 py-3 font-sans text-xs uppercase tracking-widest font-bold hover:bg-primary-50 transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="pt-24 pb-20 min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <h2 className="font-display text-4xl text-primary-900 mb-6">Your Cart is Empty</h2>
        <p className="font-sans text-primary-400 mb-8 max-w-md mx-auto">
          Looks like you haven't added anything yet. Discover our premium salon products.
        </p>
        <Link to="/shop" className="bg-primary-900 text-white px-8 py-3 font-sans text-xs uppercase tracking-widest font-bold hover:bg-primary-800 transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20">
      <PageHeader title="Shopping Cart" subtitle="Review your items before checkout." />

      <div className="max-w-7xl mx-auto px-6 mt-12 flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="lg:w-2/3">
          <div className="border border-primary-100 bg-white">
            <div className="hidden md:grid grid-cols-12 gap-4 p-4 border-b border-primary-50">
              <div className="col-span-6 font-sans text-[10px] uppercase tracking-widest font-bold text-primary-300">Product</div>
              <div className="col-span-3 font-sans text-[10px] uppercase tracking-widest font-bold text-primary-300 text-center">Quantity</div>
              <div className="col-span-2 font-sans text-[10px] uppercase tracking-widest font-bold text-primary-300 text-right">Total</div>
              <div className="col-span-1"></div>
            </div>

            {cartItems.map(item => (
              <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 p-4 border-b border-primary-50 last:border-0 items-center">
                <div className="col-span-1 md:col-span-6 flex items-center gap-4">
                  <div className="w-20 h-20 bg-primary-50 flex-shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h3 className="font-sans text-sm font-bold text-primary-900 line-clamp-1">{item.name}</h3>
                    <p className="font-sans text-xs text-primary-400 mt-1">₹{item.price.toLocaleString('en-IN')}</p>
                  </div>
                </div>

                <div className="col-span-1 md:col-span-3 flex items-center justify-start md:justify-center">
                  <div className="flex items-center border border-primary-100">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="p-2 text-primary-400 hover:text-primary-900 hover:bg-primary-50 transition-colors">
                      <Minus size={14} />
                    </button>
                    <span className="font-sans text-xs font-bold w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="p-2 text-primary-400 hover:text-primary-900 hover:bg-primary-50 transition-colors">
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="col-span-1 md:col-span-2 flex items-center justify-between md:justify-end">
                  <span className="md:hidden font-sans text-[10px] uppercase tracking-widest font-bold text-primary-300">Total:</span>
                  <span className="font-sans text-sm font-bold text-primary-900">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>

                <div className="col-span-1 flex justify-end">
                  <button onClick={() => removeFromCart(item.id)} className="p-2 text-primary-300 hover:text-red-500 hover:bg-red-50 transition-colors">
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:w-1/3">
          <div className="border border-primary-100 bg-white p-6 sticky top-24">
            <h3 className="font-display text-2xl text-primary-900 mb-6 pb-4 border-b border-primary-50">Order Summary</h3>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between font-sans text-sm text-primary-600">
                <span>Subtotal ({cartItems.length} items)</span>
                <span>₹{cartTotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between font-sans text-sm text-primary-600">
                <span>Shipping</span>
                <span>Free</span>
              </div>
            </div>

            <div className="flex justify-between items-center py-4 border-t border-primary-100 mb-8">
              <span className="font-sans text-sm uppercase tracking-widest font-bold text-primary-900">Total</span>
              <span className="font-display text-3xl text-primary-900">₹{cartTotal.toLocaleString('en-IN')}</span>
            </div>

            <button
              onClick={handleCheckoutClick}
              disabled={isProcessing}
              className="w-full bg-primary-900 text-white py-4 font-sans text-xs uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:bg-primary-800 transition-colors disabled:opacity-60"
            >
              {isProcessing ? (
                <><span className="inline-block w-3 h-3 border border-white border-t-transparent rounded-full animate-spin" /> Processing...</>
              ) : (
                <>Proceed to Checkout <ArrowRight size={14} /></>
              )}
            </button>
          </div>
        </div>
      </div>

      <CheckoutAuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={(user) => {
          setIsAuthModalOpen(false);
          processOrder(user);
        }}
      />
    </div>
  );
}
