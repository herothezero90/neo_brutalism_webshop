"use client";
import { useShop } from '@/context/ShopContext';
import ProductCard from '@/components/ProductCard';
import Link from 'next/link';

export default function FavoritesPage() {
  const { favorites } = useShop();

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-900 uppercase">
        Saved Loot<span className="text-tertiary">.</span>
      </h1>
      
      {favorites.length === 0 ? (
        <div className="border-2 border-zinc-900 rounded-2xl bg-surface-container-lowest neo-shadow-lg max-w-2xl mx-auto text-center py-20">
          <p className="text-xl font-bold text-on-surface-variant tracking-widest uppercase mb-8">No saved items yet.</p>
          <Link href="/" className="inline-block bg-tertiary-container text-on-tertiary-fixed px-8 py-4 rounded-xl font-black border-2 border-zinc-900 neo-shadow neo-hover transition-all">
            Browse Shop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {favorites.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
