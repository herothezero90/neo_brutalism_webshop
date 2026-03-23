"use client";
import { useState } from 'react';
import { useShop } from '@/context/ShopContext';
import { Trash2, Plus } from 'lucide-react';

export default function AdminProductsPage() {
  const { products, addProduct, deleteProduct } = useShop();
  const [newProduct, setNewProduct] = useState({ name: '', price: '', description: '', category: '', image: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) return;
    addProduct({
      id: Date.now().toString(),
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      description: newProduct.description || "No description provided.",
      category: newProduct.category || "Uncategorized",
      image: newProduct.image || `https://placehold.co/400x400/c284ff/360061?text=${encodeURIComponent(newProduct.name.substring(0, 8))}`
    });
    setNewProduct({ name: '', price: '', description: '', category: '', image: '' });
  };

  return (
    <div className="space-y-10">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-primary-container border-2 border-zinc-900 rounded-xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between h-36">
          <div className="text-on-primary-container/70 font-bold uppercase tracking-widest text-xs">Total Products</div>
          <div className="text-3xl font-black text-on-primary-container tracking-tighter">{products.length}</div>
        </div>
        <div className="bg-secondary-container border-2 border-zinc-900 rounded-xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between h-36">
          <div className="text-on-secondary-container/70 font-bold uppercase tracking-widest text-xs">Avg Price</div>
          <div className="text-3xl font-black text-on-secondary-container tracking-tighter">
            €{products.length > 0 ? (products.reduce((s, p) => s + p.price, 0) / products.length).toFixed(2) : '0.00'}
          </div>
        </div>
        <div className="bg-tertiary-container border-2 border-zinc-900 rounded-xl p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between h-36">
          <div className="text-on-tertiary-container/70 font-bold uppercase tracking-widest text-xs">Categories</div>
          <div className="text-3xl font-black text-on-tertiary-container tracking-tighter">
            {new Set(products.map(p => p.category)).size}
          </div>
        </div>
      </div>

      {/* Add Product Form */}
      <div className="bg-surface-container-lowest border-2 border-zinc-900 rounded-xl p-8 neo-shadow-purple overflow-hidden">
        <h2 className="text-lg font-black tracking-tight text-zinc-900 uppercase mb-6">Add New Product</h2>
        <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="text" placeholder="Product Name" className="bg-surface-container-low border-2 border-zinc-900 rounded-xl px-4 py-3 font-medium text-sm outline-none focus:border-primary transition-colors" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} required />
          <input type="number" step="0.01" placeholder="Price (€)" className="bg-surface-container-low border-2 border-zinc-900 rounded-xl px-4 py-3 font-medium text-sm outline-none focus:border-primary transition-colors" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} required />
          <input type="text" placeholder="Category" className="bg-surface-container-low border-2 border-zinc-900 rounded-xl px-4 py-3 font-medium text-sm outline-none focus:border-primary transition-colors" value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} />
          <input type="url" placeholder="Image URL" className="bg-surface-container-low border-2 border-zinc-900 rounded-xl px-4 py-3 font-medium text-sm outline-none focus:border-primary transition-colors" value={newProduct.image} onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })} />
          <textarea placeholder="Description" className="bg-surface-container-low border-2 border-zinc-900 rounded-xl px-4 py-3 font-medium text-sm outline-none focus:border-primary transition-colors md:col-span-2 min-h-[80px]" value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })} />
          <button type="submit" className="md:col-span-2 w-fit bg-tertiary-container text-on-tertiary-fixed px-8 py-3 rounded-xl font-black border-2 border-zinc-900 neo-shadow neo-hover transition-all uppercase text-sm tracking-widest flex items-center gap-2">
            <Plus size={18} strokeWidth={3} /> Add Product
          </button>
        </form>
      </div>

      {/* Products Table */}
      <div className="bg-surface-container-lowest border-2 border-zinc-900 rounded-xl neo-shadow-purple overflow-hidden">
        <div className="px-6 py-4 border-b-2 border-zinc-900 bg-surface-container flex justify-between items-center">
          <h2 className="text-lg font-black tracking-tight text-zinc-900 uppercase">Product Inventory</h2>
          <span className="text-xs font-bold uppercase tracking-widest text-primary">{products.length} Items</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b-2 border-zinc-900">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Image</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Name</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Price</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">Category</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-zinc-500 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-zinc-100">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-surface-container-low transition-colors group">
                  <td className="px-6 py-4">
                    <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded-lg border border-zinc-900" />
                  </td>
                  <td className="px-6 py-4 font-bold text-zinc-900 uppercase">{product.name}</td>
                  <td className="px-6 py-4 font-black text-primary">€{product.price.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-bold bg-surface-container-highest px-2 py-0.5 rounded border border-zinc-900 uppercase tracking-widest">{product.category}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => deleteProduct(product.id)} className="p-2 border-2 border-zinc-900 rounded-lg bg-white hover:bg-error-container hover:text-white transition-all" title="Delete">
                      <Trash2 size={16} strokeWidth={2.5} />
                    </button>
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan="5" className="p-12 text-center font-bold text-zinc-400 uppercase tracking-widest">No products in inventory.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
