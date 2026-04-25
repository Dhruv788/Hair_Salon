import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import PageHeader from '../components/PageHeader';

function getFirebaseErrorMessage(err) {
  const code = err?.code || '';
  if (code === 'auth/email-already-in-use') return 'This email is already registered. Please log in instead.';
  if (code === 'auth/invalid-email') return 'Please enter a valid email address.';
  if (code === 'auth/weak-password') return 'Password must be at least 6 characters.';
  if (code === 'auth/network-request-failed') return 'Network error. Please check your internet connection.';
  if (code === 'auth/too-many-requests') return 'Too many attempts. Please try again later.';
  return err?.message || 'Registration failed. Please try again.';
}

export default function UserRegister() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/profile';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(email, password, name);
      toast.success('Account created successfully! Welcome!');
      navigate(redirect);
    } catch (err) {
      const msg = getFirebaseErrorMessage(err);
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-24 pb-20">
      <PageHeader title="Create Account" subtitle="Join Eminence to manage your orders." />
      
      <div className="max-w-md mx-auto px-6 mt-12 w-full">
        <form onSubmit={handleSubmit} className="border border-primary-100 p-8 bg-white shadow-xl">
          {error && (
            <div className="mb-6 bg-red-50 border border-red-100 text-red-600 font-sans text-xs p-3 rounded">
              {error}
            </div>
          )}
          <div className="mb-6">
            <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-2">Full Name</label>
            <input 
              type="text" 
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Your full name"
              className="w-full bg-primary-50 border border-primary-100 py-3 px-4 font-sans text-sm focus:outline-none focus:border-primary-900 transition-colors"
              required 
            />
          </div>
          <div className="mb-6">
            <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-2">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="w-full bg-primary-50 border border-primary-100 py-3 px-4 font-sans text-sm focus:outline-none focus:border-primary-900 transition-colors"
              required 
            />
          </div>
          <div className="mb-8">
            <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-2">
              Password <span className="normal-case font-normal text-primary-300">(min 6 characters)</span>
            </label>
            <input 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              minLength={6}
              placeholder="••••••••"
              className="w-full bg-primary-50 border border-primary-100 py-3 px-4 font-sans text-sm focus:outline-none focus:border-primary-900 transition-colors"
              required 
            />
          </div>
          
          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-primary-900 text-white py-3.5 font-sans text-[10px] uppercase tracking-widest font-bold hover:bg-primary-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="inline-block w-3 h-3 border border-white border-t-transparent rounded-full animate-spin"></span>
                Creating Account...
              </>
            ) : 'Create Account'}
          </button>
          
          <div className="mt-6 text-center">
            <p className="font-sans text-xs text-primary-400">
              Already have an account?{' '}
              <Link to={`/login?redirect=${redirect}`} className="text-primary-900 font-bold hover:underline">
                Log in here
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
