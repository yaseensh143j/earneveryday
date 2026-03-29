import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export default function Signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    
    try {
      // Submit to Netlify
      const encode = (data: any) => {
        return Object.keys(data)
          .map(key => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]))
          .join("&");
      };

      await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encode({ "form-name": "signup", username, email, password }),
      });

      // Also try to hit the backend API if it exists
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, email, password, referralCode }),
        });
        
        const data = await res.json();
        if (res.ok) {
          login(data.user);
          navigate('/packages');
          return;
        }
      } catch (apiErr) {
        console.warn('API signup failed, but Netlify form submitted:', apiErr);
      }
      
      // If we reach here, we just navigate or show success
      setError('Signup submitted successfully! Please login.');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center px-4 relative overflow-hidden perspective-1000 transition-colors duration-300 ${theme === 'dark' ? 'bg-black' : 'bg-gray-50'}`}>
      <motion.div 
        initial={{ opacity: 0, rotateX: 20, y: -50 }}
        animate={{ opacity: 1, rotateX: 0, y: 0 }}
        transition={{ 
          type: "spring",
          stiffness: 100,
          damping: 20,
          duration: 0.8 
        }}
        className={`backdrop-blur-2xl border p-8 rounded-3xl w-full max-w-md relative z-10 transition-all duration-300 ${theme === 'dark' ? 'bg-white/5 border-white/10 shadow-[0_0_50px_-12px_rgba(236,72,153,0.3)]' : 'bg-white border-black/10 shadow-xl'}`}
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div className={`absolute inset-0 bg-gradient-to-br rounded-3xl pointer-events-none ${theme === 'dark' ? 'from-pink-500/10 to-purple-500/10' : 'from-pink-500/5 to-purple-500/5'}`} />
        
        <div className="relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-3xl font-bold mb-2 text-center bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-purple-400"
          >
            Create Account
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={`text-center mb-8 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}
          >
            Join the future of earning today
          </motion.p>
          
          {error && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className={`${error.includes('successfully') ? 'bg-green-500/20 border-green-500/50 text-green-200' : 'bg-red-500/20 border-red-500/50 text-red-200'} p-3 rounded-xl mb-6 text-sm backdrop-blur-sm`}
            >
              {error}
            </motion.div>
          )}

          <form 
            onSubmit={handleSubmit} 
            className="space-y-4"
            name="signup"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
          >
            <input type="hidden" name="form-name" value="signup" />
            <div className="space-y-2">
              <label className={`block text-sm font-medium ml-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all ${theme === 'dark' ? 'bg-black/40 border-white/10 text-white placeholder-gray-600' : 'bg-gray-50 border-black/10 text-black placeholder-gray-400'}`}
                placeholder="username"
                required
              />
            </div>
            <div className="space-y-2">
              <label className={`block text-sm font-medium ml-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all ${theme === 'dark' ? 'bg-black/40 border-white/10 text-white placeholder-gray-600' : 'bg-gray-50 border-black/10 text-black placeholder-gray-400'}`}
                placeholder="you@example.com"
                required
              />
            </div>
            <div className="space-y-2">
              <label className={`block text-sm font-medium ml-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all ${theme === 'dark' ? 'bg-black/40 border-white/10 text-white placeholder-gray-600' : 'bg-gray-50 border-black/10 text-black placeholder-gray-400'}`}
                placeholder="••••••••"
                required
              />
            </div>
            <div className="space-y-2">
              <label className={`block text-sm font-medium ml-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all ${theme === 'dark' ? 'bg-black/40 border-white/10 text-white placeholder-gray-600' : 'bg-gray-50 border-black/10 text-black placeholder-gray-400'}`}
                placeholder="••••••••"
                required
              />
            </div>
            <div className="space-y-2">
              <label className={`block text-sm font-medium ml-1 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>Referral Code (Optional)</label>
              <input
                type="text"
                value={referralCode}
                onChange={(e) => setReferralCode(e.target.value)}
                className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all ${theme === 'dark' ? 'bg-black/40 border-white/10 text-white placeholder-gray-600' : 'bg-gray-50 border-black/10 text-black placeholder-gray-400'}`}
                placeholder="Enter referral code"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-pink-500/25 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed mt-4"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Sign Up'}
            </button>
          </form>

          <div className={`mt-8 text-center text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
            Already have an account? <Link to="/login" className="text-pink-400 hover:text-pink-300 font-medium hover:underline">Login</Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
