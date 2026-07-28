import React, { useState } from "react";
import { ArrowLeft, Plus, Minus } from "lucide-react";
import Stars from "./Stars";

export default function DetailView({ item, onBack, onAddToCart }) {
  const [qty, setQty] = useState(1);

  return (
    <div className="max-w-3xl mx-auto px-5 py-6">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-stone-400 hover:text-white mb-4 text-sm font-semibold"
      >
        <ArrowLeft size={16} /> Back to Menu
      </button>
      <div className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden">
        <div className="h-72 overflow-hidden">
          <img src={item.img} alt={item.name} className="w-full h-full object-cover" />
        </div>
        <div className="p-6">
          <div className="flex items-start justify-between">
            <h2 className="text-2xl font-black text-stone-50">{item.name}</h2>
            <Stars value={item.rating} />
          </div>
          <p className="text-stone-400 mt-2">{item.desc}</p>
          <p className="text-2xl font-black text-amber-400 mt-4">Rs. {item.price}</p>

          <div className="flex items-center gap-4 mt-6">
            <div className="flex items-center gap-3 bg-stone-800 rounded-full px-4 py-2">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="text-stone-300 hover:text-white">
                <Minus size={16} />
              </button>
              <span className="font-bold w-6 text-center">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="text-stone-300 hover:text-white">
                <Plus size={16} />
              </button>
            </div>
            <button
              onClick={() => onAddToCart(item, qty)}
              className="flex-1 bg-red-600 hover:bg-red-500 text-white font-bold py-3 rounded-full transition-colors"
            >
              Add to Cart · Rs. {item.price * qty}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
