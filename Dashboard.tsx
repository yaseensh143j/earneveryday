import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { Loader2, Package, Clock, CheckCircle, XCircle, Users, AlertTriangle, Copy } from 'lucide-react';

interface Order {
  id: number;
  package_name: string;
  amount: number;
  status: 'pending' | 'paid' | 'rejected';
  created_at: string;
  transaction_id: string;
}

interface ReferralStats {
  total: number;
  active: number;
}

export default function Dashboard() {
  const { user } = useAuth();
  const { theme } = useTheme();
  const [orders, setOrders] = useState<Order[]>([]);
  const [referralStats, setReferralStats] = useState<ReferralStats>({ total: 0, active: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('/api/orders/my').then(res => res.json()),
      fetch('/api/referrals/stats').then(res => res.json())
    ])
    .then(([ordersData, statsData]) => {
      setOrders(ordersData);
      setReferralStats(statsData);
    })
    .finally(() => setLoading(false));
  }, []);

  const copyReferralLink = () => {
    // Assuming the app is hosted at the current origin
    const link = `${window.location.origin}/signup?ref=${user?.referral_code}`;
    navigator.clipboard.writeText(link);
    alert('Referral link copied!');
  };

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center transition-colors duration-300 ${theme === 'dark' ? 'bg-black text-white' : 'bg-white text-black'}`}>
        <Loader2 className="w-10 h-10 animate-spin text-indigo-500" />
      </div>
    );
  }

  const hasPaidOrder = orders.some(o => o.status === 'paid');
  const needsMoreReferrals = referralStats.active < 10;

  return (
    <div className={`min-h-screen pt-24 pb-12 px-4 transition-colors duration-300 ${theme === 'dark' ? 'bg-black text-white' : 'bg-gray-50 text-gray-900'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.username}</h1>
          <p className={theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}>Manage your earning packages and payments here.</p>
        </div>

        {/* Earning Warning */}
        {hasPaidOrder && needsMoreReferrals && (
          <div className="bg-red-500/10 border border-red-500/50 rounded-2xl p-6 mb-8 flex items-start">
            <AlertTriangle className="w-6 h-6 text-red-500 mr-4 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-red-400 mb-2">Earnings Paused</h3>
              <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>
                To start earning, you must invite at least 10 friends who also purchase a package.
                <br />
                <span className={`font-bold mt-2 block ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                  Progress: {referralStats.active} / 10 Active Referrals
                </span>
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Stats / Active Courses */}
          <div className="lg:col-span-2 space-y-8">
            
            {hasPaidOrder && (
              <div className={`border rounded-2xl p-6 transition-colors duration-300 ${theme === 'dark' ? 'bg-gradient-to-r from-indigo-900/20 to-purple-900/20 border-indigo-500/30' : 'bg-white border-indigo-200 shadow-sm'}`}>
                <h2 className="text-xl font-bold mb-4 flex items-center">
                  <Users className="w-5 h-5 mr-2 text-indigo-400" />
                  Invite & Earn
                </h2>
                <p className={`mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  Share your referral link to unlock earnings. You need 10 active referrals.
                </p>
                
                <div className={`flex items-center rounded-xl p-4 border mb-4 ${theme === 'dark' ? 'bg-black/50 border-white/10' : 'bg-gray-50 border-black/5'}`}>
                  <code className="flex-grow text-indigo-600 dark:text-indigo-300 truncate mr-4">
                    {user?.referral_code}
                  </code>
                  <button onClick={() => {
                     navigator.clipboard.writeText(user?.referral_code || '');
                     alert('Code copied!');
                  }} className={`${theme === 'dark' ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-black'}`}>
                    <Copy className="w-5 h-5" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className={`rounded-xl p-4 text-center ${theme === 'dark' ? 'bg-black/30' : 'bg-gray-100'}`}>
                    <div className={`text-2xl font-bold ${theme === 'dark' ? 'text-white' : 'text-black'}`}>{referralStats.total}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Total Invites</div>
                  </div>
                  <div className={`rounded-xl p-4 text-center ${theme === 'dark' ? 'bg-black/30' : 'bg-gray-100'}`}>
                    <div className="text-2xl font-bold text-green-500">{referralStats.active}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">Active (Paid)</div>
                  </div>
                </div>
              </div>
            )}

            <div className={`border rounded-2xl p-6 transition-colors duration-300 ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/10 shadow-sm'}`}>
              <h2 className="text-xl font-bold mb-6 flex items-center">
                <Package className="w-5 h-5 mr-2 text-indigo-500" />
                My Packages
              </h2>
              
              {orders.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  You haven't purchased any packages yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map(order => (
                    <div key={order.id} className={`rounded-xl p-4 flex items-center justify-between border ${theme === 'dark' ? 'bg-black/30 border-white/5' : 'bg-gray-50 border-black/5'}`}>
                      <div>
                        <h3 className="font-bold text-lg">{order.package_name}</h3>
                        <p className="text-sm text-gray-400">Purchased on {new Date(order.created_at).toLocaleDateString()}</p>
                      </div>
                      <div className="flex items-center">
                        <StatusBadge status={order.status} />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Sidebar / Profile */}
          <div className="space-y-8">
            <div className={`border rounded-2xl p-6 transition-colors duration-300 ${theme === 'dark' ? 'bg-white/5 border-white/10' : 'bg-white border-black/10 shadow-sm'}`}>
              <h2 className="text-xl font-bold mb-4">Profile Info</h2>
              <div className={`space-y-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                <p><span className="text-gray-500">Username:</span> {user?.username}</p>
                <p><span className="text-gray-500">Email:</span> {user?.email}</p>
                <p><span className="text-gray-500">Role:</span> <span className="capitalize">{user?.role}</span></p>
                <p><span className="text-gray-500">Member Since:</span> {new Date().getFullYear()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === 'paid') {
    return <span className="flex items-center text-green-400 bg-green-400/10 px-3 py-1 rounded-full text-xs font-bold"><CheckCircle className="w-3 h-3 mr-1" /> Active</span>;
  }
  if (status === 'pending') {
    return <span className="flex items-center text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full text-xs font-bold"><Clock className="w-3 h-3 mr-1" /> Pending</span>;
  }
  return <span className="flex items-center text-red-400 bg-red-400/10 px-3 py-1 rounded-full text-xs font-bold"><XCircle className="w-3 h-3 mr-1" /> Rejected</span>;
}
