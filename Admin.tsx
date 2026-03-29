import { useEffect, useState } from 'react';
import { Loader2, Check, X } from 'lucide-react';

interface Order {
  id: number;
  email: string;
  package_name: string;
  amount: number;
  status: 'pending' | 'paid' | 'rejected';
  created_at: string;
  transaction_id: string;
}

export default function Admin() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    fetch('/api/admin/orders')
      .then(res => res.json())
      .then(data => setOrders(data))
      .finally(() => setLoading(false));
  };

  const handleApprove = async (id: number) => {
    await fetch(`/api/admin/orders/${id}/approve`, { method: 'POST' });
    fetchOrders();
  };

  if (loading) return <div className="min-h-screen bg-black flex items-center justify-center text-white"><Loader2 className="animate-spin" /></div>;

  return (
    <div className="min-h-screen bg-black text-white pt-24 pb-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
        
        <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-gray-400">
                <tr>
                  <th className="p-4">User</th>
                  <th className="p-4">Package</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Tx Hash</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4">{order.email}</td>
                    <td className="p-4">{order.package_name}</td>
                    <td className="p-4">${order.amount}</td>
                    <td className="p-4 font-mono text-xs text-gray-400 truncate max-w-[150px]" title={order.transaction_id}>{order.transaction_id}</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        order.status === 'paid' ? 'bg-green-500/20 text-green-400' : 
                        order.status === 'pending' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                      }`}>
                        {order.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-gray-400">{new Date(order.created_at).toLocaleDateString()}</td>
                    <td className="p-4">
                      {order.status === 'pending' && (
                        <div className="flex space-x-2">
                          <button onClick={() => handleApprove(order.id)} className="p-2 bg-green-600 hover:bg-green-700 rounded-lg text-white" title="Approve">
                            <Check className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
