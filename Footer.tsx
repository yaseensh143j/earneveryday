import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { theme } = useTheme();
  return (
    <footer className={`border-t transition-colors duration-300 ${theme === 'dark' ? 'bg-black border-white/10 py-12' : 'bg-white border-black/10 py-12'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent mb-4 block">
              EARN EVERYDAY
            </Link>
            <p className={`max-w-xs mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
              The world's first 3D-animated earning platform with seamless crypto payments.
            </p>
            <div className="flex space-x-4">
              <a href="#" className={`transition-colors ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`}><Twitter className="w-5 h-5" /></a>
              <a href="#" className={`transition-colors ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`}><Github className="w-5 h-5" /></a>
              <a href="#" className={`transition-colors ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`}><Linkedin className="w-5 h-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className={`font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Platform</h3>
            <ul className="space-y-2">
              <li><Link to="/packages" className={`transition-colors ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`}>Packages</Link></li>
              <li><Link to="/login" className={`transition-colors ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`}>Login</Link></li>
              <li><Link to="/signup" className={`transition-colors ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`}>Signup</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className={`font-bold mb-4 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Legal</h3>
            <ul className="space-y-2">
              <li><Link to="/about" className={`transition-colors ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`}>About Us</Link></li>
              <li><Link to="/terms" className={`transition-colors ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`}>Terms & Conditions</Link></li>
              <li><Link to="/privacy" className={`transition-colors ${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`}>Privacy Policy</Link></li>
            </ul>
          </div>
        </div>
        
        <div className={`mt-12 pt-8 border-t text-center text-sm ${theme === 'dark' ? 'border-white/10 text-gray-500' : 'border-black/10 text-gray-400'}`}>
          &copy; {new Date().getFullYear()} EARN EVERYDAY. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
