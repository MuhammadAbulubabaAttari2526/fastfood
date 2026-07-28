import React from "react";
import { Star } from "lucide-react";

export default function Stars({ value }) {
  return (
    <span className="flex items-center gap-1 text-amber-400">
      <Star size={14} fill="currentColor" strokeWidth={0} />
      <span className="text-xs font-bold text-stone-200">{value.toFixed(1)}</span>
    </span>
  );
}
