

export default function Ratingfilter({min, set}) {
  

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-3">
        Rating
      </p>

      <div className="space-y-2">
        {[5, 4, 3, 2, 1].map((rating) => (
          <button
            key={rating}
            onClick={() => set(rating)}
            className={`w-full flex items-center justify-between px-4 py-2 rounded-lg border transition ${
              min === rating
                ? "bg-amber-400 text-white border-amber-400"
                : "bg-white text-stone-700 border-stone-200 hover:border-amber-400"
            }`}
          >
            <span className="flex items-center gap-1">
              <span className="text-amber-400">★</span>

              <span>
                {rating} Star
              </span>
            </span>

            {min === rating && (
              <span className="text-xs font-bold">✓</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}