import React from "react";
import { ShoppingCart, Flame } from "lucide-react";

export default function Header({ cartCount, onLogoClick, onCartClick }) {
  return (
    <header className="sticky top-0 z-20 bg-stone-950/95 backdrop-blur border-b border-stone-800">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 cursor-pointer" onClick={onLogoClick}>
          <Flame className="text-amber-400" size={26} />
          <h1 className="text-2xl font-black uppercase tracking-tighter text-stone-50">
            Grub<span className="text-red-500">House</span>
          </h1>
        </div>
        <button
          onClick={onCartClick}
          className="relative flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold px-4 py-2 rounded-full transition-colors"
        >
          <ShoppingCart size={18} />
          <span className="text-sm">Order</span>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
