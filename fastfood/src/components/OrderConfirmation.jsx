import React from "react";
import { Check } from "lucide-react";

export default function OrderConfirmation({ onBackToMenu }) {
  return (
    <div className="bg-stone-900 border border-stone-800 rounded-2xl p-8 text-center">
      <div className="w-14 h-14 rounded-full bg-green-600 flex items-center justify-center mx-auto mb-4">
        <Check size={28} className="text-white" />
      </div>
      <p className="text-xl font-black text-stone-50">Order Placed!</p>
      <p className="text-stone-400 mt-1 text-sm">Your food is on its way. Bon appétit!</p>
      <button
        onClick={onBackToMenu}
        className="mt-6 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold px-6 py-2.5 rounded-full"
      >
        Back to Menu
      </button>
    </div>
  );
}
