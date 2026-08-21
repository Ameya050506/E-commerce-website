import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Smartphone, Laptop, Cpu, Shirt, Tv, Armchair, 
  BookOpen, Sparkles, Activity, Gamepad2, ShoppingBag, Grid 
} from 'lucide-react';

const iconMap = {
  Smartphone,
  Laptop,
  Cpu,
  Shirt,
  Tv,
  Armchair,
  BookOpen,
  Sparkles,
  Activity,
  Gamepad2,
  ShoppingBag
};

export default function CategorySection({ categories }) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Featured Categories</h2>
          <p className="text-xs text-slate-500">Browse curated items across top departments</p>
        </div>
        <Link to="/products" className="text-xs font-bold text-brand-blue hover:underline">
          View All →
        </Link>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-4">
        {categories.map((cat) => {
          const IconComponent = iconMap[cat.icon_name] || Grid;
          return (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="bg-white dark:bg-brand-darkSurface border border-slate-200 dark:border-slate-800 rounded-xl p-3 flex flex-col items-center text-center group hover:border-brand-orange hover:shadow-md transition duration-200"
            >
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-brand-blue dark:text-brand-orange flex items-center justify-center mb-2 group-hover:scale-110 transition duration-200">
                <IconComponent size={22} />
              </div>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 line-clamp-1 group-hover:text-brand-orange transition">
                {cat.name}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}