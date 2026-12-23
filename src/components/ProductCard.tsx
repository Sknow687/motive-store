import { Plus, Check } from "lucide-react";
import type { Product } from "../types/product";
import { useStore } from "../context/StoreContext";

export default function ProductCard({ product }: { product: Product }) {
  const { saved, toggleSaved, openProduct } = useStore();
  const isSaved = saved.includes(product.id);

  return (
    <article className="flex flex-col">
      <div className="relative group">
        <button
          onClick={() => openProduct(product)}
          aria-label={`View ${product.title}`}
          className="block w-full aspect-[3/4] bg-[#F4F4F5] overflow-hidden"
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.title}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[11px] text-neutral-400 transition-transform duration-500 ease-out group-hover:scale-110">
              Image coming soon
            </div>
          )}
        </button>
        <button
          onClick={() => toggleSaved(product.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${product.title} from bag` : `Save ${product.title} to bag`}
          className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center bg-white hover:bg-neutral-100 shadow"
        >
          {isSaved ? <Check size={16} /> : <Plus size={16} />}
        </button>
      </div>

      {!!product.colorways?.length && (
        <div className="flex gap-1.5 mt-3">
          {product.colorways.map((c) => (
            <span key={c} className="w-2.5 h-2.5 rounded-none" style={{ background: c, border: "1px solid #E5E5E5" }} />
          ))}
        </div>
      )}

      <button onClick={() => openProduct(product)} className="text-left mt-2">
        <p className="text-[12px] text-neutral-500">{product.brand}</p>
        <h3 className="text-[14px] font-medium text-neutral-900 leading-snug">{product.title}</h3>
        <p className="text-[12px] text-neutral-600 mt-1">Check Price on Amazon</p>
      </button>
    </article>
  );
}
