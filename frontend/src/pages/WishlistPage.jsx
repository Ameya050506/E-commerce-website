import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Heart } from 'lucide-react';
import ProductCard from '../components/common/ProductCard';
import { fetchWishlist } from '../redux/wishlistSlice';

export default function WishlistPage() {
  const dispatch = useDispatch();
  const { items, loading } = useSelector((state) => state.wishlist);

  useEffect(() => {
    dispatch(fetchWishlist());
  }, [dispatch]);

  if (loading) {
    return <div className="text-center py-20 text-slate-400">Loading your saved items...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="bg-white dark:bg-brand-darkSurface rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center max-w-lg mx-auto my-12">
        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500">
          <Heart size={32} />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Your Wishlist is Empty</h2>
        <p className="text-xs text-slate-500 mb-6">Explore products and save your favorites here for later.</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
        <Heart size={22} className="text-red-500 fill-red-500" /> My Saved Wishlist ({items.length})
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}