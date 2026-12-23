import type { Product } from "../types/product";
import ProductCard from "./ProductCard";

export function matchesFilter(p: Product, category: string | null): boolean {
  if (!category) return true;
  if (category === "Shop the Season") return !!p.isNew;
  if (category === "Kids'") return !!p.forKids || p.category === "Kids'";
  if (category === "Men's") return !p.forKids && p.category !== "Women's" && p.category !== "Kids'";
  if (category === "Women's") return !p.forKids && p.category !== "Men's" && p.category !== "Kids'";
  if (category === "Sale") return !!p.onSale;
  if (category === "Footwear" || category === "Bags & Gear") return p.category === category;
  return true;
}

export default function ProductGrid({ products, heading }: { products: Product[]; heading: string }) {
  return (
    <section id="shop" className="max-w-7xl mx-auto px-6 lg:px-10 py-14" style={{ scrollMarginTop: 140 }}>
      <h2 className="text-[22px] font-black tracking-tight mb-6">{heading}</h2>
      {products.length === 0 ? (
        <p className="text-neutral-500 text-sm">
          {heading === "Sale" ? "No sale picks right now — check back soon." : "No products match your search."}
        </p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  );
}
