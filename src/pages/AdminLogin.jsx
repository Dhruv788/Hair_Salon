import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Scissors, Eye, EyeOff, AlertCircle } from 'lucide-react';
import logo from '../assets/logo.png';

export default function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    setError('');
    try {
      await login(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      console.error(err);
      setError(err.message || 'Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      {/* Decorative */}
      <div className="absolute top-20 left-20 w-48 h-48 border border-primary-100 rounded-full" />
      <div className="absolute bottom-20 right-20 w-72 h-72 border border-primary-100 rounded-full" />

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <img 
              src={logo} 
              alt="Eminence Logo" 
              className="h-10 w-auto"
            />
          </Link>
          <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-primary-400 font-bold">Admin Portal</p>
        </div>

        <div className="bg-white border border-primary-100 p-8 shadow-xl shadow-primary-900/5">
          <h1 className="font-display text-2xl text-primary-900 mb-1">Welcome Back</h1>
          <p className="font-sans text-sm text-primary-400 mb-8">Sign in to access the admin dashboard</p>

          {/* Demo hint */}
          <div className="bg-primary-50 border border-primary-100 p-3 mb-6 rounded-sm">
            <p className="font-sans text-xs text-primary-600">
              <span className="font-bold text-primary-900 uppercase tracking-widest text-[10px]">Demo credentials:</span><br />
              Admin: admin@eminence.com / admin123<br />
              Super Admin: super@eminence.com / super123
            </p>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-100 text-red-600 p-3 mb-5 font-sans text-sm flex items-center gap-2">
              <AlertCircle size={14} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-sans text-[10px] tracking-[0.2em] uppercase text-primary-400 mb-2 font-bold">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@eminence.com"
                className="w-full bg-primary-50 border border-primary-100 text-primary-900 px-4 py-3 font-sans text-sm focus:outline-none focus:border-primary-900 transition-colors duration-300 placeholder-primary-300"
              />
            </div>

            <div>
              <label className="block font-sans text-[10px] tracking-[0.2em] uppercase text-primary-400 mb-2 font-bold">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-primary-50 border border-primary-100 text-primary-900 px-4 py-3 pr-11 font-sans text-sm focus:outline-none focus:border-primary-900 transition-colors duration-300 placeholder-primary-300"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-primary-300 hover:text-primary-900 transition-colors"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-900 text-white py-3.5 font-sans font-bold tracking-widest text-[10px] uppercase hover:bg-primary-800 transition-colors duration-300 disabled:opacity-60 flex items-center justify-center gap-2 mt-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing In...
                </>
              ) : 'Sign In'}
            </button>
          </form>
        </div>

        <p className="text-center font-sans text-[10px] text-primary-200 mt-6 uppercase tracking-widest">
          © {new Date().getFullYear()} Eminence Hair Salon & Academy
        </p>
      </div>
    </div>
  );
}
