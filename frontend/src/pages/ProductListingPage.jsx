import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import ProductCard from '../components/common/ProductCard';
import ProductFilter from '../components/product/ProductFilter';
import SkeletonCard from '../components/common/SkeletonCard';
import axiosClient from '../api/axiosClient';

export default function ProductListingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const rawSearch = searchParams.get('search') || '';
  const rawCategory = searchParams.get('category') || '';

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [selectedCategory, setSelectedCategory] = useState(rawCategory);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [selectedRating, setSelectedRating] = useState('');
  const [sort, setSort] = useState('newest');

  // Keep state synced when search or category changes in URL
  useEffect(() => {
    setSelectedCategory(rawCategory === 'all' ? '' : rawCategory);
  }, [rawCategory]);

  // Load category list
  useEffect(() => {
    axiosClient.get('/products/categories/all')
      .then((res) => {
        if (Array.isArray(res.data)) {
          setCategories(res.data);
        }
      })
      .catch((err) => console.error('Categories error:', err));
  }, []);

  // Fetch products
  useEffect(() => {
    const fetchFilteredProducts = async () => {
      setLoading(true);
      try {
        let query = `/products?sort=${sort}`;
        if (rawSearch && rawSearch.trim() !== '') {
          query += `&search=${encodeURIComponent(rawSearch.trim())}`;
        }
        if (selectedCategory && selectedCategory !== 'all' && selectedCategory !== '') {
          query += `&category=${encodeURIComponent(selectedCategory)}`;
        }
        if (minPrice) query += `&minPrice=${minPrice}`;
        if (maxPrice) query += `&maxPrice=${maxPrice}`;
        if (selectedRating) query += `&rating=${selectedRating}`;

        const { data } = await axiosClient.get(query);
        setProducts(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error('Fetch products error:', err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFilteredProducts();
  }, [rawSearch, selectedCategory, minPrice, maxPrice, selectedRating, sort]);

  const resetFilters = () => {
    setSelectedCategory('');
    setMinPrice('');
    setMaxPrice('');
    setSelectedRating('');
    setSort('newest');
    navigate('/products');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar Filter */}
      <div className="lg:col-span-1">
        <ProductFilter
          categories={categories}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          minPrice={minPrice}
          setMinPrice={setMinPrice}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
          selectedRating={selectedRating}
          setSelectedRating={setSelectedRating}
          resetFilters={resetFilters}
        />
      </div>

      {/* Main Product Grid */}
      <div className="lg:col-span-3">
        {/* Top Header Bar */}
        <div className="bg-white dark:bg-brand-darkSurface border border-slate-200 dark:border-slate-800 rounded-xl p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="font-bold text-slate-800 dark:text-white text-lg capitalize">
              {rawSearch 
                ? `Search results for "${rawSearch}"` 
                : selectedCategory 
                  ? `Category: ${selectedCategory.replace('-', ' ')}` 
                  : 'All Products'}
            </h1>
            <p className="text-xs text-slate-400">Showing {products.length} products</p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-slate-500 font-medium">Sort By:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-slate-50 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs px-3 py-1.5 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-blue dark:text-white"
            >
              <option value="newest">Newest Arrivals</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating_desc">Highest Rated</option>
              <option value="discount_desc">Biggest Discount</option>
            </select>
          </div>
        </div>

        {/* Product Cards Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => <SkeletonCard key={n} />)}
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white dark:bg-brand-darkSurface rounded-xl border border-slate-200 dark:border-slate-800 p-12 text-center">
            <p className="text-slate-500 font-medium text-sm mb-4">No products found matching your search or active filters.</p>
            <button
              onClick={resetFilters}
              className="bg-brand-orange text-white text-xs font-bold px-4 py-2 rounded-lg"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}