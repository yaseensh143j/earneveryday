import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wallet, ArrowRight, History, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface Withdrawal {
  id: number;
  amount: number;
  wallet_address: string;
  network: string;
  status: string;
  created_at: string;
}

export default function Withdraw() {
  const { user } = useAuth();
  const [amount, setAmount] = useState('');
  const [walletAddress, setWalletAddress] = useState('');
  const [network, setNetwork] = useState('USDT (BEP20)');
  const [withdrawals, setWithdrawals] = useState<Withdrawal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchWithdrawals();
  }, []);

  const fetchWithdrawals = async () => {
    try {
      const res = await fetch('/api/withdrawals/my');
      if (res.ok) {
        const data = await res.json();
        setWithdrawals(data);
      }
    } catch (err) {
      console.error('Failed to fetch withdrawals');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const res = await fetch('/api/withdrawals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: Number(amount), walletAddress, network }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setSuccess('Withdrawal request submitted successfully!');
      setAmount('');
      setWalletAddress('');
      fetchWithdrawals();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-emerald-600">
            Withdraw Funds
          </h1>
          <p className="text-gray-400">Securely withdraw your earnings to your crypto wallet.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Withdrawal Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl"
          >
            <div className="flex items-center mb-6">
              <Wallet className="w-6 h-6 text-green-500 mr-3" />
              <h2 className="text-xl font-bold text-white">Request Withdrawal</h2>
            </div>

            {error && (
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-3 rounded-lg mb-4 text-sm flex items-center">
                <AlertCircle className="w-4 h-4 mr-2" />
                {error}
              </div>
            )}

            {success && (
              <div className="bg-green-500/20 border border-green-500/50 text-green-200 p-3 rounded-lg mb-4 text-sm flex items-center">
                <CheckCircle className="w-4 h-4 mr-2" />
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Amount (USD)</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
                  placeholder="0.00"
                  min="10"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Network</label>
                <select
                  value={network}
                  onChange={(e) => setNetwork(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
                >
                  <option value="USDT (BEP20)">USDT (BEP20)</option>
                  <option value="USDT (TRC20)">USDT (TRC20)</option>
                  <option value="BNB (BSC)">BNB (BSC)</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">Wallet Address</label>
                <input
                  type="text"
                  value={walletAddress}
                  onChange={(e) => setWalletAddress(e.target.value)}
                  className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
                  placeholder="0x..."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-colors mt-4 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? 'Processing...' : (
                  <>
                    Withdraw Now <ArrowRight className="ml-2 w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Withdrawal History */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-2xl"
          >
            <div className="flex items-center mb-6">
              <History className="w-6 h-6 text-indigo-500 mr-3" />
              <h2 className="text-xl font-bold text-white">Recent Withdrawals</h2>
            </div>

            <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {withdrawals.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No withdrawal history found.</p>
              ) : (
                withdrawals.map((withdrawal) => (
                  <div key={withdrawal.id} className="bg-black/30 p-4 rounded-xl border border-white/5">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-white">${withdrawal.amount.toFixed(2)}</p>
                        <p className="text-xs text-gray-400">{withdrawal.network}</p>
                      </div>
                      <StatusBadge status={withdrawal.status} />
                    </div>
                    <div className="text-xs text-gray-500 break-all font-mono bg-black/50 p-2 rounded mt-2">
                      {withdrawal.wallet_address}
                    </div>
                    <p className="text-xs text-gray-600 mt-2 text-right">
                      {new Date(withdrawal.created_at).toLocaleDateString()}
                    </p>
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles = {
    pending: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/50',
    approved: 'bg-green-500/20 text-green-300 border-green-500/50',
    rejected: 'bg-red-500/20 text-red-300 border-red-500/50',
  };

  const icons = {
    pending: <Clock className="w-3 h-3 mr-1" />,
    approved: <CheckCircle className="w-3 h-3 mr-1" />,
    rejected: <AlertCircle className="w-3 h-3 mr-1" />,
  };

  const key = status.toLowerCase() as keyof typeof styles;

  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium border flex items-center ${styles[key] || styles.pending}`}>
      {icons[key]}
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
