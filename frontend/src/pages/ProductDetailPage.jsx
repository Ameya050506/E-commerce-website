import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Star, ShoppingCart, Heart, ShieldCheck, Truck, RefreshCw, MapPin } from 'lucide-react';
import { addToCartServer } from '../redux/cartSlice';
import { toggleWishlistServer } from '../redux/wishlistSlice';
import { AuthContext } from '../context/AuthContext';
import { formatCurrency } from '../utils/formatCurrency';
import ReviewSection from '../components/product/ReviewSection';
import axiosClient from '../api/axiosClient';

export default function ProductDetailPage() {
  const { identifier } = useParams();
  const { user } = useContext(AuthContext);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState('');
  const [pincode, setPincode] = useState('');
  const [deliveryStatus, setDeliveryStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await axiosClient.get(`/products/${identifier}`);
        setProduct(data);
        const images = typeof data.images === 'string' ? JSON.parse(data.images) : data.images;
        setSelectedImage(images[0]);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [identifier]);

  if (loading || !product) {
    return <div className="text-center py-20 text-slate-400">Loading product details...</div>;
  }

  const images = typeof product.images === 'string' ? JSON.parse(product.images) : product.images;
  const specs = typeof product.specifications === 'string' ? JSON.parse(product.specifications) : product.specifications;

  const handleAddToCart = () => {
    if (!user) return navigate('/login');
    dispatch(addToCartServer({ productId: product.id, quantity: 1 }));
  };

  const handleCheckPincode = (e) => {
    e.preventDefault();
    if (pincode.length === 6) {
      setDeliveryStatus('Delivery available! Express shipment by Tomorrow, 5:00 PM.');
    } else {
      setDeliveryStatus('Please enter a valid 6-digit postal pincode.');
    }
  };

  return (
    <div>
      <div className="bg-white dark:bg-brand-darkSurface rounded-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left Column: Image Gallery */}
        <div>
          <div className="h-96 bg-slate-50 dark:bg-slate-900 rounded-xl p-4 flex items-center justify-center mb-4 border border-slate-100 dark:border-slate-800">
            <img src={selectedImage} alt={product.name} className="max-h-full max-w-full object-contain" />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(img)}
                className={`w-16 h-16 rounded-lg border-2 p-1 bg-slate-50 dark:bg-slate-900 flex-shrink-0 ${
                  selectedImage === img ? 'border-brand-orange' : 'border-transparent'
                }`}
              >
                <img src={img} alt="thumbnail" className="w-full h-full object-contain" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Information & Actions */}
        <div>
          <span className="text-xs font-bold text-brand-blue uppercase tracking-widest">{product.brand}</span>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{product.name}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded flex items-center gap-1">
              {product.rating} <Star size={12} className="fill-white" />
            </span>
            <span className="text-xs text-slate-400">({product.review_count} verified ratings)</span>
          </div>

          {/* Price Box */}
          <div className="flex items-baseline gap-3 mb-6 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-white">
              {formatCurrency(product.price)}
            </span>
            {product.original_price > product.price && (
              <>
                <span className="text-sm text-slate-400 line-through">{formatCurrency(product.original_price)}</span>
                <span className="text-xs font-bold text-brand-orange uppercase">{product.discount}% OFF</span>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            {product.description}
          </p>

          {/* Action Buttons */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-brand-orange hover:bg-brand-orangeHover text-white font-bold py-3.5 rounded-xl transition flex items-center justify-center gap-2 shadow-lg text-sm"
            >
              <ShoppingCart size={18} /> Add to Cart
            </button>
            <button
              onClick={() => {
                if (!user) return navigate('/login');
                dispatch(toggleWishlistServer(product.id));
              }}
              className="p-3.5 border border-slate-300 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            >
              <Heart size={20} className="text-slate-600 dark:text-slate-300" />
            </button>
          </div>

          {/* Delivery Checker UI */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-6 mb-6">
            <h4 className="font-semibold text-xs text-slate-800 dark:text-slate-200 mb-2 flex items-center gap-2">
              <MapPin size={16} className="text-brand-orange" /> Delivery Options
            </h4>
            <form onSubmit={handleCheckPincode} className="flex gap-2 max-w-sm mb-2">
              <input
                type="text"
                placeholder="Enter 6-digit Pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs px-3 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-blue dark:text-white flex-1"
              />
              <button type="submit" className="bg-brand-blue text-white text-xs font-bold px-4 py-2 rounded-lg">
                Check
              </button>
            </form>
            {deliveryStatus && <p className="text-xs text-slate-500 font-medium">{deliveryStatus}</p>}
          </div>

          {/* Specs Table */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-6">
            <h4 className="font-semibold text-xs text-slate-800 dark:text-slate-200 mb-3">Key Specifications</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {Object.entries(specs).map(([key, value]) => (
                <div key={key} className="bg-slate-50 dark:bg-slate-900/50 p-2 rounded border border-slate-100 dark:border-slate-800">
                  <span className="text-slate-400 font-medium">{key}:</span>{' '}
                  <span className="font-bold text-slate-700 dark:text-slate-200">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <ReviewSection productId={product.id} />
    </div>
  );
}