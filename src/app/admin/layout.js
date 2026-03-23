"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ShoppingBag, Home, Package } from 'lucide-react';

export default function AdminLayout({ children }) {
  const pathname = usePathname();

  const navLinks = [
    { name: 'Dashboard', path: '/admin', icon: <Package size={18} strokeWidth={2.5} /> },
    { name: 'Orders', path: '/admin/orders', icon: <LayoutDashboard size={18} strokeWidth={2.5} /> }
  ];

  return (
    <div className="min-h-screen bg-surface flex">
      {/* Sidebar */}
      <aside className="hidden md:flex fixed left-0 top-0 h-full flex-col justify-between py-6 border-r-2 border-zinc-900 bg-surface-container-high w-64 z-40">
        <div>
          <div className="px-6 mb-8">
            <div className="text-xl font-black text-zinc-900 tracking-tighter">Admin Panel</div>
            <div className="font-medium uppercase tracking-wider text-[10px] text-zinc-500">GeekVault CMS</div>
          </div>
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = pathname === link.path;
              return (
                <Link
                  key={link.path}
                  href={link.path}
                  className={`mx-2 p-3 flex items-center gap-3 rounded-lg transition-all active:scale-95 duration-100 ${
                    isActive
                      ? 'bg-yellow-400 text-zinc-900 border-2 border-zinc-900 font-bold hover:translate-x-1'
                      : 'text-zinc-600 hover:bg-zinc-200 hover:translate-x-1'
                  }`}
                >
                  {link.icon}
                  <span className="font-medium uppercase tracking-wider text-xs">{link.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="px-4">
          <div className="border-t border-zinc-300 pt-4">
            <Link
              href="/"
              className="text-zinc-600 p-3 flex items-center gap-3 hover:bg-zinc-200 rounded-lg transition-transform active:scale-95"
            >
              <Home size={18} strokeWidth={2.5} />
              <span className="font-medium uppercase tracking-wider text-xs">Back to Shop</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface-container-high border-t-2 border-zinc-900 flex justify-around py-3 px-4">
        {navLinks.map(link => {
          const isActive = pathname === link.path;
          return (
            <Link key={link.path} href={link.path} className={`p-2 rounded-lg ${isActive ? 'bg-yellow-400 border-2 border-zinc-900' : 'text-zinc-600'}`}>
              {link.icon}
            </Link>
          );
        })}
        <Link href="/" className="p-2 rounded-lg text-zinc-600">
          <Home size={18} strokeWidth={2.5} />
        </Link>
      </div>

      {/* Main content */}
      <main className="flex-1 md:ml-64 min-h-screen bg-surface flex flex-col">
        <header className="flex justify-between items-center px-8 py-6 w-full sticky top-0 z-30 bg-surface/80 backdrop-blur-md">
          <div>
            <h1 className="text-3xl font-black italic text-zinc-900 tracking-tighter">ADMIN OVERVIEW</h1>
            <p className="text-on-surface-variant font-medium text-sm">Manage your inventory and orders.</p>
          </div>
        </header>
        <div className="px-8 pb-12 flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}
