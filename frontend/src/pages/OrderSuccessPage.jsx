import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, Package, ArrowRight } from 'lucide-react';

export default function OrderSuccessPage() {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const trackingId = searchParams.get('trackingId');

  return (
    <div className="max-w-lg mx-auto my-12 bg-white dark:bg-brand-darkSurface border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center shadow-xl">
      <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
        <CheckCircle size={48} />
      </div>

      <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">Order Confirmed!</h1>
      <p className="text-xs text-slate-500 mb-6">
        Thank you for your purchase. We've received your order and are preparing it for shipment.
      </p>

      <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-xl text-xs space-y-2 mb-8 text-left border border-slate-100 dark:border-slate-800">
        <div className="flex justify-between">
          <span className="text-slate-400">Order ID:</span>
          <span className="font-bold text-slate-800 dark:text-slate-200">#{orderId}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Tracking Code:</span>
          <span className="font-bold text-brand-blue">{trackingId}</span>
        </div>
      </div>

      <div className="flex gap-4">
        <Link
          to="/dashboard?tab=orders"
          className="flex-1 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold py-3 rounded-xl hover:bg-slate-200 transition"
        >
          View My Orders
        </Link>
        <Link
          to="/products"
          className="flex-1 bg-brand-orange text-white text-xs font-bold py-3 rounded-xl hover:bg-brand-orangeHover transition"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}