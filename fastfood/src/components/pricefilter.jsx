export default function Pricefilter({minPrice, setMinPrice, maxPrice, setMaxPrice}){
    return(
        <div>
        <p className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-3">
          Price: <span className="text-amber-400">Rs.{minPrice} – Rs.{maxPrice}</span>
        </p>
        <label className="text-xs text-stone-500">Min</label>
        <input
          type="range"
          min="0"
          max="1000"
          step="10"
          value={minPrice}
          onChange={(e) => setMinPrice(Math.min(parseInt(e.target.value), maxPrice))}
          className="w-full accent-red-500 mb-2"
        />
        <label className="text-xs text-stone-500">Max</label>
        <input
          type="range"
          min="0"
          max="1000"
          step="10"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Math.max(parseInt(e.target.value), minPrice))}
          className="w-full accent-red-500"
        />
      </div>
    )
}