import React, { useState, useContext, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Search, ShoppingCart, Heart, User, MapPin, Sun, Moon, 
  Menu, X, ChevronDown, LogOut, Package, Sparkles
} from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import { fetchCart } from '../../redux/cartSlice';
import { fetchWishlist } from '../../redux/wishlistSlice';
import axiosClient from '../../api/axiosClient';

// Safe image parser helper
const getFirstImage = (images) => {
  if (!images) return 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300';
  if (Array.isArray(images)) return images[0] || '';
  if (typeof images === 'string') {
    try {
      const parsed = JSON.parse(images);
      return Array.isArray(parsed) ? parsed[0] : images;
    } catch {
      return images;
    }
  }
  return 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300';
};

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const { items: cartItems } = useSelector((state) => state.cart);
  const { items: wishlistItems } = useSelector((state) => state.wishlist);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const searchRef = useRef(null);

  useEffect(() => {
    if (user) {
      dispatch(fetchCart());
      dispatch(fetchWishlist());
    }
  }, [user, dispatch]);

  useEffect(() => {
    axiosClient.get('/products/categories/all')
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim().length > 1) {
        axiosClient.get(`/products?search=${encodeURIComponent(searchQuery)}&limit=5`)
          .then(res => {
            setSuggestions(res.data);
            setShowSuggestions(true);
          })
          .catch(err => console.error(err));
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setShowSuggestions(false);
    navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}&category=${selectedCategory}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-brand-surface dark:bg-brand-darkSurface border-b border-slate-200 dark:border-slate-800 shadow-sm">
      {/* Top Utility Bar */}
      <div className="bg-brand-blue text-white text-xs py-1.5 px-4 hidden md:flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <span className="flex items-center gap-1">
            <MapPin size={13} className="text-brand-orange" /> Deliver to <strong>Mumbai - 400001</strong>
          </span>
          <span>|</span>
          <span>Fastest 2-Hour Delivery Available</span>
        </div>
        <div className="flex items-center space-x-4">
          <Link to="/products" className="hover:underline">Explore All Products</Link>
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className="flex items-center gap-1 hover:text-brand-orange transition"
          >
            {darkMode ? <Sun size={13} /> : <Moon size={13} />}
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-700 dark:text-slate-200 p-1"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-brand-orange text-white p-2 rounded-lg font-bold text-xl tracking-wider group-hover:scale-105 transition">
            <Sparkles size={20} />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-xl tracking-tight text-brand-blue dark:text-white leading-none">
              APEX<span className="text-brand-orange">MARKET</span>
            </span>
            <span className="text-[10px] text-slate-400 font-medium tracking-widest uppercase">Premium Store</span>
          </div>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl relative hidden md:block" ref={searchRef}>
          <form onSubmit={handleSearchSubmit} className="flex">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-100 dark:bg-slate-800 text-xs px-3 rounded-l-lg border border-r-0 border-slate-300 dark:border-slate-700 focus:outline-none text-slate-700 dark:text-slate-200"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.slug}>{cat.name}</option>
              ))}
            </select>
            <input
              type="text"
              placeholder="Search for 100,000+ products, brands, and categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue dark:text-white"
            />
            <button
              type="submit"
              className="bg-brand-orange hover:bg-brand-orangeHover text-white px-5 rounded-r-lg transition flex items-center justify-center"
            >
              <Search size={18} />
            </button>
          </form>

          {/* Safe Auto-Suggestions */}
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-brand-darkSurface rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50">
              {suggestions.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    setShowSuggestions(false);
                    navigate(`/products/${item.slug}`);
                  }}
                  className="flex items-center gap-3 p-3 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer border-b border-slate-100 dark:border-slate-800 last:border-none"
                >
                  <img src={getFirstImage(item.images)} alt={item.name} className="w-10 h-10 object-contain rounded" />
                  <div className="flex-1 text-sm">
                    <div className="font-semibold text-slate-800 dark:text-slate-100">{item.name}</div>
                    <div className="text-xs text-slate-400">{item.brand} • <span className="text-brand-orange font-bold">₹{item.price}</span></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User Navigation Icons */}
        <div className="flex items-center space-x-6">
          <Link to="/wishlist" className="relative text-slate-700 dark:text-slate-200 hover:text-brand-orange transition">
            <Heart size={22} />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-orange text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative text-slate-700 dark:text-slate-200 hover:text-brand-blue transition flex items-center gap-2">
            <div className="relative">
              <ShoppingCart size={22} />
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-brand-blue text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </div>
            <span className="hidden lg:inline text-xs font-semibold">Cart</span>
          </Link>

          <div className="relative">
            {user ? (
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 text-slate-700 dark:text-slate-200 hover:text-brand-blue font-medium text-sm focus:outline-none"
              >
                <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full border border-slate-300" />
                <span className="hidden lg:inline max-w-[100px] truncate">{user.name}</span>
                <ChevronDown size={14} />
              </button>
            ) : (
              <Link
                to="/login"
                className="bg-brand-blue hover:bg-blue-800 text-white text-xs font-semibold px-4 py-2 rounded-lg transition"
              >
                Sign In
              </Link>
            )}

            {userDropdownOpen && user && (
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-brand-darkSurface rounded-lg shadow-xl border border-slate-200 dark:border-slate-700 py-2 z-50">
                <Link
                  to="/dashboard"
                  onClick={() => setUserDropdownOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <User size={16} /> My Account
                </Link>
                <Link
                  to="/dashboard"
                  onClick={() => setUserDropdownOpen(false)}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  <Package size={16} /> My Orders
                </Link>
                <hr className="my-1 border-slate-200 dark:border-slate-700" />
                <button
                  onClick={() => {
                    setUserDropdownOpen(false);
                    logout();
                  }}
                  className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
                >
                  <LogOut size={16} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}