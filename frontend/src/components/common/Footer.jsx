import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RefreshCw, Headphones, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-12 pb-6 mt-16 border-t border-slate-800">
      {/* Value Proposition Bar */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-6 pb-12 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <Truck size={32} className="text-brand-orange" />
          <div>
            <h4 className="font-semibold text-white text-sm">Free Express Shipping</h4>
            <p className="text-xs text-slate-400">On orders above ₹999 across India</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <ShieldCheck size={32} className="text-brand-orange" />
          <div>
            <h4 className="font-semibold text-white text-sm">100% Genuine Products</h4>
            <p className="text-xs text-slate-400">Sourced directly from verified brands</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <RefreshCw size={32} className="text-brand-orange" />
          <div>
            <h4 className="font-semibold text-white text-sm">Easy 7-Day Returns</h4>
            <p className="text-xs text-slate-400">No questions asked return policy</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Headphones size={32} className="text-brand-orange" />
          <div>
            <h4 className="font-semibold text-white text-sm">24/7 Customer Care</h4>
            <p className="text-xs text-slate-400">Dedicated support hotline & chat</p>
          </div>
        </div>
      </div>

      {/* Main Link Directory */}
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-2 md:grid-cols-5 gap-8 text-sm">
        <div className="col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <div className="bg-brand-orange text-white p-1.5 rounded font-bold">
              <Sparkles size={16} />
            </div>
            <span className="font-extrabold text-lg text-white">APEX<span className="text-brand-orange">MARKET</span></span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed mb-4">
            ApexMarket is your ultimate destination for flagship smartphones, laptops, high-street fashion, and home appliances. Designed for seamless shopping with maximum security and instant delivery.
          </p>
          <div className="text-xs text-slate-400">
            <strong>Customer Support:</strong> support@apexmarket.com | +91 1800-123-4567
          </div>
        </div>

        <div>
          <h5 className="font-bold text-white mb-3 text-xs tracking-wider uppercase">Shop Categories</h5>
          <ul className="space-y-2 text-xs">
            <li><Link to="/products?category=mobiles" className="hover:text-white transition">Mobiles & Tablets</Link></li>
            <li><Link to="/products?category=laptops" className="hover:text-white transition">Laptops & Computers</Link></li>
            <li><Link to="/products?category=electronics" className="hover:text-white transition">Audio & Wearables</Link></li>
            <li><Link to="/products?category=fashion" className="hover:text-white transition">Men & Women Fashion</Link></li>
            <li><Link to="/products?category=gaming" className="hover:text-white transition">Gaming Consoles</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold text-white mb-3 text-xs tracking-wider uppercase">Customer Service</h5>
          <ul className="space-y-2 text-xs">
            <li><a href="#" className="hover:text-white transition">Track Your Order</a></li>
            <li><a href="#" className="hover:text-white transition">Returns & Refunds</a></li>
            <li><a href="#" className="hover:text-white transition">Shipping Policies</a></li>
            <li><a href="#" className="hover:text-white transition">Help & FAQs</a></li>
            <li><a href="#" className="hover:text-white transition">Terms & Conditions</a></li>
          </ul>
        </div>

        <div>
          <h5 className="font-bold text-white mb-3 text-xs tracking-wider uppercase">Stay Updated</h5>
          <p className="text-xs text-slate-400 mb-3">Subscribe for exclusive flash sales & coupon drops.</p>
          <form onSubmit={(e) => e.preventDefault()} className="flex">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="bg-slate-800 border border-slate-700 text-xs px-3 py-2 rounded-l text-white focus:outline-none w-full"
            />
            <button className="bg-brand-orange hover:bg-brand-orangeHover text-white text-xs font-semibold px-3 rounded-r transition">
              Join
            </button>
          </form>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
        © 2026 ApexMarket Technologies Ltd. All rights reserved. Built with React, Tailwind CSS, and Express.
      </div>
    </footer>
  );
}