import React from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import { ArrowRight, Zap, Shield, Sparkles } from 'lucide-react';

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const slides = [
  {
    id: 1,
    title: 'Next-Gen Flagship Smartphones',
    subtitle: 'Upgrade to 108MP cameras, Titanium frames & 120Hz Displays.',
    discount: 'Up to 30% OFF',
    tag: 'LIMITED TIME SALE',
    buttonText: 'Shop Mobiles',
    link: '/products?category=mobiles',
    bgGradient: 'from-blue-900 via-indigo-900 to-slate-900',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800'
  },
  {
    id: 2,
    title: 'Ultimate Gaming Laptops',
    subtitle: 'Powered by RTX 40 Series & AMD Ryzen 9 Processors.',
    discount: 'Flat ₹15,000 Instant Cashback',
    tag: 'GAMING FESTIVAL',
    buttonText: 'Explore Laptops',
    link: '/products?category=laptops',
    bgGradient: 'from-slate-900 via-purple-950 to-slate-900',
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800'
  },
  {
    id: 3,
    title: 'Acoustic Studio Headphones',
    subtitle: 'Industry-leading Active Noise Cancellation with 40-hour battery.',
    discount: 'Starting at ₹4,999',
    tag: 'AUDIO WEEK',
    buttonText: 'Discover Audio',
    link: '/products?category=electronics',
    bgGradient: 'from-blue-950 via-slate-900 to-cyan-950',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800'
  }
];

export default function HeroSlider() {
  return (
    <div className="rounded-2xl overflow-hidden shadow-2xl mb-8">
      <Swiper
        spaceBetween={0}
        centeredSlides={true}
        autoplay={{
          delay: 4500,
          disableOnInteraction: false
        }}
        pagination={{
          clickable: true
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper h-[320px] sm:h-[420px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className={`w-full h-full bg-gradient-to-r ${slide.bgGradient} text-white flex items-center p-6 sm:p-12 relative overflow-hidden`}>
              <div className="max-w-xl z-10">
                <span className="inline-flex items-center gap-1.5 bg-brand-orange text-white text-[10px] font-bold px-3 py-1 rounded-full tracking-widest uppercase mb-3">
                  <Sparkles size={12} /> {slide.tag}
                </span>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight mb-3 leading-tight">
                  {slide.title}
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 mb-4 line-clamp-2">
                  {slide.subtitle}
                </p>
                <div className="flex items-center gap-4">
                  <Link
                    to={slide.link}
                    className="bg-brand-orange hover:bg-brand-orangeHover text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl transition flex items-center gap-2 shadow-lg"
                  >
                    {slide.buttonText} <ArrowRight size={16} />
                  </Link>
                  <span className="text-xs font-semibold text-amber-300 border-l border-slate-700 pl-4">
                    {slide.discount}
                  </span>
                </div>
              </div>

              {/* Product Spotlight Image */}
              <div className="absolute right-4 sm:right-12 top-1/2 -translate-y-1/2 hidden md:block w-72 h-72 lg:w-80 lg:h-80">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-contain filter drop-shadow-[0_20px_20px_rgba(0,0,0,0.5)]"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}