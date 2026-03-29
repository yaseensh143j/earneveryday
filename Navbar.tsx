import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Menu, X, User, LogOut, LayoutDashboard, Sun, Moon, Zap } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getNavClasses = () => {
    if (theme === 'rgb') return 'fixed top-0 left-0 right-0 z-50 navbar-rgb backdrop-blur-md';
    if (theme === 'dark') return 'fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/50 backdrop-blur-md';
    return 'fixed top-0 left-0 right-0 z-50 border-b border-black/10 bg-white/80 backdrop-blur-md';
  };

  const getLinkClasses = (isMobile = false) => {
    const base = isMobile ? 'block px-3 py-2 rounded-md text-base font-medium' : 'px-3 py-2 rounded-md text-sm font-medium';
    if (theme === 'rgb') return `${base} rgb-text hover:opacity-80`;
    if (theme === 'dark') return `${base} text-gray-300 hover:text-white`;
    return `${base} text-gray-600 hover:text-black`;
  };

  const getThemeIcon = () => {
    if (theme === 'light') return <Sun className="w-5 h-5" />;
    if (theme === 'dark') return <Moon className="w-5 h-5" />;
    return <Zap className="w-5 h-5 rgb-text" />;
  };

  return (
    <nav className={`transition-colors duration-300 ${getNavClasses()}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <Link to="/" className={`text-2xl font-bold ${theme === 'rgb' ? 'rgb-text' : 'bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent'}`}>
              EARN EVERYDAY
            </Link>
          </div>
          <div className="hidden md:flex items-center">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/" className={getLinkClasses()}>Home</Link>
              {user ? (
                <>
                  <Link to="/packages" className={getLinkClasses()}>Packages</Link>
                  <Link to="/dashboard" className={getLinkClasses()}>Dashboard</Link>
                  <Link to="/withdraw" className={getLinkClasses()}>Withdraw</Link>
                  <button onClick={handleLogout} className={getLinkClasses()}>Logout</button>
                  <div className={`flex items-center text-sm ml-4 ${theme === 'rgb' ? 'rgb-text' : 'text-indigo-400'}`}>
                    <User className="w-4 h-4 mr-1" />
                    {user.email}
                  </div>
                </>
              ) : (
                <>
                  <Link to="/login" className={getLinkClasses()}>Login</Link>
                  <Link to="/signup" className={`${theme === 'rgb' ? 'rgb-border' : 'bg-indigo-600 hover:bg-indigo-700'} text-white px-4 py-2 rounded-md text-sm font-medium transition-colors`}>Sign Up</Link>
                </>
              )}
              
              <button
                onClick={toggleTheme}
                className={`ml-4 p-2 rounded-full transition-colors ${theme === 'rgb' ? 'bg-white/10 hover:bg-white/20' : theme === 'dark' ? 'bg-white/10 text-yellow-400 hover:bg-white/20' : 'bg-black/5 text-indigo-600 hover:bg-black/10'}`}
                aria-label="Toggle theme"
              >
                {getThemeIcon()}
              </button>
            </div>
          </div>
          <div className="-mr-2 flex items-center md:hidden">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full mr-2 transition-colors ${theme === 'rgb' ? '' : theme === 'dark' ? 'text-yellow-400' : 'text-indigo-600'}`}
            >
              {getThemeIcon()}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className={`inline-flex items-center justify-center p-2 rounded-md ${theme === 'rgb' ? 'rgb-text' : theme === 'dark' ? 'text-gray-400 hover:text-white hover:bg-gray-700' : 'text-gray-600 hover:text-black hover:bg-gray-100'} focus:outline-none`}>
              {isOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {isOpen && (
        <div className={`md:hidden backdrop-blur-xl border-b transition-colors duration-300 ${theme === 'rgb' ? 'bg-black/90 navbar-rgb' : theme === 'dark' ? 'bg-black/90 border-white/10' : 'bg-white/90 border-black/10'}`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className={getLinkClasses(true)} onClick={() => setIsOpen(false)}>Home</Link>
            {user ? (
              <>
                <Link to="/packages" className={getLinkClasses(true)} onClick={() => setIsOpen(false)}>Packages</Link>
                <Link to="/dashboard" className={getLinkClasses(true)} onClick={() => setIsOpen(false)}>Dashboard</Link>
                <Link to="/withdraw" className={getLinkClasses(true)} onClick={() => setIsOpen(false)}>Withdraw</Link>
                <button onClick={() => { handleLogout(); setIsOpen(false); }} className={getLinkClasses(true)}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className={getLinkClasses(true)} onClick={() => setIsOpen(false)}>Login</Link>
                <Link to="/signup" className={`${theme === 'rgb' ? 'rgb-text' : 'text-indigo-400'} block px-3 py-2 rounded-md text-base font-medium`} onClick={() => setIsOpen(false)}>Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
