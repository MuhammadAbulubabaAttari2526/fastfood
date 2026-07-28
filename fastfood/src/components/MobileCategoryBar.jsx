import React from "react";
import { CATS } from "../data/menu";

export default function MobileCategoryBar({ category, setCategory }) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-20 bg-stone-900 border-t border-stone-800 p-3 flex gap-2 overflow-x-auto">
      {CATS.map((c) => (
        <button
          key={c}
          onClick={() => setCategory(c)}
          className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${
            category === c ? "bg-red-600 text-white" : "bg-stone-800 text-stone-300"
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
