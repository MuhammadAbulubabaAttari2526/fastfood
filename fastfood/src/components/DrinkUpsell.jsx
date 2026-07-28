import React from "react";
import { Plus } from "lucide-react";
import { DRINKS } from "../data/menu";

export default function DrinkUpsell({ onAddDrink }) {
  return (
    <div className="mt-5">
      <p className="text-sm font-bold text-stone-300 mb-3">Thirsty? Add a cold drink</p>
      <div className="grid grid-cols-2 gap-3">
        {DRINKS.map((drink) => (
          <div key={drink.id} className="bg-stone-900 border border-stone-800 rounded-xl p-3 flex items-center gap-3">
            <img src={drink.img} alt={drink.name} className="w-12 h-12 rounded-lg object-cover" />
            <div className="flex-1">
              <p className="text-xs font-semibold text-stone-100 leading-tight">{drink.name}</p>
              <p className="text-xs text-amber-400 font-bold">Rs. {drink.price}</p>
            </div>
            <button
              onClick={() => onAddDrink(drink)}
              className="text-stone-300 hover:text-amber-400 bg-stone-800 rounded-full p-1.5"
            >
              <Plus size={14} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
