"use client";
import Link from 'next/link';
import { useShop } from '@/context/ShopContext';
import ProductCard from '@/components/ProductCard';

const CATEGORIES = [
  { name: 'Figures', emoji: '🧸' },
  { name: 'TCG', emoji: '🃏' },
  { name: 'Shirts', emoji: '👕' },
  { name: 'Retro', emoji: '🕹️' },
  { name: 'Keyboards', emoji: '⌨️' },
];

export default function Home() {
  const { products } = useShop();

  const hotDrops = products.slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-20">
      {/* Hero Section: Bento Style */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <div className="md:col-span-8 bg-primary-container border-2 border-zinc-900 rounded-2xl p-10 flex flex-col justify-center relative overflow-hidden neo-shadow-lg min-h-[400px]">
          <div className="relative z-10 space-y-6">
            <span className="bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full border-2 border-zinc-900 font-bold text-sm inline-block">
              🔥 NEW DROPS
            </span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none text-on-primary-container">
              LEVEL UP<br/>YOUR SETUP.
            </h1>
            <p className="text-xl font-medium max-w-md text-on-primary-container/80">
              Exclusive custom keyboards and artisan keycaps designed for the ultimate geek experience.
            </p>
            <Link href="/shop" className="inline-flex items-center gap-2 bg-zinc-900 text-white px-8 py-4 rounded-xl font-black text-lg border-2 border-zinc-900 neo-shadow neo-hover transition-all">
              SHOP NOW →
            </Link>
          </div>
          <div className="absolute right-[-5%] bottom-[-5%] opacity-10 rotate-12 text-[200px] leading-none font-black select-none pointer-events-none">⌨️</div>
        </div>
        <div className="md:col-span-4 grid grid-rows-2 gap-6">
          <div className="bg-secondary-container border-2 border-zinc-900 rounded-2xl p-6 neo-shadow flex flex-col justify-between overflow-hidden relative">
            <h3 className="text-2xl font-black italic text-zinc-900">RETRO<br/>CLASSICS</h3>
            <div className="absolute right-2 bottom-2 text-7xl opacity-20 select-none">🕹️</div>
            <Link href="/shop" className="font-bold underline text-sm">Explore Games</Link>
          </div>
          <div className="bg-tertiary-container border-2 border-zinc-900 rounded-2xl p-6 neo-shadow flex flex-col justify-between overflow-hidden relative">
            <h3 className="text-2xl font-black italic text-zinc-900">COLLECTIBLE<br/>CARDS</h3>
            <div className="absolute right-2 bottom-2 text-7xl opacity-20 select-none">🃏</div>
            <Link href="/shop" className="font-bold underline text-sm">View Catalog</Link>
          </div>
        </div>
      </section>

      {/* Loot Categories */}
      <section className="space-y-8">
        <div className="flex items-end justify-between border-b-4 border-zinc-900 pb-4">
          <h2 className="text-4xl font-black tracking-tighter">LOOT CATEGORIES</h2>
          <Link href="/shop" className="font-bold text-primary flex items-center gap-1 hover:underline text-sm">VIEW ALL →</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {CATEGORIES.map(cat => (
            <Link 
              key={cat.name} 
              href={`/shop?category=${cat.name}`}
              className="bg-surface-container-high border-2 border-zinc-900 p-6 rounded-xl text-center space-y-3 hover:bg-primary-container transition-colors cursor-pointer group"
            >
              <div className="text-4xl group-hover:scale-110 transition-transform">{cat.emoji}</div>
              <p className="font-bold text-sm uppercase tracking-widest">{cat.name}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Hot Drops */}
      <section className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-4xl font-black tracking-tighter">HOT DROPS</h2>
          <Link href="/shop" className="font-bold text-primary hover:underline text-sm">SEE ALL →</Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {hotDrops.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
