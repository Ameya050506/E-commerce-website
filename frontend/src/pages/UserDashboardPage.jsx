import React, { useState, useEffect, useContext } from 'react';
import { Package, User, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { formatCurrency } from '../utils/formatCurrency';
import axiosClient from '../api/axiosClient';

export default function UserDashboardPage() {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosClient.get('/orders')
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      {/* Profile Card Header */}
      <div className="bg-white dark:bg-brand-darkSurface border border-slate-200 dark:border-slate-800 rounded-2xl p-6 flex items-center gap-4 shadow-sm">
        <img src={user?.avatar} alt={user?.name} className="w-16 h-16 rounded-full border-2 border-brand-orange object-cover" />
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">{user?.name}</h1>
          <p className="text-xs text-slate-400">{user?.email} • {user?.phone || '+91 9876543210'}</p>
        </div>
      </div>

      {/* Orders Section */}
      <div className="bg-white dark:bg-brand-darkSurface border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
        <h2 className="text-base font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
          <Package size={20} className="text-brand-orange" /> My Orders ({orders.length})
        </h2>

        {loading ? (
          <p className="text-xs text-slate-400 py-6 text-center">Loading orders history...</p>
        ) : orders.length === 0 ? (
          <p className="text-xs text-slate-400 py-6 text-center">You haven't placed any orders yet.</p>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div key={order.id} className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden text-xs">
                {/* Order Header */}
                <div className="bg-slate-50 dark:bg-slate-900 p-4 border-b border-slate-200 dark:border-slate-800 flex flex-wrap justify-between items-center gap-2">
                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-slate-400">Order ID:</span>{' '}
                      <strong className="text-slate-800 dark:text-slate-200">#{order.id}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">Tracking:</span>{' '}
                      <strong className="text-brand-blue">{order.tracking_id}</strong>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase flex items-center gap-1">
                      <CheckCircle size={12} /> {order.order_status || 'Processing'}
                    </span>
                    <span className="font-extrabold text-sm text-brand-orange">{formatCurrency(order.total_amount)}</span>
                  </div>
                </div>

                {/* Order Items with Product Thumbnails */}
                <div className="p-4 space-y-3">
                  {order.items?.map((item) => {
                    const imageUrl = item.product_image || 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300';
                    return (
                      <div key={item.id} className="flex items-center gap-4 border-b border-slate-100 dark:border-slate-800/60 pb-3 last:border-none last:pb-0">
                        <img
                          src={imageUrl}
                          alt={item.product_name}
                          className="w-14 h-14 object-contain rounded-lg bg-slate-50 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800 flex-shrink-0"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-slate-800 dark:text-slate-100 text-xs line-clamp-1">
                            {item.product_name}
                          </h4>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Qty: <strong className="text-slate-700 dark:text-slate-300">{item.quantity}</strong>
                          </p>
                        </div>
                        <div className="font-bold text-slate-900 dark:text-white text-xs">
                          {formatCurrency(item.price * item.quantity)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}