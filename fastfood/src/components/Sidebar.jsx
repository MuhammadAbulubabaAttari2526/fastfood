import React from "react";

import Ratingfilter from "./rating";
import CatFilter from "./cat-filter";
import Pricefilter from "./pricefilter";

export default function Sidebar({
  category,
  setCategory,
  minRating,
  setMinRating,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  onReset,
}) {
  return (
    <aside className="hidden md:block w-56 shrink-0">
      <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4 sticky top-24 space-y-6">
    
       <CatFilter category={category} setCategory={setCategory} />

       <Ratingfilter min={minRating} set={setMinRating} />

       <Pricefilter minPrice={minPrice} setMinPrice={setMinPrice} maxPrice={maxPrice} setMaxPrice={setMaxPrice} />

        <button
          onClick={onReset}
          className="w-full text-xs font-semibold text-stone-400 hover:text-white border border-stone-700 rounded-lg py-2"
        >
          Reset Filters
        </button>
      </div>
    </aside>
  );
}
