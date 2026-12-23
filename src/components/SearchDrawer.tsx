import { useEffect, useRef, useState } from "react";
import { Search, X, ChevronLeft, ChevronRight } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { useStore } from "../context/StoreContext";

const POPULAR_SEARCHES = ["PUFFER JACKET", "FLEECE", "SNEAKERS", "WINTER BOOTS", "BACKPACK"];

export default function SearchDrawer() {
  const {
    searchOpen,
    closeSearch,
    openProduct,
    openSignIn,
    setCategory,
    setQuery,
    closeLocation,
  } = useStore();

  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [searchOpen, closeSearch]);

  if (!searchOpen) return null;

  const trimmed = input.trim().toLowerCase();
  const matches = trimmed
    ? PRODUCTS.filter((p) => {
        const haystack = `${p.brand} ${p.title} ${p.category} ${p.note}`.toLowerCase();
        return haystack.includes(trimmed);
      })
    : PRODUCTS.slice(0, 8);

  const scrollCarousel = (direction: -1 | 1) => {
    scrollRef.current?.scrollBy({ left: direction * 260, behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    closeLocation();
    setCategory(null);
    setQuery(input.trim());
    closeSearch();
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  const goToAbout = () => {
    closeSearch();
    closeLocation();
    setCategory("About Us");
    setTimeout(() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }), 0);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40"
      onClick={closeSearch}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search MOTIVE"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[520px] bg-white h-full shadow-2xl border-l border-neutral-200 p-6 flex flex-col justify-between overflow-y-auto"
      >
        <div>
          {/* Top Search Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="h-11 border border-neutral-400 rounded-[4px] px-3.5 flex items-center justify-between gap-2.5 focus-within:border-neutral-900"
          >
            <Search size={18} strokeWidth={1.75} className="text-neutral-500 shrink-0" aria-hidden="true" />
            <input
              autoFocus
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search products or categories..."
              aria-label="Search products or categories"
              className="flex-1 min-w-0 text-[13px] text-neutral-900 placeholder:text-neutral-500 bg-transparent focus:outline-none"
            />
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="p-0.5 text-neutral-600 hover:text-black transition-colors shrink-0"
            >
              <X size={18} strokeWidth={1.75} />
            </button>
          </form>

          {/* Popular Searches */}
          <div className="mt-6">
            <h2 className="text-[13px] font-semibold text-neutral-900 mb-3">Popular searches</h2>
            <div className="flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setInput(term)}
                  className="border border-neutral-300 px-3 py-1.5 text-[11px] uppercase tracking-wider text-neutral-900 hover:border-black transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>

          {/* Live Results / You May Also Like Horizontal Carousel */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[13px] font-semibold text-neutral-900">
                {trimmed ? "Matching Results" : "You May Also Like"}
              </h2>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => scrollCarousel(-1)}
                  aria-label="Scroll left"
                  className="p-1 text-neutral-700 hover:text-black transition-colors"
                >
                  <ChevronLeft size={16} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(1)}
                  aria-label="Scroll right"
                  className="p-1 text-neutral-700 hover:text-black transition-colors"
                >
                  <ChevronRight size={16} strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {matches.length === 0 ? (
              <p className="text-[12px] text-neutral-500 py-4">
                No products match &ldquo;{input}&rdquo;. Try another search term.
              </p>
            ) : (
              <div
                ref={scrollRef}
                className="flex gap-3 overflow-x-auto pb-2 scroll-smooth"
              >
                {matches.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      closeSearch();
                      openProduct(p);
                    }}
                    className="w-28 shrink-0 text-left group"
                  >
                    <div className="w-28 h-28 bg-[#F4F4F5] flex items-center justify-center overflow-hidden">
                      {p.image ? (
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-contain p-2 transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <span className="text-[10px] text-neutral-400 text-center px-2">
                          Image coming soon
                        </span>
                      )}
                    </div>
                    <p className="text-[12px] font-medium text-neutral-900 leading-snug mt-2 line-clamp-2">
                      {p.title}
                    </p>
                    <p className="text-[11px] text-neutral-500 mt-0.5 truncate">{p.brand}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Quick Links */}
        <div className="border-t border-neutral-200 pt-4 mt-8 flex flex-col items-start space-y-2 text-[11px] font-medium uppercase tracking-wider text-neutral-600">
          <button
            type="button"
            onClick={() => {
              closeSearch();
              openSignIn();
            }}
            className="hover:text-black transition-colors"
          >
            MOTIVE PASS
          </button>
          <button type="button" onClick={goToAbout} className="hover:text-black transition-colors">
            SHIPPING &amp; RETURNS
          </button>
          <button type="button" onClick={goToAbout} className="hover:text-black transition-colors">
            SIZE CHART
          </button>
          <button type="button" onClick={goToAbout} className="hover:text-black transition-colors">
            HELP
          </button>
        </div>
      </div>
    </div>
  );
}
