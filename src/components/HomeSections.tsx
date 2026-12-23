import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Plus, Check } from "lucide-react";
import { useStore } from "../context/StoreContext";
import type { Category, Product } from "../types/product";

import giftGuidesImg from "../assets/images/gift_guides_card_1798033057622.jpg";
import exploreCatalogImg from "../assets/images/explore_catalog_card_1798033058672.jpg";
import archiveCollabImg from "../assets/images/archive_collab_banner_1798033059309.jpg";
import winterJacketsImg from "../assets/images/winter_jackets_tile_1798033059201.jpg";
import winterSnowImg from "../assets/images/winter_snow_tile_1798041897790.jpg";
import winterBootsImg from "../assets/images/winter_boots_tile_1798033060290.jpg";
import dailyRotationImg from "../assets/images/daily_rotation_banner_1798033060176.jpg";

type TabKey = "Women's" | "Men's" | "Kids'";
const TABS: TabKey[] = ["Women's", "Men's", "Kids'"];
const CATEGORY_ORDER: Category[] = ["Outerwear", "Footwear", "Fleece", "Winter Boots", "Bags & Gear"];

function defaultSwatches(product: Product): string[] {
  if (product.colorways?.length) return product.colorways;
  switch (product.category) {
    case "Outerwear":
      return ["#111111", "#4A543E", "#374151"];
    case "Fleece":
      return ["#27272A", "#6B7280", "#5C4B3B"];
    case "Winter Boots":
      return ["#1C1917", "#78716C", "#44403C"];
    case "Bags & Gear":
      return ["#111111", "#3F3F46", "#1E4D3B"];
    default:
      return ["#FFFFFF", "#111111", "#9CA3AF"];
  }
}

function interleaveByCategory(items: Product[], reverseFirst = false): Product[] {
  const buckets = new Map<Category, Product[]>();
  const order = reverseFirst ? ["Footwear", "Outerwear", "Winter Boots", "Fleece", "Bags & Gear"] as Category[] : CATEGORY_ORDER;
  for (const cat of order) buckets.set(cat, []);
  for (const p of items) {
    const bucket = buckets.get(p.category);
    if (bucket) bucket.push(p);
  }
  const result: Product[] = [];
  let added = true;
  let round = 0;
  while (added) {
    added = false;
    for (const cat of order) {
      const bucket = buckets.get(cat) ?? [];
      if (round < bucket.length) {
        result.push(bucket[round]);
        added = true;
      }
    }
    round += 1;
  }
  return result;
}

function CarouselCard({
  product,
  showTopSeller = false,
}: {
  product: Product;
  showTopSeller?: boolean;
}) {
  const { saved, toggleSaved, openProduct } = useStore();
  const isSaved = saved.includes(product.id);
  const swatches = defaultSwatches(product);
  const [selectedSwatch, setSelectedSwatch] = useState(0);

  return (
    <article className="w-[46vw] sm:w-[30vw] lg:w-[calc((100%-60px)/6)] shrink-0 flex flex-col snap-start">
      <div className="relative group">
        <button
          type="button"
          onClick={() => openProduct(product)}
          aria-label={`View ${product.title}`}
          className="block w-full aspect-[3/4] bg-[#F4F4F5] rounded-none overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 px-3 text-center">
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
          type="button"
          onClick={() => toggleSaved(product.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${product.title} from bag` : `Save ${product.title} to bag`}
          className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center bg-white hover:bg-neutral-100 rounded-none border border-neutral-200 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#111111]"
        >
          {isSaved ? <Check size={14} strokeWidth={2} /> : <Plus size={14} strokeWidth={2} />}
        </button>
      </div>

      <div className="flex items-center gap-1.5 mt-2.5" role="group" aria-label={`Color options for ${product.title}`}>
        {swatches.map((color, idx) => (
          <button
            key={color}
            type="button"
            onClick={() => setSelectedSwatch(idx)}
            aria-label={`Select color ${idx + 1}`}
            aria-pressed={selectedSwatch === idx}
            className={`w-2.5 h-2.5 rounded-none transition-shadow ${
              selectedSwatch === idx ? "ring-1 ring-[#111111] ring-offset-1" : "border border-neutral-300"
            }`}
            style={{ backgroundColor: color }}
          />
        ))}
      </div>

      <button
        type="button"
        onClick={() => openProduct(product)}
        className="text-left mt-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
      >
        <p className="text-[11px] lg:text-[12px] text-neutral-500 truncate">{product.brand}</p>
        <h3 className="text-[13px] lg:text-[14px] xl:text-[15px] font-bold text-[#111111] leading-snug line-clamp-2">
          {product.title}
        </h3>
      </button>
    </article>
  );
}

export default function HomeSections() {
  const { products, setCategory, setQuery } = useStore();
  const [activeTab, setActiveTab] = useState<TabKey>("Women's");
  const [page, setPage] = useState(1);

  const topCarouselRef = useRef<HTMLDivElement>(null);
  const holidayCarouselRef = useRef<HTMLDivElement>(null);

  const totalPages = 4;

  const getTabProducts = (tab: TabKey): Product[] => {
    if (tab === "Kids'") {
      return interleaveByCategory(products.filter((p) => !!p.forKids || p.category === "Kids'")).slice(0, 24);
    }
    const adult = products.filter((p) => !p.forKids && p.category !== "Kids'");
    if (tab === "Women's") {
      return interleaveByCategory(adult.filter((p) => p.category !== "Men's"), false).slice(0, 24);
    }
    return interleaveByCategory(adult.filter((p) => p.category !== "Women's").reverse(), true).slice(0, 24);
  };

  const tabProducts = getTabProducts(activeTab);
  const holidayFavorites = interleaveByCategory(products.filter((p) => p.isNew)).slice(0, 18);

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
    el.scrollBy({ left: dir * Math.max(320, el.clientWidth * 0.85), behavior: "smooth" });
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
    el.scrollBy({ left: dir * Math.max(320, el.clientWidth * 0.85), behavior: "smooth" });
  };

  return (
    <div id="shop" className="w-full max-w-none bg-white" style={{ scrollMarginTop: 140 }}>
      {/* 1. Tabbed Horizontal Product Carousel */}
      <section className="w-full max-w-none px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured collections">
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTab(tab);
                    setPage(1);
                    topCarouselRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                  }}
                  className={`px-5 py-2.5 text-[12px] font-semibold rounded-none transition-colors whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] ${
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
              type="button"
              onClick={() => scrollTopByPage(-1)}
              aria-label="Previous products"
              className="w-8 h-8 border border-neutral-200 hover:border-[#111111] flex items-center justify-center rounded-none transition-colors"
            >
              <ChevronLeft size={16} strokeWidth={1.75} />
            </button>
            <button
              type="button"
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
          className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {tabProducts.map((p, idx) => (
            <CarouselCard key={`${activeTab}-${p.id}`} product={p} showTopSeller={idx < 6 || !!p.isNew} />
          ))}
        </div>

        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="flex items-center gap-1.5">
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
                  aria-current={page === pNum ? "true" : undefined}
                  className={`h-1.5 rounded-none transition-colors ${
                    page === pNum ? "w-5 bg-[#111111]" : "w-1.5 bg-neutral-300 hover:bg-neutral-500"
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
      <section className="w-full max-w-none bg-[#4A543E] rounded-none py-10 lg:py-16 px-6 lg:px-8">
        <div className="w-full max-w-none">
          <h2 className="text-[26px] lg:text-[40px] xl:text-[46px] font-bold text-white tracking-tight text-center mb-8 lg:mb-10 [text-wrap:balance]">
            Too late to ship? Not too late to gift.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
            <div className="relative aspect-square rounded-none overflow-hidden group bg-[#2F3628]">
              <img
                src={giftGuidesImg}
                alt="Curated winter streetwear gift essentials flat lay"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => jumpToCategory("Shop the Season")}
                  className="bg-white hover:bg-neutral-100 text-[#111111] text-[12px] font-bold tracking-wide px-7 py-3 rounded-none transition-colors whitespace-nowrap"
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
                  type="button"
                  onClick={() => jumpToCategory("Shop All")}
                  className="bg-white hover:bg-neutral-100 text-[#111111] text-[12px] font-bold tracking-wide px-7 py-3 rounded-none transition-colors whitespace-nowrap"
                >
                  Explore Catalog
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Full-Bleed Dark Editorial Collaboration Banner */}
      <section className="relative w-full max-w-none h-[520px] lg:min-h-[78vh] lg:h-[78vh] rounded-none overflow-hidden bg-[#182028]">
        <img
          src={archiveCollabImg}
          alt="Solitary figure in matte black down puffer jacket overlooking misty coastal basalt cliffs"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />
        <div className="relative h-full w-full max-w-none px-6 lg:px-12 pb-12 lg:pb-16 flex flex-col justify-end items-start">
          <p className="text-[18px] lg:text-[28px] xl:text-[32px] font-black tracking-[0.14em] uppercase text-white">
            MOTIVE // ARCHIVE
          </p>
          <p className="text-[14px] lg:text-[16px] xl:text-[18px] text-neutral-200 max-w-md lg:max-w-xl mt-3 mb-6 lg:mb-8 leading-relaxed">
            Cold weather comfort. Contouring silhouettes. This limited rotation brings back the heat at every turn.
          </p>
          <button
            type="button"
            onClick={() => jumpToCategory("Shop the Season")}
            className="border border-white/90 bg-black/30 hover:bg-white hover:text-[#111111] text-white text-[12px] lg:text-[13px] font-semibold tracking-wide px-6 lg:px-8 py-3 rounded-none transition-colors whitespace-nowrap"
          >
            Shop the Limited Collection
          </button>
        </div>
      </section>

      {/* 4. 3-Column Category Feature Strip */}
      <section className="w-full max-w-none px-6 lg:px-8 py-14 lg:py-16">
        <h2 className="text-[24px] lg:text-[34px] xl:text-[38px] font-black tracking-tight text-[#111111] mb-6 lg:mb-8 [text-wrap:balance]">
          Winter favorites that get them outside.
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-5">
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
                type="button"
                onClick={() => jumpToQuery("Jackets")}
                className="bg-black/65 backdrop-blur-sm hover:bg-white hover:text-[#111111] border border-white/40 text-white text-[12px] font-semibold tracking-wide px-7 py-2.5 rounded-none transition-colors whitespace-nowrap"
              >
                Jackets
              </button>
            </div>
          </div>

          <div className="relative aspect-[4/5] rounded-none overflow-hidden group bg-[#2B3742]">
            <img
              src={winterSnowImg}
              alt="Figure in charcoal waterproof snow shell standing among snow-covered alpine evergreens"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute inset-x-0 bottom-6 flex justify-center">
              <button
                type="button"
                onClick={() => jumpToQuery("Fleece")}
                className="bg-black/65 backdrop-blur-sm hover:bg-white hover:text-[#111111] border border-white/40 text-white text-[12px] font-semibold tracking-wide px-7 py-2.5 rounded-none transition-colors whitespace-nowrap"
              >
                Snow
              </button>
            </div>
          </div>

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
                type="button"
                onClick={() => jumpToQuery("Winter Boots")}
                className="bg-black/65 backdrop-blur-sm hover:bg-white hover:text-[#111111] border border-white/40 text-white text-[12px] font-semibold tracking-wide px-7 py-2.5 rounded-none transition-colors whitespace-nowrap"
              >
                Boots
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5a. Full-Bleed Warm Earth-Tone Lifestyle Banner */}
      <section className="relative w-full max-w-none h-[460px] lg:min-h-[70vh] lg:h-[70vh] rounded-none overflow-hidden bg-[#5C4B3B]">
        <img
          src={dailyRotationImg}
          alt="Figure walking across sunlit warm-concrete urban plaza wearing earth-tone fleece and sneakers"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
        <div className="relative h-full w-full max-w-none px-6 lg:px-12 pb-12 lg:pb-16 flex flex-col justify-end items-start">
          <h2 className="text-[32px] lg:text-[50px] xl:text-[58px] font-bold tracking-tight text-white leading-tight max-w-md lg:max-w-xl [text-wrap:balance]">
            Elevate your daily rotation.
          </h2>
          <button
            type="button"
            onClick={() => jumpToCategory("Shop All")}
            className="mt-5 lg:mt-7 border border-white/90 bg-black/30 hover:bg-white hover:text-[#111111] text-white text-[12px] lg:text-[13px] font-semibold tracking-wide px-6 lg:px-8 py-3 rounded-none transition-colors whitespace-nowrap"
          >
            Shop the Collection
          </button>
        </div>
      </section>

      {/* 5b. Second Horizontal Product Carousel: Holiday Favorites */}
      <section className="w-full max-w-none px-6 lg:px-8 py-14 lg:py-16">
        <div className="flex items-center justify-between gap-4 mb-6 lg:mb-8">
          <h2 className="text-[22px] lg:text-[30px] xl:text-[34px] font-black tracking-tight text-[#111111]">
            Holiday Favorites
          </h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => scrollHoliday(-1)}
              aria-label="Previous holiday favorites"
              className="w-8 h-8 border border-neutral-200 hover:border-[#111111] flex items-center justify-center rounded-none transition-colors"
            >
              <ChevronLeft size={16} strokeWidth={1.75} />
            </button>
            <button
              type="button"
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
          className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {holidayFavorites.map((p) => (
            <CarouselCard key={`holiday-${p.id}`} product={p} showTopSeller={!!p.isNew} />
          ))}
        </div>
      </section>

      {/* 5c. Deep Forest-Green Curated Essentials Banner */}
      <section className="w-full max-w-none bg-[#1E4D3B] text-white py-12 lg:py-20 px-6 lg:px-12 rounded-none">
        <div className="w-full max-w-none mx-auto text-center">
          <h2 className="text-[24px] lg:text-[38px] xl:text-[42px] font-bold tracking-tight text-white [text-wrap:balance]">
            Gear up for the season. Curated essentials via Amazon.
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6 lg:mt-8">
            <button
              type="button"
              onClick={() => jumpToQuery("Jackets")}
              className="bg-white text-[#111111] hover:bg-neutral-200 text-[12px] lg:text-[13px] font-bold tracking-wide px-6 lg:px-8 py-3 rounded-none transition-colors whitespace-nowrap"
            >
              Shop Outerwear
            </button>
            <button
              type="button"
              onClick={() => jumpToCategory("Footwear")}
              className="bg-white text-[#111111] hover:bg-neutral-200 text-[12px] lg:text-[13px] font-bold tracking-wide px-6 lg:px-8 py-3 rounded-none transition-colors whitespace-nowrap"
            >
              Shop Footwear
            </button>
          </div>
        </div>
      </section>

      {/* 5d. Centered #FindWhatMovesYou Social Strip */}
      <section className="w-full max-w-none bg-white py-12 lg:py-16 px-6 text-center border-b border-neutral-200">
        <p className="text-[18px] lg:text-[24px] font-black tracking-tight text-[#111111]">
          #FindWhatMovesYou
        </p>
        <p className="text-[13px] lg:text-[15px] text-neutral-600 mt-1.5">
          Share your rotation. Curated daily picks and member highlights.
        </p>
      </section>
    </div>
  );
}
