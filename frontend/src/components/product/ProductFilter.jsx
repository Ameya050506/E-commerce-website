import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Filter, Star, RefreshCw } from 'lucide-react';

export default function ProductFilter({
  categories,
  selectedCategory,
  setSelectedCategory,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  selectedRating,
  setSelectedRating,
  resetFilters
}) {
  const navigate = useNavigate();

  const handleCategoryChange = (slug) => {
    setSelectedCategory(slug);
    // Navigate without search keyword parameters to prevent search term conflicts
    if (slug) {
      navigate(`/products?category=${slug}`);
    } else {
      navigate('/products');
    }
  };

  return (
    <div className="bg-white dark:bg-brand-darkSurface border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <h3 className="font-bold text-slate-800 dark:text-slate-100 text-sm flex items-center gap-2">
          <Filter size={18} className="text-brand-orange" /> Filters
        </h3>
        <button
          onClick={resetFilters}
          className="text-xs text-brand-blue dark:text-blue-400 font-semibold hover:underline flex items-center gap-1"
        >
          <RefreshCw size={12} /> Reset All
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="font-semibold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
          Category
        </h4>
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-2">
          <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer hover:text-slate-900 dark:hover:text-white">
            <input
              type="radio"
              name="category"
              value=""
              checked={selectedCategory === '' || !selectedCategory}
              onChange={() => handleCategoryChange('')}
              className="text-brand-orange focus:ring-brand-orange"
            />
            All Categories
          </label>
          {categories.map((cat) => (
            <label
              key={cat.id}
              className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer hover:text-slate-900 dark:hover:text-white"
            >
              <input
                type="radio"
                name="category"
                value={cat.slug}
                checked={selectedCategory === cat.slug}
                onChange={() => handleCategoryChange(cat.slug)}
                className="text-brand-orange focus:ring-brand-orange"
              />
              {cat.name}
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-semibold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
          Price Range (₹)
        </h4>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs px-2.5 py-1.5 rounded focus:outline-none focus:ring-1 focus:ring-brand-blue dark:text-white"
          />
          <span className="text-slate-400 text-xs">-</span>
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs px-2.5 py-1.5 rounded focus:outline-none focus:ring-1 focus:ring-brand-blue dark:text-white"
          />
        </div>
      </div>

      {/* Minimum Rating */}
      <div>
        <h4 className="font-semibold text-xs text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-3">
          Minimum Rating
        </h4>
        <div className="space-y-2">
          {[4, 3, 2, 1].map((rate) => (
            <label
              key={rate}
              className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer hover:text-slate-900 dark:hover:text-white"
            >
              <input
                type="radio"
                name="rating"
                value={rate}
                checked={Number(selectedRating) === rate}
                onChange={() => setSelectedRating(rate)}
                className="text-brand-orange focus:ring-brand-orange"
              />
              <span className="flex items-center gap-1 text-amber-500 font-semibold">
                {rate} <Star size={12} className="fill-amber-500" /> & Up
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}