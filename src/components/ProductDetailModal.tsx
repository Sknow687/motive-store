import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Heart } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { useStore } from "../context/StoreContext";
import type { Category, Product } from "../types/product";

interface ColorOption {
  name: string;
  hex: string;
}

const COLOR_MAP: Record<Category, ColorOption[]> = {
  Outerwear: [
    { name: "Obsidian Black", hex: "#111111" },
    { name: "Olive Slate", hex: "#4A543E" },
    { name: "Storm Charcoal", hex: "#374151" },
    { name: "Stone Gray", hex: "#9CA3AF" },
  ],
  Fleece: [
    { name: "Washed Charcoal", hex: "#27272A" },
    { name: "Heather Ash", hex: "#6B7280" },
    { name: "Timber Brown", hex: "#5C4B3B" },
    { name: "Deep Pine", hex: "#1E4D3B" },
  ],
  "Winter Boots": [
    { name: "Jet Black", hex: "#1C1917" },
    { name: "Basalt Stone", hex: "#78716C" },
    { name: "Earth Umber", hex: "#44403C" },
  ],
  "Bags & Gear": [
    { name: "Matte Black", hex: "#111111" },
    { name: "Graphite", hex: "#3F3F46" },
    { name: "Forest Green", hex: "#1E4D3B" },
  ],
  Footwear: [
    { name: "Chalk White", hex: "#FFFFFF" },
    { name: "Core Black", hex: "#111111" },
    { name: "Neutral Silver", hex: "#9CA3AF" },
    { name: "Sandstone", hex: "#B6A898" },
  ],
  "Men's": [
    { name: "Obsidian Black", hex: "#111111" },
    { name: "Slate Gray", hex: "#4B5563" },
  ],
  "Women's": [
    { name: "Obsidian Black", hex: "#111111" },
    { name: "Warm Stone", hex: "#A8A29E" },
  ],
  "Kids'": [
    { name: "Core Black", hex: "#111111" },
    { name: "Alpine Pine", hex: "#1E4D3B" },
  ],
};

function subcategoryLabel(p: Product): string {
  if (p.forKids) return "KIDS'";
  switch (p.category) {
    case "Footwear":
      return "SNEAKERS";
    case "Outerwear":
      return "JACKETS";
    case "Fleece":
      return "MIDLAYERS";
    case "Winter Boots":
      return "BOOTS";
    case "Bags & Gear":
      return "PACKS & GEAR";
    default:
      return p.category.toUpperCase();
  }
}

function getSizesForProduct(p: Product): string[] {
  if (p.sizes?.length) return p.sizes;
  if (p.category === "Footwear" || p.category === "Winter Boots") {
    return ["7", "8", "9", "10", "11", "12"];
  }
  return ["XS", "S", "M", "L", "XL", "XXL"];
}

function getColorOptions(p: Product): ColorOption[] {
  if (p.colorways?.length) {
    return p.colorways.map((hex, i) => ({ name: `Colorway ${i + 1}`, hex }));
  }
  return COLOR_MAP[p.category] ?? COLOR_MAP.Footwear;
}

const PHOTO_VIEWS = [
  { label: "Front studio view", className: "object-cover object-center" },
  { label: "Close-up detail view", className: "object-cover object-center scale-125" },
  { label: "Upper profile view", className: "object-cover object-top scale-110" },
  { label: "Lower detail view", className: "object-cover object-bottom scale-110" },
];

export default function ProductDetailModal() {
  const { activeProduct, openProduct, closeProduct, saved, toggleSaved } = useStore();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [photoIdx, setPhotoIdx] = useState(0);

  const productId = activeProduct?.id ?? null;

  useEffect(() => {
    if (!productId) return;
    setSelectedColorIdx(0);
    setSelectedSize("");
    setPhotoIdx(0);
    window.scrollTo({ top: 0 });
  }, [productId]);

  useEffect(() => {
    if (!activeProduct) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProduct();
    };
    window.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("keydown", esc);
    };
  }, [activeProduct, closeProduct]);

  const pairsWellWith = useMemo(() => {
    if (!activeProduct) return [];
    const others = PRODUCTS.filter(
      (item) => item.id !== activeProduct.id && item.category !== activeProduct.category && !item.forKids === !activeProduct.forKids
    );
    const seen = new Set<Category>();
    const picked: Product[] = [];
    for (const item of others) {
      if (!seen.has(item.category)) {
        seen.add(item.category);
        picked.push(item);
      }
      if (picked.length === 3) break;
    }
    if (picked.length < 3) {
      for (const item of PRODUCTS) {
        if (item.id !== activeProduct.id && !picked.some((x) => x.id === item.id)) {
          picked.push(item);
        }
        if (picked.length === 3) break;
      }
    }
    return picked;
  }, [activeProduct]);

  if (!activeProduct) return null;

  const p = activeProduct;
  const isSaved = saved.includes(p.id);
  const colors = getColorOptions(p);
  const activeColor = colors[selectedColorIdx] ?? colors[0];
  const sizes = getSizesForProduct(p);
  const isFootwear = p.category === "Footwear" || p.category === "Winter Boots";
  const viewA = PHOTO_VIEWS[photoIdx % PHOTO_VIEWS.length];
  const viewB = PHOTO_VIEWS[(photoIdx + 1) % PHOTO_VIEWS.length];

  const prevPhoto = () => setPhotoIdx((i) => (i - 1 + PHOTO_VIEWS.length) % PHOTO_VIEWS.length);
  const nextPhoto = () => setPhotoIdx((i) => (i + 1) % PHOTO_VIEWS.length);

  return (
    <main aria-label={p.title} className="w-full bg-white">
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-neutral-200 px-6 lg:px-10 h-12 flex items-center gap-2">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-wider text-neutral-500 min-w-0">
          <button
            type="button"
            onClick={closeProduct}
            className="flex items-center gap-1.5 text-neutral-800 hover:text-black font-semibold whitespace-nowrap shrink-0 transition-colors"
          >
            <ArrowLeft size={14} strokeWidth={1.75} aria-hidden="true" />
            Back to Shop
          </button>
          <span aria-hidden="true" className="text-neutral-300 shrink-0">
            ·
          </span>
          <span className="truncate">
            {p.category.toUpperCase()} / {subcategoryLabel(p)} /{" "}
            <span className="text-neutral-900 font-medium">{p.title.toUpperCase()}</span>
          </span>
        </div>
      </div>

      {/* Main 3-Column Layout: 65% Photos (2 side-by-side panels) / 35% Sticky Buy Column */}
      <div className="w-full max-w-none flex flex-col lg:flex-row">
        {/* Left & Center (65% width — 2 Large Side-by-Side #F4F4F5 Studio Photo Panels) */}
        <div className="w-full lg:w-[65%] p-4 sm:p-6 lg:p-8 lg:pr-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4 relative">
            {/* Photo Panel 1 */}
            <div className="relative aspect-[3/4] bg-[#F4F4F5] rounded-none overflow-hidden">
              {p.image ? (
                <img
                  src={p.image}
                  alt={`${p.title} — ${viewA.label}`}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full transition-transform duration-500 ease-out ${viewA.className}`}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[12px] text-neutral-400">
                  Studio photo 1
                </div>
              )}

              {p.isNew && (
                <span className="absolute top-3 right-3 bg-white text-[#111111] text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-none pointer-events-none">
                  TOP SELLER
                </span>
              )}

              {/* Bottom-left < > Photo Arrows */}
              <div className="absolute bottom-3 left-3 flex items-center gap-1">
                <button
                  type="button"
                  onClick={prevPhoto}
                  aria-label="Previous photo view"
                  className="w-9 h-9 bg-white/95 hover:bg-white border border-neutral-200 flex items-center justify-center rounded-none text-[#111111] transition-colors"
                >
                  <ChevronLeft size={16} strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={nextPhoto}
                  aria-label="Next photo view"
                  className="w-9 h-9 bg-white/95 hover:bg-white border border-neutral-200 flex items-center justify-center rounded-none text-[#111111] transition-colors"
                >
                  <ChevronRight size={16} strokeWidth={1.75} />
                </button>
              </div>
            </div>

            {/* Photo Panel 2 */}
            <div className="relative aspect-[3/4] bg-[#F4F4F5] rounded-none overflow-hidden">
              {p.image ? (
                <img
                  src={p.image}
                  alt={`${p.title} — ${viewB.label}`}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full transition-transform duration-500 ease-out ${viewB.className}`}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[12px] text-neutral-400">
                  Studio photo 2
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Buy Column (35% width — Sticky Clean White Panel) */}
        <aside className="w-full lg:w-[35%] lg:sticky lg:top-[168px] lg:self-start px-6 sm:px-8 lg:px-10 py-6 lg:py-8 bg-white">
          <p className="text-[12px] text-neutral-500 font-medium">{p.brand}</p>
          <h1 className="text-[24px] font-bold text-neutral-900 leading-tight mt-1">
            {p.title}
          </h1>
          <p className="text-[15px] font-semibold text-neutral-900 mt-2">
            Check Price on Amazon
          </p>
          <p className="text-[13px] text-neutral-600 mt-3 leading-relaxed">
            {p.note}
          </p>

          {/* Color Selector */}
          <div className="mt-6">
            <p className="text-[12px] text-neutral-900 mb-2.5">
              <span className="font-semibold">Color :</span>{" "}
              <span className="text-neutral-600">{activeColor.name}</span>
            </p>
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Color options">
              {colors.map((color, idx) => {
                const isSelected = idx === selectedColorIdx;
                return (
                  <button
                    key={color.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(idx)}
                    aria-label={`Color ${color.name}`}
                    aria-pressed={isSelected}
                    className={`w-6 h-6 rounded-none transition-colors ${
                      isSelected
                        ? "border-2 border-[#111111] ring-1 ring-inset ring-white"
                        : "border border-neutral-300 hover:border-neutral-600"
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Size Reference Grid */}
          <div className="mt-6">
            <div className="flex items-center justify-between mb-2.5">
              <p className="text-[12px] text-neutral-900">
                <span className="font-semibold">Size :</span>{" "}
                <span className="text-neutral-600">
                  {selectedSize || (isFootwear ? "Select US size (reference)" : "Select size (reference)")}
                </span>
              </p>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2" role="group" aria-label="Size reference grid">
              {sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(isSelected ? "" : size)}
                    aria-pressed={isSelected}
                    className={`h-10 rounded-none border text-[12px] font-medium transition-colors ${
                      isSelected
                        ? "bg-[#1C1C1C] border-[#1C1C1C] text-white"
                        : "bg-white border-neutral-300 text-neutral-900 hover:border-[#111111]"
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-neutral-500 mt-2">
              Reference only — confirm final sizing and availability on Amazon.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex flex-col gap-3">
            <a
              href={p.url}
              target="_blank"
              rel="nofollow sponsored noopener"
              className="h-12 w-full bg-[#1C1C1C] hover:bg-black text-white text-[14px] font-semibold rounded-[4px] flex items-center justify-center gap-1.5 transition-colors"
            >
              Buy on Amazon <span aria-hidden="true">↗</span>
            </a>
            <button
              type="button"
              onClick={() => toggleSaved(p.id)}
              aria-pressed={isSaved}
              className="h-12 w-full bg-white border border-neutral-400 hover:border-[#111111] text-neutral-900 text-[14px] font-semibold rounded-[4px] flex items-center justify-center gap-2 transition-colors"
            >
              <Heart
                size={16}
                strokeWidth={1.75}
                className={isSaved ? "fill-[#111111] text-[#111111]" : "text-neutral-900"}
                aria-hidden="true"
              />
              {isSaved ? "Saved to Bag" : "Save to Bag"}
            </button>
          </div>

          {/* Amazon Associates Disclosure */}
          <p className="text-[11px] text-neutral-500 mt-4 leading-relaxed">
            As an Amazon Associate, MOTIVE earns from qualifying purchases.
          </p>

          {/* Pairs well with Mini Product Row */}
          {pairsWellWith.length > 0 && (
            <div className="mt-8 pt-6 border-t border-neutral-200">
              <h2 className="text-[13px] font-bold text-neutral-900 mb-3">Pairs well with</h2>
              <div className="grid grid-cols-3 gap-3">
                {pairsWellWith.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openProduct(item)}
                    className="text-left group"
                  >
                    <div className="aspect-[3/4] bg-[#F4F4F5] rounded-none overflow-hidden">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      )}
                    </div>
                    <p className="text-[10px] text-neutral-500 mt-1.5 truncate">{item.brand}</p>
                    <p className="text-[11px] font-semibold text-neutral-900 leading-snug line-clamp-2">
                      {item.title}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
