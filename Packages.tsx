import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Loader2, Package as PackageIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

interface Package {
  id: number;
  name: string;
  price: number;
  features: string[];
}

export default function Packages() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [purchasing, setPurchasing] = useState<number | null>(null);
  const navigate = useNavigate();
  const { user } = useAuth();
  const { theme } = useTheme();

  useEffect(() => {
    fetch('/api/packages')
      .then(res => res.json())
      .then(data => setPackages(data))
      .finally(() => setLoading(false));
  }, []);

  const handleBuy = (pkg: Package) => {
    if (!user) {
      navigate('/login');
      return;
    }
    navigate('/payment', { state: { package: pkg } });
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'}`}>
        <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className={`min-h-screen pt-24 pb-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden transition-colors duration-300 ${theme === 'dark' ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400"
          >
            Choose Your Earning Plan
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className={`text-lg max-w-2xl mx-auto ${theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}
          >
            Unlock your potential with our premium earning packages. High returns, secure payouts.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 perspective-1000">
          {packages.map((pkg, index) => (
            <PackageCard key={pkg.id} pkg={pkg} index={index} onPurchase={handleBuy} purchasing={purchasing} theme={theme} />
          ))}
        </div>
      </div>
    </div>
  );
}

function PackageCard({ pkg, index, onPurchase, purchasing, theme }: { pkg: Package, index: number, onPurchase: (p: Package) => void, purchasing: number | null, theme: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -10 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ 
        scale: 1.05, 
        rotateY: 5,
        boxShadow: theme === 'dark' ? "0 25px 50px -12px rgba(79, 70, 229, 0.25)" : "0 25px 50px -12px rgba(0, 0, 0, 0.1)"
      }}
      className="relative group"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-purple-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300 opacity-0 group-hover:opacity-100" />
      
      <div className={`relative h-full backdrop-blur-xl border rounded-2xl p-8 flex flex-col transition-all duration-300 ${theme === 'dark' ? 'bg-black/40 border-white/10 hover:border-indigo-500/50' : 'bg-white border-black/10 shadow-lg hover:border-indigo-500/50'}`}>
        <div className={`absolute top-0 right-0 p-4 transition-opacity ${theme === 'dark' ? 'opacity-10 group-hover:opacity-20' : 'opacity-5 group-hover:opacity-10'}`}>
          <PackageIcon className={`w-24 h-24 ${theme === 'dark' ? 'text-white' : 'text-black'}`} />
        </div>

        <h3 className={`text-2xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{pkg.name}</h3>
        <div className="flex items-baseline mb-6">
          <span className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
            ${pkg.price}
          </span>
          <span className="text-gray-400 ml-2">/ investment</span>
        </div>

        <div className={`rounded-xl p-4 mb-6 border ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-gray-50 border-black/5'}`}>
          <p className="text-sm text-gray-400 mb-1">Estimated Daily Return</p>
          <p className="text-xl font-bold text-green-500">
            {pkg.features.find(f => f.includes('Daily Earning'))?.split(': ')[1] || '$0'} <span className="text-xs text-gray-500">/ day</span>
          </p>
        </div>

        <ul className="space-y-3 mb-8 flex-grow">
          {pkg.features.map((feature, i) => (
            <li key={i} className="flex items-start">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center mt-0.5">
                <Check className="w-3 h-3 text-indigo-400" />
              </div>
              <span className={`ml-3 text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{feature}</span>
            </li>
          ))}
        </ul>

        <button
          onClick={() => onPurchase(pkg)}
          disabled={purchasing === pkg.id}
          className="w-full py-4 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold shadow-lg shadow-indigo-500/25 transform transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center group-hover:shadow-indigo-500/40"
        >
          {purchasing === pkg.id ? (
            <Loader2 className="w-5 h-5 animate-spin" />
          ) : (
            'Get Started Now'
          )}
        </button>
      </div>
    </motion.div>
  );
}
