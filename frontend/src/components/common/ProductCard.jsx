import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, Star, ShoppingBag } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCartServer } from '../../redux/cartSlice';
import { toggleWishlistServer } from '../../redux/wishlistSlice';
import { AuthContext } from '../../context/AuthContext';
import { formatCurrency } from '../../utils/formatCurrency';

export default function ProductCard({ product }) {
  const { user } = useContext(AuthContext);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items: wishlistItems } = useSelector((state) => state.wishlist);
  const isInWishlist = wishlistItems.some((item) => item.id === product.id);

  const images = typeof product.images === 'string' ? JSON.parse(product.images) : product.images;
  const [currentImage, setCurrentImage] = useState(images[0]);

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    dispatch(addToCartServer({ productId: product.id, quantity: 1 }));
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    if (!user) return navigate('/login');
    dispatch(toggleWishlistServer(product.id));
  };

  return (
    <div className="bg-white dark:bg-brand-darkSurface rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col group relative">
      {/* Discount Badge */}
      {product.discount > 0 && (
        <span className="absolute top-3 left-3 bg-brand-orange text-white text-[10px] font-bold px-2 py-1 rounded z-10 uppercase tracking-wider">
          {product.discount}% OFF
        </span>
      )}

      {/* Wishlist Button */}
      <button
        onClick={handleToggleWishlist}
        className="absolute top-3 right-3 p-2 bg-white/80 dark:bg-slate-800/80 backdrop-blur rounded-full text-slate-600 dark:text-slate-300 hover:text-red-500 transition z-10 shadow-sm"
      >
        <Heart size={16} className={isInWishlist ? 'fill-red-500 text-red-500' : ''} />
      </button>

      {/* Image Container with Hover Swap */}
      <Link 
        to={`/products/${product.slug}`}
        className="relative h-48 sm:h-56 p-4 flex items-center justify-center bg-slate-50 dark:bg-slate-900/50 overflow-hidden"
        onMouseEnter={() => images[1] && setCurrentImage(images[1])}
        onMouseLeave={() => setCurrentImage(images[0])}
      >
        <img
          src={currentImage}
          alt={product.name}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
        />
      </Link>

      {/* Product Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[11px] font-bold text-brand-blue uppercase tracking-wider mb-1">
            {product.brand}
          </div>

          <Link to={`/products/${product.slug}`}>
            <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm line-clamp-2 hover:text-brand-orange transition mb-2">
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <span className="bg-green-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
              {product.rating} <Star size={10} className="fill-white" />
            </span>
            <span className="text-slate-400 text-xs">({product.review_count})</span>
          </div>
        </div>

        {/* Price & Action Button */}
        <div>
          <div className="flex items-baseline gap-2 mb-3">
            <span className="text-lg font-bold text-slate-900 dark:text-white">
              {formatCurrency(product.price)}
            </span>
            {product.original_price > product.price && (
              <span className="text-xs text-slate-400 line-through">
                {formatCurrency(product.original_price)}
              </span>
            )}
          </div>

          <button
            onClick={handleAddToCart}
            className="w-full bg-slate-100 dark:bg-slate-800 hover:bg-brand-blue hover:text-white dark:hover:bg-brand-blue text-slate-800 dark:text-slate-200 text-xs font-bold py-2 rounded-lg transition flex items-center justify-center gap-2"
          >
            <ShoppingBag size={14} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}