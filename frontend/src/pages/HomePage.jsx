import React, { useEffect, useState } from 'react';
import HeroSlider from '../components/home/HeroSlider';
import CategorySection from '../components/home/CategorySection';
import FlashSale from '../components/home/FlashSale';
import DealsSection from '../components/home/DealsSection';
import SkeletonCard from '../components/common/SkeletonCard';
import axiosClient from '../api/axiosClient';

export default function HomePage() {
  const [categories, setCategories] = useState([]);
  const [flashProducts, setFlashProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        const [catRes, flashRes, featRes] = await Promise.all([
          axiosClient.get('/products/categories/all'),
          axiosClient.get('/products?isFlashSale=true&limit=4'),
          axiosClient.get('/products?isFeatured=true&limit=8')
        ]);

        setCategories(catRes.data);
        setFlashProducts(flashRes.data);
        setFeaturedProducts(featRes.data);
      } catch (error) {
        console.error('Error loading homepage data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <HeroSlider />

      {/* Categories */}
      <CategorySection categories={categories} />

      {/* Flash Sales */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {[1, 2, 3, 4].map((n) => <SkeletonCard key={n} />)}
        </div>
      ) : (
        <FlashSale products={flashProducts} />
      )}

      {/* Featured Products */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <SkeletonCard key={n} />)}
        </div>
      ) : (
        <DealsSection
          title="Featured Today"
          subtitle="Top recommendations selected just for you"
          products={featuredProducts}
        />
      )}
    </div>
  );
}