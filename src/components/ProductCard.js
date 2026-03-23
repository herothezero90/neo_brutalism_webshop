"use client";
import { useShop } from '@/context/ShopContext';
import { ShoppingCart, Heart } from 'lucide-react';
import Link from 'next/link';

export default function ProductCard({ product }) {
  const { addToCart, toggleFavorite, favorites } = useShop();
  const isFavorite = favorites.some((f) => f.id === product.id);

  return (
    <div className="bg-surface-container-high border-2 border-zinc-900 rounded-2xl p-4 flex flex-col relative group neo-shadow neo-hover transition-all h-full">
      <Link href={`/product/${product.id}`} className="absolute inset-0 z-0 rounded-2xl" aria-label={`View ${product.name}`} />
      
      <div className="relative w-full aspect-square mb-6 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <button 
          onClick={(e) => { e.preventDefault(); toggleFavorite(product); }}
          className="absolute top-4 right-4 p-2 bg-white border-2 border-zinc-900 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-primary-container active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all z-10 pointer-events-auto"
          title="Dodaj u favorite"
        >
          <Heart size={20} strokeWidth={2.5} className={isFavorite ? "fill-primary text-primary" : "text-zinc-900"} />
        </button>
        <div className="absolute bottom-4 right-4 z-10 pointer-events-auto">
          <button 
            onClick={(e) => { e.preventDefault(); addToCart(product); }}
            className="bg-secondary-container p-3 rounded-xl border-2 border-zinc-900 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-primary hover:text-white group/btn active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            title="Dodaj u košaricu"
          >
            <ShoppingCart size={20} strokeWidth={2.5} className="text-zinc-900 group-hover/btn:text-white" />
          </button>
        </div>
        <div className="absolute top-4 left-4 z-10 pointer-events-none">
          <span className="bg-tertiary-fixed text-on-tertiary-fixed px-2 py-0.5 rounded border border-zinc-900 text-[10px] font-bold uppercase pointer-events-auto">
            In Stock
          </span>
        </div>
      </div>
      <div className="flex-1 flex flex-col relative pointer-events-none">
        <h4 className="font-black text-lg leading-tight uppercase text-zinc-900">{product.name}</h4>
        <p className="text-on-surface-variant text-sm font-medium line-clamp-2">{product.description}</p>
        <div className="pt-4 flex items-center justify-between mt-auto">
          <span className="text-2xl font-black text-primary">€{product.price.toFixed(2)}</span>
          <span className="text-xs font-bold text-on-surface-variant">{product.category}</span>
        </div>
      </div>
    </div>
  );
}
