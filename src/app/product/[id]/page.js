"use client";
import { useShop } from '@/context/ShopContext';
import { ShoppingCart, Heart, ArrowLeft } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import ProductCard from '@/components/ProductCard';

export default function ProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const { products, addToCart, toggleFavorite, favorites } = useShop();
  
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        <h1 className="text-4xl font-black uppercase text-zinc-900">Product Not Found</h1>
        <button onClick={() => router.back()} className="mt-8 font-bold underline">Go Back</button>
      </div>
    );
  }

  const isFavorite = favorites.some(f => f.id === product.id);
  const similarItems = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-24">
      {/* Back Button */}
      <button 
        onClick={() => router.back()} 
        className="flex items-center gap-2 font-bold uppercase tracking-widest text-sm text-zinc-600 hover:text-zinc-900 transition-colors"
      >
        <ArrowLeft size={16} strokeWidth={3} />
        Back to Shop
      </button>

      {/* Product Details Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Image Box */}
        <div className="bg-surface-container border-4 border-zinc-900 rounded-[2rem] p-8 neo-shadow-lg relative">
          <button 
            onClick={() => toggleFavorite(product)}
            className="absolute top-6 right-6 p-4 bg-white border-2 border-zinc-900 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-primary-container active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all z-10"
          >
            <Heart size={28} strokeWidth={2.5} className={isFavorite ? "fill-primary text-primary" : "text-zinc-900"} />
          </button>
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full aspect-square object-cover rounded-xl border-2 border-zinc-900" 
          />
        </div>

        {/* Details Info */}
        <div className="space-y-8">
          <div className="space-y-4">
            <span className="inline-block px-4 py-1.5 bg-primary-container border-2 border-zinc-900 rounded-full font-bold text-sm tracking-widest uppercase">
              {product.category}
            </span>
            <h1 className="text-5xl lg:text-7xl font-black tracking-tighter text-zinc-900 leading-none">
              {product.name}
            </h1>
            <p className="text-4xl font-black text-primary">€{product.price.toFixed(2)}</p>
          </div>
          
          <div className="space-y-6 max-w-lg">
            <p className="text-lg font-medium text-zinc-600 leading-relaxed">
              {product.longDescription || product.description}
            </p>
            
            {product.features && product.features.length > 0 && (
              <ul className="space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 font-bold text-zinc-800">
                    <span className="shrink-0 w-2 h-2 bg-primary rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button 
            onClick={() => addToCart(product)}
            className="w-full sm:w-auto flex items-center justify-center gap-3 bg-secondary-container text-zinc-900 hover:bg-primary hover:text-white group px-12 py-5 rounded-2xl border-4 border-zinc-900 neo-shadow-lg active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all"
          >
            <ShoppingCart size={24} strokeWidth={3} />
            <span className="text-2xl font-black uppercase tracking-wider">Add to Cart</span>
          </button>
        </div>
      </section>

      {/* Similar Items Section */}
      {similarItems.length > 0 && (
        <section className="space-y-10 pt-12 border-t-4 border-zinc-900">
          <h2 className="text-4xl font-black tracking-tighter uppercase">Similar Items</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {similarItems.map(item => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
