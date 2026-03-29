import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Copy, CheckCircle, AlertCircle } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Payment() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme } = useTheme();
  const pkg = location.state?.package;
  const [transactionId, setTransactionId] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!pkg) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'}`}>
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">No package selected</h2>
          <button onClick={() => navigate('/packages')} className="text-indigo-400 hover:underline">Go back to packages</button>
        </div>
      </div>
    );
  }

  const walletAddress = "0x160b5Be360FaCD5E941AdcA157f28426c97B670A"; // User provided address

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress);
    alert('Address copied to clipboard!');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ packageId: pkg.id, transactionId }),
      });

      if (!res.ok) throw new Error('Failed to submit order');

      navigate('/dashboard');
    } catch (err) {
      setError('Failed to submit order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={`min-h-screen pt-24 pb-12 px-4 transition-colors duration-300 ${theme === 'dark' ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-2xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`border rounded-2xl p-8 transition-all duration-300 ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/10 shadow-xl'}`}
        >
          <h1 className="text-3xl font-bold mb-6 text-center">Complete Your Payment</h1>
          
          <div className={`border rounded-xl p-6 mb-8 ${theme === 'dark' ? 'bg-indigo-900/30 border-indigo-500/30' : 'bg-indigo-50 border-indigo-200'}`}>
            <div className="flex justify-between items-center mb-2">
              <span className="text-gray-400">Package:</span>
              <span className={`font-bold text-xl ${theme === 'dark' ? 'text-white' : 'text-indigo-900'}`}>{pkg.name}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Amount to Pay:</span>
              <span className="font-bold text-2xl text-green-500">${pkg.price} USDT (BEP20)</span>
            </div>
          </div>

          <div className="mb-8 text-center">
            <p className={`mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Send <strong>USDT (BNB Smart Chain / BEP20)</strong> to the address below:</p>
            <div className={`p-4 rounded-xl border flex items-center justify-between group ${theme === 'dark' ? 'bg-black/50 border-white/10' : 'bg-gray-100 border-black/10'}`}>
              <code className={`text-sm sm:text-base break-all ${theme === 'dark' ? 'text-indigo-300' : 'text-indigo-600'}`}>{walletAddress}</code>
              <button onClick={handleCopy} className={`ml-4 p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}>
                <Copy className={`w-5 h-5 ${theme === 'dark' ? 'text-gray-400 group-hover:text-white' : 'text-gray-500 group-hover:text-black'}`} />
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-700'}`}>Transaction ID (TxHash)</label>
              <input
                type="text"
                required
                value={transactionId}
                onChange={(e) => setTransactionId(e.target.value)}
                placeholder="Enter your transaction hash..."
                className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 transition-colors ${theme === 'dark' ? 'bg-black/50 border-white/10 text-white' : 'bg-white border-black/10 text-black'}`}
              />
            </div>

            {error && (
              <div className="flex items-center text-red-400 text-sm">
                <AlertCircle className="w-4 h-4 mr-2" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {submitting ? 'Verifying...' : 'I Have Made the Payment'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
