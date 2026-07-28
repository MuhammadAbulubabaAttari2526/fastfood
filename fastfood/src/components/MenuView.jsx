import React from "react";
import Sidebar from "./Sidebar";
import MobileCategoryBar from "./MobileCategoryBar";
import ProductCard from "./ProductCard";

export default function MenuView({
  filtered,
  category,
  setCategory,
  minRating,
  setMinRating,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  onReset,
  onSelectItem,
}) {
  return (
    <div className="max-w-6xl mx-auto px-5 py-6 flex gap-6">
      <Sidebar
        category={category}
        setCategory={setCategory}
        minRating={minRating}
        setMinRating={setMinRating}
        minPrice={minPrice}
        setMinPrice={setMinPrice}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        onReset={onReset}
      />

      <MobileCategoryBar category={category} setCategory={setCategory} />

      <main className="flex-1 pb-20 md:pb-0">
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-stone-500">
            <p className="text-lg font-semibold">No items match these filters.</p>
            <p className="text-sm mt-1">Try widening your rating or price range.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((item) => (
              <ProductCard key={item.id} item={item} onClick={() => onSelectItem(item)} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
