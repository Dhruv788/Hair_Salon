import { useState } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';

export default function CheckoutAuthModal({ isOpen, onClose, onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { login, register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let user;
      if (isLogin) {
        user = await login(email, password);
        toast.success('Logged in successfully');
      } else {
        user = await register(email, password, name);
        toast.success('Account created successfully');
      }
      onAuthSuccess(user); // Pass fresh user to parent
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      
      <div 
        className="relative bg-white border border-primary-100 max-w-sm w-full p-8 z-10 animate-fade-up shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-primary-300 hover:text-primary-900 transition-colors">
          <X size={20} />
        </button>

        <h2 className="font-display text-2xl text-primary-900 mb-2">
          {isLogin ? 'Sign In to Checkout' : 'Create an Account'}
        </h2>
        <p className="font-sans text-xs text-primary-400 mb-6">
          {isLogin ? 'Please log in to complete your purchase.' : 'Join us to track and manage your orders.'}
        </p>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="mb-4">
              <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Full Name</label>
              <input 
                type="text" 
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-primary-50 border border-primary-100 py-2.5 px-3 font-sans text-sm focus:outline-none focus:border-primary-900 transition-colors"
                required={!isLogin} 
              />
            </div>
          )}
          <div className="mb-4">
            <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-primary-50 border border-primary-100 py-2.5 px-3 font-sans text-sm focus:outline-none focus:border-primary-900 transition-colors"
              required 
            />
          </div>
          <div className="mb-6">
            <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-primary-50 border border-primary-100 py-2.5 px-3 font-sans text-sm focus:outline-none focus:border-primary-900 transition-colors"
              required 
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-primary-900 text-white py-3 font-sans text-[10px] uppercase tracking-widest font-bold hover:bg-primary-800 transition-colors disabled:opacity-50 mb-4"
          >
            {loading ? 'Processing...' : (isLogin ? 'Sign In & Continue' : 'Register & Continue')}
          </button>
        </form>

        <button 
          onClick={() => setIsLogin(!isLogin)}
          className="w-full text-center font-sans text-xs text-primary-400 hover:text-primary-900 transition-colors"
        >
          {isLogin ? "Don't have an account? Register" : "Already have an account? Log in"}
        </button>
      </div>
    </div>
  );
}
