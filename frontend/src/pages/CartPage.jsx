import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { fetchCart, updateQuantityServer, removeFromCartServer } from '../redux/cartSlice';
import { formatCurrency } from '../utils/formatCurrency';

export default function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, loading } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);

  const subtotal = items.reduce((sum, item) => sum + parseFloat(item.price) * item.quantity, 0);
  const tax = subtotal * 0.18; // 18% GST
  const shipping = subtotal > 999 || subtotal === 0 ? 0 : 99;
  const grandTotal = subtotal + tax + shipping;

  if (loading) {
    return <div className="text-center py-20 text-slate-400">Loading your shopping cart...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="bg-white dark:bg-brand-darkSurface rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center max-w-lg mx-auto my-12">
        <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
          <ShoppingBag size={32} />
        </div>
        <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Your Shopping Cart is Empty</h2>
        <p className="text-xs text-slate-500 mb-6">Looks like you haven't added anything to your cart yet.</p>
        <Link
          to="/products"
          className="bg-brand-blue hover:bg-blue-800 text-white font-bold text-xs px-6 py-3 rounded-xl transition inline-block"
        >
          Explore Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Cart Items List */}
      <div className="lg:col-span-2 space-y-4">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
          Shopping Cart ({items.length} {items.length === 1 ? 'Item' : 'Items'})
        </h1>

        {items.map((item) => {
          const images = typeof item.images === 'string' ? JSON.parse(item.images) : item.images;
          return (
            <div
              key={item.cart_id}
              className="bg-white dark:bg-brand-darkSurface border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex gap-4 items-center"
            >
              <img
                src={images[0]}
                alt={item.name}
                className="w-20 h-20 object-contain rounded-lg bg-slate-50 dark:bg-slate-900 p-2"
              />

              <div className="flex-1">
                <Link to={`/products/${item.product_id}`} className="font-semibold text-slate-800 dark:text-slate-100 text-sm hover:text-brand-orange transition line-clamp-1">
                  {item.name}
                </Link>
                <div className="text-xs font-bold text-slate-900 dark:text-white mt-1">
                  {formatCurrency(item.price)}
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mt-3">
                  <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded-lg overflow-hidden">
                    <button
                      onClick={() => dispatch(updateQuantityServer({ cartId: item.cart_id, quantity: item.quantity - 1 }))}
                      className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="px-3 text-xs font-bold text-slate-800 dark:text-slate-200">{item.quantity}</span>
                    <button
                      onClick={() => dispatch(updateQuantityServer({ cartId: item.cart_id, quantity: item.quantity + 1 }))}
                      className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    onClick={() => dispatch(removeFromCartServer(item.cart_id))}
                    className="text-red-500 hover:text-red-700 text-xs flex items-center gap-1 font-medium"
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>

              <div className="text-right font-bold text-sm text-slate-900 dark:text-white">
                {formatCurrency(item.price * item.quantity)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Order Summary Sidebar */}
      <div className="lg:col-span-1">
        <div className="bg-white dark:bg-brand-darkSurface border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-4">
          <h2 className="font-bold text-slate-900 dark:text-white text-base border-b border-slate-200 dark:border-slate-800 pb-3">
            Order Summary
          </h2>

          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900 dark:text-white">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Estimated GST (18%)</span>
              <span className="font-semibold text-slate-900 dark:text-white">{formatCurrency(tax)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping Charge</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                {shipping === 0 ? <span className="text-green-600 font-bold uppercase">FREE</span> : formatCurrency(shipping)}
              </span>
            </div>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-3 flex justify-between items-baseline">
            <span className="font-bold text-slate-900 dark:text-white text-sm">Grand Total</span>
            <span className="font-extrabold text-brand-orange text-xl">{formatCurrency(grandTotal)}</span>
          </div>

          <button
            onClick={() => navigate('/checkout')}
            className="w-full bg-brand-orange hover:bg-brand-orangeHover text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-lg text-xs uppercase tracking-wider"
          >
            Proceed to Checkout <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}