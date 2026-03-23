"use client";
import Link from 'next/link';
import { Instagram, Twitter, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');

  return (
    <footer className="w-full mt-auto">
      {/* Join the Vault — Full Bleed Lime Block */}
      <section className="w-full bg-tertiary-fixed border-y-[8px] border-zinc-900 py-20 px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="lg:w-1/2">
            <h2 className="font-black text-6xl md:text-8xl uppercase leading-none tracking-tighter mb-4 italic text-zinc-900">
              JOIN THE <br /><span className="text-primary">VAULT</span>
            </h2>
            <p className="font-bold text-xl uppercase tracking-tighter max-w-lg text-zinc-900">
              DROP YOUR COMMS FREQUENCY BELOW TO RECEIVE THE WEEKLY TRANSMISSION.
            </p>
          </div>
          <div className="lg:w-1/2 w-full">
            <form
              className="flex flex-col md:flex-row gap-4"
              onSubmit={(e) => { e.preventDefault(); setEmail(''); }}
            >
              <input
                className="flex-grow bg-white border-[4px] border-zinc-900 p-6 rounded-2xl font-black text-xl focus:ring-4 focus:ring-primary focus:outline-none shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] placeholder:text-zinc-400 text-zinc-900"
                placeholder="ENTER_EMAIL_ADDR"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                className="bg-primary text-white border-[4px] border-zinc-900 px-12 py-6 rounded-2xl font-black text-2xl uppercase shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] hover:-translate-x-[2px] hover:-translate-y-[2px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                type="submit"
              >
                SYNC
              </button>
            </form>
            <p className="mt-6 font-bold text-sm uppercase opacity-70 text-zinc-900">
              By syncing, you agree to our data protocol and terminal access terms.
            </p>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <div className="w-full bg-primary border-t-8 border-zinc-900 p-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 font-black">

          {/* Brand Column */}
          <div className="hover:-rotate-1 transition-transform">
            <div className="text-4xl font-black text-zinc-900 mb-6 uppercase tracking-tighter">
              GEEK<span className="text-tertiary-fixed">VAULT</span>
            </div>
            <p className="text-zinc-900 font-bold uppercase leading-tight max-w-xs">
              © 2024 GEEKVAULT / THE ARCHIVE. NO REPLICANTS ALLOWED.
            </p>
            {/* Social Media Icons */}
            <div className="flex gap-4 mt-8">
              <a href="#" aria-label="Instagram" className="w-12 h-12 bg-zinc-900 flex items-center justify-center rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] hover:bg-secondary-container hover:text-zinc-900 transition-colors group">
                <Instagram size={20} className="text-tertiary-fixed group-hover:text-zinc-900" />
              </a>
              <a href="#" aria-label="Twitter" className="w-12 h-12 bg-zinc-900 flex items-center justify-center rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] hover:bg-secondary-container hover:text-zinc-900 transition-colors group">
                <Twitter size={20} className="text-tertiary-fixed group-hover:text-zinc-900" />
              </a>
              <a href="#" aria-label="Discord" className="w-12 h-12 bg-zinc-900 flex items-center justify-center rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.3)] hover:bg-secondary-container hover:text-zinc-900 transition-colors group">
                <MessageCircle size={20} className="text-tertiary-fixed group-hover:text-zinc-900" />
              </a>
            </div>
          </div>

          {/* Empty spacer for alignment on desktop */}
          <div className="hidden md:block" />

          {/* Navigation Links Column (right side) */}
          <div className="flex flex-col gap-4 font-black uppercase">
            <Link href="/" className="text-zinc-900 hover:bg-secondary-container hover:text-zinc-900 p-2 transition-colors inline-block w-fit">Home</Link>
            <Link href="/shop" className="text-zinc-900 hover:bg-secondary-container hover:text-zinc-900 p-2 transition-colors inline-block w-fit">Shop</Link>
            <Link href="/favorites" className="text-zinc-900 hover:bg-secondary-container hover:text-zinc-900 p-2 transition-colors inline-block w-fit">Favorites</Link>
            <Link href="/cart" className="text-zinc-900 hover:bg-secondary-container hover:text-zinc-900 p-2 transition-colors inline-block w-fit">Cart</Link>
            <Link href="/admin" className="text-zinc-900 underline decoration-4 decoration-secondary-container hover:bg-secondary-container p-2 transition-colors inline-block w-fit">Admin</Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t-2 border-zinc-900/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-bold text-sm uppercase opacity-70 text-zinc-900">EST. 2024 ARCHIVE PROTOCOL</span>
          <div className="flex gap-8 text-xs font-black uppercase text-zinc-900">
            <span>VER: 3.0.12</span>
            <span>ENC: AES-256</span>
            <span>STATUS: OPTIMAL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
