import React, { useState, useEffect } from 'react';
import { Zap, Clock } from 'lucide-react';
import ProductCard from '../common/ProductCard';

export default function FlashSale({ products }) {
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 24, seconds: 12 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!products || products.length === 0) return null;

  return (
    <section className="bg-gradient-to-r from-orange-500 to-amber-600 rounded-2xl p-6 text-white mb-12 shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Zap size={28} className="fill-yellow-300 text-yellow-300 animate-bounce" />
          <div>
            <h2 className="text-2xl font-black tracking-wide uppercase">Flash Sale</h2>
            <p className="text-xs text-orange-100">Top tech & lifestyle at rock-bottom prices</p>
          </div>
        </div>

        {/* Countdown Timer Display */}
        <div className="flex items-center gap-2 bg-black/20 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold">
          <Clock size={16} /> Ends In:
          <span className="bg-white text-slate-900 px-2 py-1 rounded">{String(timeLeft.hours).padStart(2, '0')}h</span> :
          <span className="bg-white text-slate-900 px-2 py-1 rounded">{String(timeLeft.minutes).padStart(2, '0')}m</span> :
          <span className="bg-white text-slate-900 px-2 py-1 rounded">{String(timeLeft.seconds).padStart(2, '0')}s</span>
        </div>
      </div>

      {/* Grid of Flash Sale Items */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}