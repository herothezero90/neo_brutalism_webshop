"use client";
import { useState, useEffect } from 'react';
import { useShop } from '@/context/ShopContext';
import ProductCard from '@/components/ProductCard';
import { useRouter } from 'next/navigation';

const CATEGORIES = ['All', 'Figures', 'TCG', 'Shirts', 'Retro', 'Keyboards'];

export default function ShopPage() {
  const router = useRouter();
  const { products } = useShop();
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get('category');
    if (cat && CATEGORIES.includes(cat)) {
      setActiveCategory(cat);
    }
  }, []);

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    router.replace(`/shop${cat === 'All' ? '' : `?category=${cat}`}`, { scroll: false });
  };

  const filtered = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Page Header */}
      <div className="space-y-2">
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none text-zinc-900 uppercase">
          Shop<span className="text-primary">.</span>
        </h1>
        <p className="text-on-surface-variant font-medium text-lg">Browse everything in the vault. Filter by category.</p>
      </div>

      {/* Category Filter */}
      <section className="flex flex-wrap gap-3">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => handleCategoryClick(cat)}
            className={`px-5 py-2.5 rounded-xl border-2 border-zinc-900 font-bold text-sm uppercase tracking-widest transition-all active:scale-95 ${
              activeCategory === cat
                ? 'bg-primary text-on-primary shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                : 'bg-surface-container-high text-on-surface hover:bg-primary-container'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Products Grid */}
      {filtered.length === 0 ? (
        <div className="border-2 border-zinc-900 rounded-2xl bg-surface-container-lowest neo-shadow text-center py-20">
          <p className="text-xl font-bold uppercase tracking-widest text-zinc-400">No products in this category.</p>
        </div>
      ) : (
        <>
          <p className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">{filtered.length} items found</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
