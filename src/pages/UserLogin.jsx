import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import PageHeader from '../components/PageHeader';

function getFirebaseErrorMessage(err) {
  const code = err?.code || '';
  if (code === 'auth/user-not-found') return 'No account found with this email. Please register.';
  if (code === 'auth/wrong-password') return 'Incorrect password. Please try again.';
  if (code === 'auth/invalid-credential') return 'Invalid email or password. Please check and try again.';
  if (code === 'auth/invalid-email') return 'Please enter a valid email address.';
  if (code === 'auth/too-many-requests') return 'Too many failed attempts. Please try again later.';
  if (code === 'auth/network-request-failed') return 'Network error. Please check your internet connection.';
  return err?.message || 'Login failed. Please try again.';
}

export default function UserLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect') || '/profile';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      toast.success('Logged in successfully!');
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
      <PageHeader title="Welcome Back" subtitle="Log in to view your orders and profile." />
      
      <div className="max-w-md mx-auto px-6 mt-12 w-full">
        <form onSubmit={handleSubmit} className="border border-primary-100 p-8 bg-white shadow-xl">
          {error && (
            <div className="mb-6 bg-red-50 border border-red-100 text-red-600 font-sans text-xs p-3 rounded">
              {error}
            </div>
          )}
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
            <label className="block font-sans text-[10px] uppercase tracking-widest text-primary-400 font-bold mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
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
                Signing In...
              </>
            ) : 'Sign In'}
          </button>
          
          <div className="mt-6 text-center">
            <p className="font-sans text-xs text-primary-400">
              Don't have an account?{' '}
              <Link to={`/register?redirect=${redirect}`} className="text-primary-900 font-bold hover:underline">
                Register here
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
