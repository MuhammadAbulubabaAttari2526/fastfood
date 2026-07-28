import React from "react";
import { Flame } from "lucide-react";
import Stars from "./Stars";

export default function ProductCard({ item, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-stone-900 border border-stone-800 rounded-2xl overflow-hidden flex flex-col hover:border-amber-400/50 transition-colors cursor-pointer group"
    >
      <div className="h-40 overflow-hidden relative">
        <img
          src={item.img}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {item.spicy && (
          <span className="absolute top-2 right-2 flex items-center gap-1 text-xs font-bold text-white bg-red-600/90 px-2 py-0.5 rounded-full">
            <Flame size={12} /> Spicy
          </span>
        )}
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-stone-50 leading-tight">{item.name}</h3>
        <p className="text-sm text-stone-400 mt-1 flex-1 line-clamp-2">{item.desc}</p>
        <div className="flex items-center justify-between mt-3">
          <Stars value={item.rating} />
          <span className="font-black text-amber-400">Rs. {item.price}</span>
        </div>
      </div>
    </div>
  );
}
