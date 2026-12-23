import { useStore } from "../context/StoreContext";

export default function Hero() {
  const { setCategory, setQuery } = useStore();

  const pickCategory = (category: string) => {
    setQuery("");
    setCategory(category);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  const pickOuterwear = () => {
    setCategory(null);
    setQuery("Jacket");
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  const buttonClass =
    "border border-white/80 bg-black/40 hover:bg-white hover:text-black text-white text-[12px] font-medium px-6 py-2.5 rounded-none transition-colors whitespace-nowrap";

  return (
    <section className="relative w-full max-w-none h-[600px] lg:min-h-[82vh] lg:h-[82vh] bg-[#111111] text-white overflow-hidden">
      {/* Architectural zig-zag art, built from flat facets rather than a literal mountain silhouette */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
        <polygon points="0,60 0,38 22,20 38,32 55,12 70,24 88,10 100,22 100,60" fill="#222222" />
        <polygon points="0,60 0,48 18,40 34,46 52,36 68,42 84,34 100,40 100,60" fill="#1a1a1a" />
      </svg>
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative h-full w-full max-w-none flex flex-col items-center justify-end text-center pb-14 lg:pb-20 px-6 lg:px-12">
        <h1 className="text-[36px] lg:text-[54px] xl:text-[64px] font-bold tracking-tight text-white leading-tight">
          Find what moves you.
        </h1>
        <p className="text-[13px] lg:text-[15px] xl:text-[16px] text-neutral-300 max-w-md lg:max-w-xl mt-2.5 lg:mt-3.5 mb-6 lg:mb-8 leading-relaxed">
          Built for the street, the trail, and every rotation in between. Discover performance outerwear, footwear, and daily essentials.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button onClick={() => pickCategory("Footwear")} className={buttonClass}>
            Footwear
          </button>
          <button onClick={pickOuterwear} className={buttonClass}>
            Outerwear
          </button>
          <button onClick={() => pickCategory("Bags & Gear")} className={buttonClass}>
            Bags &amp; Gear
          </button>
        </div>
      </div>
    </section>
  );
}
