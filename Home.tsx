import ThreeHero from '../components/ThreeHero';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Zap, Globe } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Home() {
  const { user } = useAuth();
  const { theme } = useTheme();

  return (
    <div className={`relative min-h-screen overflow-hidden transition-colors duration-300 ${theme === 'rgb' ? 'rgb' : theme === 'dark' ? 'bg-black text-white' : 'bg-white text-gray-900'}`}>
      <ThreeHero />
      
      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={`text-5xl md:text-7xl font-extrabold tracking-tight mb-6 ${theme === 'rgb' ? 'rgb-text' : 'bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400'}`}
        >
          The Future of Earning is Here
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={`text-xl md:text-2xl mb-10 max-w-2xl ${theme === 'rgb' ? 'rgb-text' : theme === 'dark' ? 'text-gray-300' : 'text-gray-600'}`}
        >
          Join the world's first 3D-animated earning platform. Experience a new way to grow your wealth with crypto.
        </motion.p>
        
        {!user && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/login" className={`px-8 py-4 ${theme === 'rgb' ? 'rgb-border' : 'bg-indigo-600 hover:bg-indigo-700'} rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center text-white`}>
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Link>
          </motion.div>
        )}
      </div>

      {/* Features Section */}
      <div className={`relative z-10 py-24 backdrop-blur-lg transition-colors duration-300 ${theme === 'rgb' ? 'bg-black/80' : theme === 'dark' ? 'bg-black/80' : 'bg-white/80'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${theme === 'rgb' ? 'rgb-text' : ''}`}>Why Choose Us?</h2>
            <p className={theme === 'rgb' ? 'rgb-text opacity-70' : theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Experience the next generation of online earning.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Globe className={`w-10 h-10 ${theme === 'rgb' ? 'rgb-text' : 'text-indigo-500'}`} />}
              title="Global Access"
              description="Earn from anywhere in the world with our decentralized platform."
              theme={theme}
            />
            <FeatureCard 
              icon={<Shield className={`w-10 h-10 ${theme === 'rgb' ? 'rgb-text' : 'text-purple-500'}`} />}
              title="Secure Payments"
              description="Withdraw securely with crypto. We support USDT and BNB on Binance Smart Chain."
              theme={theme}
            />
            <FeatureCard 
              icon={<Zap className={`w-10 h-10 ${theme === 'rgb' ? 'rgb-text' : 'text-pink-500'}`} />}
              title="Fast Growth"
              description="Interactive 3D modules designed to accelerate your earning potential."
              theme={theme}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({ icon, title, description, theme }: { icon: React.ReactNode, title: string, description: string, theme: string }) {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={`p-8 rounded-2xl border transition-all duration-300 ${theme === 'rgb' ? 'card-rgb' : theme === 'dark' ? 'bg-white/5 border-white/10 hover:border-indigo-500/50' : 'bg-white border-black/10 shadow-lg hover:border-indigo-500/50'}`}
    >
      <div className={`mb-4 p-3 rounded-xl inline-block ${theme === 'rgb' ? 'bg-white/5' : theme === 'dark' ? 'bg-white/5' : 'bg-black/5'}`}>{icon}</div>
      <h3 className={`text-xl font-bold mb-2 ${theme === 'rgb' ? 'rgb-text' : ''}`}>{title}</h3>
      <p className={theme === 'rgb' ? 'rgb-text opacity-70' : theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>{description}</p>
    </motion.div>
  );
}
