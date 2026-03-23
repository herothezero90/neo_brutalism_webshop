"use client";
import { useShop } from '@/context/ShopContext';
import { Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const { cart, removeFromCart, updateCartQuantity, checkout } = useShop();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-xl mx-auto mt-24 px-6">
        <div className="border-2 border-zinc-900 rounded-2xl bg-surface-container-lowest neo-shadow-lg text-center py-20 px-8">
          <h2 className="text-4xl font-black tracking-tighter text-zinc-900 mb-4">CART EMPTY</h2>
          <p className="mb-8 text-on-surface-variant font-medium text-lg">No loot added yet.</p>
          <Link href="/" className="inline-block bg-primary text-on-primary px-8 py-4 rounded-xl font-black text-lg border-2 border-zinc-900 neo-shadow neo-hover transition-all">
            Browse Shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-12 px-6 pb-20">
      <h1 className="text-4xl md:text-5xl font-black tracking-tighter text-zinc-900 mb-10 uppercase">
        Your Cart<span className="text-primary">.</span>
      </h1>
      
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="flex-1 flex flex-col gap-6">
          {cart.map(item => (
            <div key={item.id} className="flex items-center gap-4 md:gap-6 border-2 border-zinc-900 rounded-2xl bg-surface-container-lowest p-4 neo-shadow transition-all">
              <img src={item.image} alt={item.name} className="hidden sm:block w-20 h-20 md:w-28 md:h-28 object-cover rounded-xl border-2 border-zinc-900" />
              <div className="flex-1 min-w-0">
                <h3 className="font-black text-lg uppercase tracking-tight text-zinc-900 truncate">{item.name}</h3>
                <p className="text-primary font-black text-xl">€{item.price.toFixed(2)}</p>
              </div>
              <div className="flex items-center gap-1 bg-surface-container-high border-2 border-zinc-900 rounded-lg">
                <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="p-2 hover:bg-zinc-200 rounded-l-lg transition-colors">
                  <ChevronLeft size={16} strokeWidth={3} />
                </button>
                <span className="font-black w-8 text-center">{item.quantity}</span>
                <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="p-2 hover:bg-zinc-200 rounded-r-lg transition-colors">
                  <ChevronRight size={16} strokeWidth={3} />
                </button>
              </div>
              <button onClick={() => removeFromCart(item.id)} className="p-3 border-2 border-zinc-900 rounded-xl bg-white hover:bg-error-container hover:text-white neo-shadow neo-hover transition-all" title="Remove">
                <Trash2 size={20} strokeWidth={2.5} />
              </button>
            </div>
          ))}
        </div>
        
        <div className="w-full lg:w-96 shrink-0 h-fit sticky top-28">
          <div className="border-2 border-zinc-900 rounded-2xl bg-secondary-container p-8 neo-shadow-lg">
            <h2 className="text-xl font-black uppercase tracking-wider text-on-secondary-container border-b-2 border-zinc-900 pb-4 mb-6">Summary</h2>
            <div className="flex justify-between items-center mb-8">
              <span className="text-on-secondary-container font-bold uppercase tracking-widest text-sm">Total</span>
              <span className="text-3xl font-black text-zinc-900">€{total.toFixed(2)}</span>
            </div>
            <button onClick={checkout} className="w-full bg-primary text-on-primary py-4 rounded-xl font-black text-lg border-2 border-zinc-900 neo-shadow neo-hover transition-all uppercase tracking-wide">
              Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
