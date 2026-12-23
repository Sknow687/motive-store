import { getSeasonalAccent } from "../utils/seasonal";

export default function Hero() {
  const accent = getSeasonalAccent();

  const scrollToShop = () => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="relative bg-[#111111] text-white overflow-hidden" style={{ minHeight: "70vh" }}>
      {/* Architectural zig-zag art, built from flat facets rather than a literal mountain silhouette */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
        <polygon points="0,60 0,38 22,20 38,32 55,12 70,24 88,10 100,22 100,60" fill="#262626" />
        <polygon points="0,60 0,48 18,40 34,46 52,36 68,42 84,34 100,40 100,60" fill="#1a1a1a" />
      </svg>
      <div className="absolute inset-0 bg-black/40" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 py-20 lg:py-28 flex flex-col items-start gap-5">
        {accent && (
          <span
            className="text-[12px] font-bold tracking-wide px-3 py-1"
            style={{ background: accent.accentColor, color: accent.accentColor === "#F4F4F5" ? "#111111" : "#FFFFFF" }}
          >
            {accent.label.toUpperCase()}
          </span>
        )}
        <h1 className="font-black tracking-tight leading-[0.95]" style={{ fontSize: "clamp(2.5rem,8vw,6rem)" }}>
          FIND WHAT MOVES YOU.
        </h1>
        <p className="text-base lg:text-lg text-neutral-200 max-w-md">
          Handpicked sneakers, technical outerwear, and everyday essentials.
        </p>
        <button
          onClick={scrollToShop}
          className="bg-white text-[#111111] hover:bg-neutral-200 font-bold text-[13px] tracking-wide px-8 py-3.5 mt-2"
        >
          SHOP NOW
        </button>
      </div>
    </section>
  );
}
