import { CATS } from "../data/menu";
   
   export default function Catfilter({category, setCategory}){
        return(      
    <div>
    <p className="text-xs font-bold uppercase tracking-widest text-stone-500 mb-3">Category</p>
    <div className="flex flex-col gap-1">
    {CATS.map((c) => (
        <button
        key={c}
        onClick={() => setCategory(c)}
        className={`text-left px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${
            category === c ? "bg-red-600 text-white" : "text-stone-300 hover:bg-stone-800"
        }`}
        >
        {c}
        </button>
    ))}
    </div>
    </div>
        )
    }