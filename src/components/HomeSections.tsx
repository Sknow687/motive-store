import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Check } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { useStore } from "../context/StoreContext";
import type { Product } from "../types/product";

import giftGuidesImg from "../assets/images/gift_guides_card_1798033057622.jpg";
import exploreCatalogImg from "../assets/images/explore_catalog_card_1798033058672.jpg";
import archiveCollabImg from "../assets/images/archive_collab_banner_1798033059309.jpg";
import winterJacketsImg from "../assets/images/winter_jackets_tile_1798033059201.jpg";
import winterBootsImg from "../assets/images/winter_boots_tile_1798033060290.jpg";
import dailyRotationImg from "../assets/images/daily_rotation_banner_1798033060176.jpg";

type TabKey = "Women's" | "Men's" | "Kids'";
const TABS: TabKey[] = ["Women's", "Men's", "Kids'"];

function CarouselCard({
  product,
  showTopSeller = false,
  widthClass = "w-[46vw] sm:w-[30vw] lg:w-[calc((100%-80px)/6)]",
}: {
  product: Product;
  showTopSeller?: boolean;
  widthClass?: string;
}) {
  const { saved, toggleSaved, openProduct } = useStore();
  const isSaved = saved.includes(product.id);

  return (
    <article className={`${widthClass} shrink-0 flex flex-col snap-start`}>
      <div className="relative group">
        <button
          onClick={() => openProduct(product)}
          aria-label={`View ${product.title}`}
          className="block w-full aspect-[3/4] bg-[#F4F4F5] rounded-none overflow-hidden"
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain p-4 transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 px-3 text-center transition-transform duration-500 ease-out group-hover:scale-105">
              <span className="text-[10px] font-bold tracking-widest uppercase text-neutral-400">
                {product.brand}
              </span>
              <span className="text-[11px] text-neutral-400">Image coming soon</span>
            </div>
          )}
        </button>

        {showTopSeller && (
          <span className="absolute top-2 left-2 bg-white text-[#111111] text-[9px] font-bold tracking-wider uppercase px-1.5 py-0.5 rounded-none pointer-events-none">
            TOP SELLER
          </span>
        )}

        <button
          onClick={() => toggleSaved(product.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${product.title} from bag` : `Save ${product.title} to bag`}
          className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center bg-white hover:bg-neutral-100 rounded-none border border-neutral-200 transition-colors"
        >
          {isSaved ? <Check size={14} strokeWidth={2} /> : <Plus size={14} strokeWidth={2} />}
        </button>
      </div>

      {!!product.colorways?.length && (
        <div className="flex gap-1.5 mt-2.5">
          {product.colorways.map((c) => (
            <span
              key={c}
              className="w-2.5 h-2.5 rounded-none"
              style={{ background: c, border: "1px solid #E5E5E5" }}
            />
          ))}
        </div>
      )}

      <button onClick={() => openProduct(product)} className="text-left mt-2">
        <p className="text-[11px] text-neutral-500">{product.brand}</p>
        <h3 className="text-[13px] font-bold text-[#111111] leading-snug line-clamp-2">
          {product.title}
        </h3>
      </button>
    </article>
  );
}

export default function HomeSections() {
  const { setCategory, setQuery } = useStore();
  const [activeTab, setActiveTab] = useState<TabKey>("Women's");
  const [page, setPage] = useState(1);

  const topCarouselRef = useRef<HTMLDivElement>(null);
  const holidayCarouselRef = useRef<HTMLDivElement>(null);

  const totalPages = 4;

  const getTabProducts = (tab: TabKey): Product[] => {
    if (tab === "Kids'") return PRODUCTS.filter((p) => !!p.forKids);
    const adult = PRODUCTS.filter((p) => !p.forKids);
    if (tab === "Women's") {
      // Surface outerwear & footwear rotation first for Women's tab
      return [...adult].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
    }
    return adult;
  };

  const tabProducts = getTabProducts(activeTab);
  const holidayFavorites = [
    ...PRODUCTS.filter((p) => p.isNew),
    ...PRODUCTS.filter((p) => !p.isNew).slice(0, 6),
  ];

  const jumpToCategory = (category: string) => {
    setQuery("");
    setCategory(category);
    setTimeout(() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }), 0);
  };

  const jumpToQuery = (q: string) => {
    setCategory(null);
    setQuery(q);
    setTimeout(() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }), 0);
  };

  const scrollTopByPage = (dir: -1 | 1) => {
    const el = topCarouselRef.current;
    if (!el) return;
    const next = Math.min(totalPages, Math.max(1, page + dir));
    setPage(next);
    el.scrollBy({ left: dir * Math.max(320, el.clientWidth * 0.75), behavior: "smooth" });
  };

  const handleTopScroll = () => {
    const el = topCarouselRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setPage(1);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    setPage(Math.min(totalPages, Math.max(1, Math.round(ratio * (totalPages - 1)) + 1)));
  };

  const scrollHoliday = (dir: -1 | 1) => {
    const el = holidayCarouselRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(320, el.clientWidth * 0.75), behavior: "smooth" });
  };

  return (
    <div id="shop" className="bg-white" style={{ scrollMarginTop: 140 }}>
      {/* 1. Tabbed Horizontal Product Carousel */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12 lg:py-14">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured collections">
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTab(tab);
                    setPage(1);
                    topCarouselRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                  }}
                  className={`px-5 py-2.5 text-[12px] font-semibold rounded-none transition-colors whitespace-nowrap ${
                    isActive
                      ? "bg-[#1C1C1C] text-white"
                      : "bg-[#F4F4F5] text-[#111111] hover:bg-neutral-200"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="hidden sm:flex items-center gap-1">
            <button
              onClick={() => scrollTopByPage(-1)}
              aria-label="Previous products"
              className="w-8 h-8 border border-neutral-200 hover:border-[#111111] flex items-center justify-center rounded-none transition-colors"
            >
              <ChevronLeft size={16} strokeWidth={1.75} />
            </button>
            <button
              onClick={() => scrollTopByPage(1)}
              aria-label="Next products"
              className="w-8 h-8 border border-neutral-200 hover:border-[#111111] flex items-center justify-center rounded-none transition-colors"
            >
              <ChevronRight size={16} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div
          ref={topCarouselRef}
          onScroll={handleTopScroll}
          className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
        >
          {tabProducts.map((p, idx) => (
            <CarouselCard key={p.id} product={p} showTopSeller={idx < 4 || !!p.isNew} />
          ))}
        </div>

        {/* Clean pagination dots + 1 / 4 counter */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pNum = idx + 1;
              return (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => {
                    setPage(pNum);
                    const el = topCarouselRef.current;
                    if (!el) return;
                    const maxScroll = el.scrollWidth - el.clientWidth;
                    el.scrollTo({ left: (idx / (totalPages - 1)) * maxScroll, behavior: "smooth" });
                  }}
                  aria-label={`Go to page ${pNum}`}
                  className={`h-1.5 rounded-none transition-colors ${
                    page === pNum ? "w-5 bg-[#111111]" : "w-1.5 bg-neutral-300"
                  }`}
                />
              );
            })}
          </div>
          <span className="bg-[#F4F4F5] text-[#111111] text-[11px] font-semibold tabular-nums px-2.5 py-0.5 rounded-none">
            {page} / {totalPages}
          </span>
        </div>
      </section>

      {/* 2. Olive-Slate Gift & Catalog Split Banner */}
      <section className="w-full bg-[#4A543E] rounded-none py-10 lg:py-14 px-6 lg:px-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-[26px] lg:text-[34px] font-bold text-white tracking-tight text-center mb-8">
            Too late to ship? Not too late to gift.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative aspect-square rounded-none overflow-hidden group bg-[#2F3628]">
              <img
                src={giftGuidesImg}
                alt="Curated winter streetwear gift essentials flat lay"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                <button
                  onClick={() => jumpToCategory("Shop the Season")}
                  className="bg-white hover:bg-neutral-100 text-[#111111] text-[12px] font-bold tracking-wide px-7 py-3 rounded-none transition-colors"
                >
                  Shop Gift Guides
                </button>
              </div>
            </div>

            <div className="relative aspect-square rounded-none overflow-hidden group bg-[#2F3628]">
              <img
                src={exploreCatalogImg}
                alt="Minimalist architectural showroom rack of outerwear and backpacks"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                <button
                  onClick={() => jumpToCategory("Shop All")}
                  className="bg-white hover:bg-neutral-100 text-[#111111] text-[12px] font-bold tracking-wide px-7 py-3 rounded-none transition-colors"
                >
                  Explore Catalog
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Bleed Dark Editorial Collaboration Banner */}
      <section className="relative w-full h-[520px] rounded-none overflow-hidden bg-[#182028]">
        <img
          src={archiveCollabImg}
          alt="Solitary figure in matte black down puffer jacket overlooking misty coastal basalt cliffs"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
        <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-12 pb-12 lg:pb-14 flex flex-col justify-end items-start">
          <p className="text-[18px] lg:text-[22px] font-black tracking-[0.14em] uppercase text-white">
            MOTIVE // ARCHIVE
          </p>
          <p className="text-[14px] lg:text-[15px] text-neutral-200 max-w-md mt-3 mb-6 leading-relaxed">
            Cold weather comfort. Contouring silhouettes. This limited rotation brings back the heat at every turn.
          </p>
          <button
            onClick={() => jumpToCategory("Shop the Season")}
            className="border border-white/90 bg-black/30 hover:bg-white hover:text-[#111111] text-white text-[12px] font-semibold tracking-wide px-6 py-3 rounded-none transition-colors"
          >
            Shop the Limited Collection
          </button>
        </div>
      </section>

      {/* 4. 3-Column Category Feature Strip */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <h2 className="text-[24px] lg:text-[28px] font-black tracking-tight text-[#111111] mb-6">
          Winter favorites that get them outside.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Tile 1: Jackets */}
          <div className="relative aspect-[4/5] rounded-none overflow-hidden group bg-[#242B27]">
            <img
              src={winterJacketsImg}
              alt="Insulated winter shell jacket against misty alpine cliffs"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-6 flex justify-center">
              <button
                onClick={() => jumpToQuery("Jacket")}
                className="bg-black/65 backdrop-blur-sm hover:bg-white hover:text-[#111111] border border-white/40 text-white text-[12px] font-semibold tracking-wide px-7 py-2.5 rounded-none transition-colors"
              >
                Jackets
              </button>
            </div>
          </div>

          {/* Tile 2: Snow (architectural contour visual) */}
          <div className="relative aspect-[4/5] rounded-none overflow-hidden group bg-gradient-to-b from-[#2B3742] via-[#3E4F5C] to-[#1A232B]">
            <svg
              className="absolute inset-0 w-full h-full opacity-35 transition-transform duration-700 ease-out group-hover:scale-105"
              viewBox="0 0 400 500"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              <g fill="none" stroke="#E2E8F0" strokeWidth="1.2">
                <path d="M-20,120 C80,60 160,150 260,90 C320,55 370,110 420,80" />
                <path d="M-20,175 C90,115 170,210 275,145 C330,110 380,165 420,135" />
                <path d="M-20,235 C75,180 185,270 285,205 C340,170 380,225 420,195" />
                <path d="M-20,295 C95,240 190,325 290,265 C345,230 385,285 420,255" />
                <path d="M-20,355 C85,305 180,385 280,330 C340,295 385,345 420,320" />
                <path d="M-20,415 C100,370 195,445 300,390 C350,360 390,410 420,385" />
              </g>
            </svg>
            <div className="absolute inset-x-0 top-10 px-6 text-center">
              <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-neutral-300">
                Sub-Zero Layers
              </p>
              <p className="text-[28px] font-black tracking-tight text-white mt-2">
                Alpine Ready
              </p>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-6 flex justify-center">
              <button
                onClick={() => jumpToQuery("The North Face")}
                className="bg-black/65 backdrop-blur-sm hover:bg-white hover:text-[#111111] border border-white/40 text-white text-[12px] font-semibold tracking-wide px-7 py-2.5 rounded-none transition-colors"
              >
                Snow
              </button>
            </div>
          </div>

          {/* Tile 3: Boots */}
          <div className="relative aspect-[4/5] rounded-none overflow-hidden group bg-[#1D2022]">
            <img
              src={winterBootsImg}
              alt="Matte black and stone gray winter boots on frosted basalt stone"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-6 flex justify-center">
              <button
                onClick={() => jumpToCategory("Footwear")}
                className="bg-black/65 backdrop-blur-sm hover:bg-white hover:text-[#111111] border border-white/40 text-white text-[12px] font-semibold tracking-wide px-7 py-2.5 rounded-none transition-colors"
              >
                Boots
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5a. Full-Bleed Warm Earth-Tone Lifestyle Banner */}
      <section className="relative w-full h-[460px] lg:h-[520px] rounded-none overflow-hidden bg-[#5C4B3B]">
        <img
          src={dailyRotationImg}
          alt="Figure walking across sunlit warm-concrete urban plaza wearing earth-tone fleece and sneakers"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
        <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-12 pb-12 lg:pb-14 flex flex-col justify-end items-start">
          <h2 className="text-[32px] lg:text-[42px] font-bold tracking-tight text-white leading-tight max-w-md">
            Elevate your daily rotation.
          </h2>
          <button
            onClick={() => jumpToCategory("Shop All")}
            className="mt-5 border border-white/90 bg-black/30 hover:bg-white hover:text-[#111111] text-white text-[12px] font-semibold tracking-wide px-6 py-3 rounded-none transition-colors"
          >
            Shop the Collection
          </button>
        </div>
      </section>

      {/* 5b. Second Horizontal Product Carousel: Holiday Favorites */}
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="flex items-center justify-between gap-4 mb-6">
          <h2 className="text-[22px] lg:text-[26px] font-black tracking-tight text-[#111111]">
            Holiday Favorites
          </h2>
          <div className="flex items-center gap-1">
            <button
              onClick={() => scrollHoliday(-1)}
              aria-label="Previous holiday favorites"
              className="w-8 h-8 border border-neutral-200 hover:border-[#111111] flex items-center justify-center rounded-none transition-colors"
            >
              <ChevronLeft size={16} strokeWidth={1.75} />
            </button>
            <button
              onClick={() => scrollHoliday(1)}
              aria-label="Next holiday favorites"
              className="w-8 h-8 border border-neutral-200 hover:border-[#111111] flex items-center justify-center rounded-none transition-colors"
            >
              <ChevronRight size={16} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div
          ref={holidayCarouselRef}
          className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth"
        >
          {holidayFavorites.map((p) => (
            <CarouselCard key={p.id} product={p} showTopSeller={!!p.isNew} />
          ))}
        </div>
      </section>

      {/* 5c. Deep Forest-Green Curated Essentials Banner */}
      <section className="w-full bg-[#1E4D3B] text-white py-12 lg:py-14 px-6 lg:px-10 rounded-none">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-[24px] lg:text-[32px] font-bold tracking-tight text-white">
            Gear up for the season. Curated essentials via Amazon.
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <button
              onClick={() => jumpToQuery("The North Face")}
              className="bg-white text-[#111111] hover:bg-neutral-200 text-[12px] font-bold tracking-wide px-6 py-3 rounded-none transition-colors"
            >
              Shop Outerwear
            </button>
            <button
              onClick={() => jumpToCategory("Footwear")}
              className="bg-white text-[#111111] hover:bg-neutral-200 text-[12px] font-bold tracking-wide px-6 py-3 rounded-none transition-colors"
            >
              Shop Footwear
            </button>
          </div>
        </div>
      </section>

      {/* 5d. Centered #FindWhatMovesYou Social Strip */}
      <section className="w-full bg-white py-12 px-6 text-center border-b border-neutral-200">
        <p className="text-[18px] lg:text-[20px] font-black tracking-tight text-[#111111]">
          #FindWhatMovesYou
        </p>
        <p className="text-[13px] text-neutral-600 mt-1.5">
          Share your rotation. Curated daily picks and member highlights.
        </p>
      </section>
    </div>
  );
}
