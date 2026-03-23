"use client";
import Link from 'next/link';
import { useShop } from '@/context/ShopContext';
import { ShoppingCart, Heart, Settings } from 'lucide-react';

export default function Header() {
  const { cart, favorites } = useShop();
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="relative flex justify-between items-center px-6 py-4 w-full sticky top-0 z-50 bg-[#fffcf7] border-b-2 border-zinc-900 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] font-bold tracking-tight">
      <Link href="/" className="text-2xl font-black italic tracking-tighter hover:opacity-80 transition-opacity z-10">
        <span className="text-zinc-900">GEEK</span><span className="text-tertiary">VAULT</span>
      </Link>

      <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-8 text-sm">
        <Link href="/" className="text-zinc-600 hover:text-zinc-900 hover:bg-purple-50 px-2 py-1 rounded transition-all">Home</Link>
        <Link href="/shop" className="text-zinc-600 hover:text-zinc-900 hover:bg-purple-50 px-2 py-1 rounded transition-all">Shop</Link>
      </div>

      <div className="flex items-center gap-4">
        <Link 
          href="/favorites" 
          className="p-2 hover:bg-purple-50 rounded-xl transition-all active:translate-x-[1px] active:translate-y-[1px] flex items-center gap-2"
        >
          <Heart size={20} strokeWidth={2.5} className={favorites.length > 0 ? "fill-primary text-primary" : ""} />
          {favorites.length > 0 && (
            <span className="text-xs font-bold bg-primary-container border border-zinc-900 px-1.5 py-0.5 rounded">{favorites.length}</span>
          )}
        </Link>
        <Link 
          href="/cart" 
          className="p-2 hover:bg-purple-50 rounded-xl transition-all active:translate-x-[1px] active:translate-y-[1px] flex items-center gap-2"
        >
          <ShoppingCart size={20} strokeWidth={2.5} />
          {cartCount > 0 && (
            <span className="text-xs font-bold bg-secondary-container border border-zinc-900 px-1.5 py-0.5 rounded">{cartCount}</span>
          )}
        </Link>
        <Link 
          href="/admin" 
          className="p-2 bg-secondary-container border-2 border-zinc-900 rounded-xl neo-shadow neo-hover flex items-center gap-2 text-xs font-bold uppercase tracking-wider"
        >
          <Settings size={16} strokeWidth={2.5} />
          <span className="hidden sm:inline">Admin</span>
        </Link>
      </div>
    </nav>
  );
}
