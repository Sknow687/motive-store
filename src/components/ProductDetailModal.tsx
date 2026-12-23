import { useEffect } from "react";
import { X, Check } from "lucide-react";
import { useStore } from "../context/StoreContext";

export default function ProductDetailModal() {
  const { activeProduct, closeProduct, saved, toggleSaved } = useStore();

  useEffect(() => {
    if (!activeProduct) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && closeProduct();
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [activeProduct, closeProduct]);

  if (!activeProduct) return null;
  const p = activeProduct;
  const isSaved = saved.includes(p.id);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.6)" }}
      onClick={closeProduct}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={p.title}
        onClick={(e) => e.stopPropagation()}
        className="bg-white relative w-full max-w-4xl max-h-full overflow-y-auto grid md:grid-cols-2"
      >
        <button onClick={closeProduct} aria-label="Close" className="absolute top-3 right-3 z-10 p-2 bg-white shadow">
          <X size={20} />
        </button>

        {/* Side-by-side studio photos */}
        <div className="grid grid-cols-2 gap-px bg-neutral-200">
          {[0, 1].map((i) => (
            <div key={i} className="aspect-square bg-[#F4F4F5] flex items-center justify-center">
              {p.image ? (
                <img src={p.image} alt={`Illustration for ${p.title}`} className="w-full h-full object-contain p-6" />
              ) : (
                <span className="text-[11px] text-neutral-400">Studio photo {i + 1}</span>
              )}
            </div>
          ))}
        </div>

        <div className="p-8 flex flex-col gap-4">
          <p className="text-[12px] text-neutral-500">{p.brand}</p>
          <h2 className="text-[26px] font-black tracking-tight leading-tight">{p.title}</h2>
          <p className="text-sm text-neutral-600">{p.note}</p>
          <p className="text-sm font-semibold">Check Price on Amazon</p>

          {!!p.colorways?.length && (
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-neutral-500 mb-2">COLORWAY</p>
              <div className="flex gap-2">
                {p.colorways.map((c) => (
                  <span key={c} className="w-5 h-5" style={{ background: c, border: "1px solid #E5E5E5" }} />
                ))}
              </div>
            </div>
          )}

          {!!p.sizes?.length && (
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-neutral-500 mb-2">SIZE (reference only)</p>
              <div className="flex flex-wrap gap-2">
                {p.sizes.map((s) => (
                  <span key={s} className="border border-neutral-300 px-3 py-1.5 text-[12px]">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-col gap-2 mt-2">
            <a
              href={p.url}
              target="_blank"
              rel="nofollow sponsored noopener"
              className="bg-[#111111] hover:bg-black text-white text-center font-bold text-[13px] tracking-wide py-3.5"
            >
              Buy on Amazon ↗
            </a>
            <button
              onClick={() => toggleSaved(p.id)}
              aria-pressed={isSaved}
              className="border border-neutral-400 flex items-center justify-center gap-2 text-[13px] font-semibold py-3.5"
            >
              {isSaved && <Check size={15} />}
              {isSaved ? "Saved to Bag" : "Save to Bag"}
            </button>
          </div>
          <p className="text-[11px] text-neutral-400">As an Amazon Associate, MOTIVE earns from qualifying purchases.</p>
        </div>
      </div>
    </div>
  );
}
