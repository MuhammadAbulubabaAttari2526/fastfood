import React from "react";
import { Plus, Minus, Trash2 } from "lucide-react";

export default function CartLineItem({ item, onChangeQty, onRemove }) {
  return (
    <div className="flex items-center gap-3 border-b border-dashed border-stone-800 pb-3">
      <img src={item.img} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
      <div className="flex-1">
        <p className="font-semibold text-sm text-stone-100">{item.name}</p>
        <p className="text-xs text-stone-500">Rs. {item.price} × {item.qty}</p>
      </div>
      <div className="flex items-center gap-2 bg-stone-800 rounded-full px-2 py-1">
        <button onClick={() => onChangeQty(item.id, -1)} className="text-stone-300 hover:text-white">
          <Minus size={14} />
        </button>
        <span className="text-sm font-bold w-4 text-center">{item.qty}</span>
        <button onClick={() => onChangeQty(item.id, 1)} className="text-stone-300 hover:text-white">
          <Plus size={14} />
        </button>
      </div>
      <button onClick={() => onRemove(item.id)} className="text-stone-500 hover:text-red-500">
        <Trash2 size={16} />
      </button>
    </div>
  );
}
