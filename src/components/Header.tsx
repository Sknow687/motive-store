import { useState } from "react";
import { Search, User, ShoppingBag, Menu, X, HelpCircle } from "lucide-react";
import Logo from "./Logo";
import { useStore } from "../context/StoreContext";
import { RegionFlag, getRegion } from "./LocationPage";
import MegaMenu from "./MegaMenu";

const NAV_LINKS = ["Shop the Season", "Men's", "Women's", "Kids'", "Footwear", "Bags & Gear", "Sale", "About Us"];
const QUICK_FILTERS = ["Top Jackets", "Go-to Fleece", "Winter Boots"];

export default function Header() {
  const { category, setCategory, setQuery, openSignIn, openCart, saved, region, locationOpen, openLocation, closeLocation, openSearch } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const activeRegion = getRegion(region);

  const pick = (label: string) => {
    closeLocation();
    setHoveredMenu(null);
    setCategory(category === label ? null : label);
    setMobileOpen(false);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="bg-white sticky top-0 z-30" onMouseLeave={() => setHoveredMenu(null)}>
      {/* Top announcement bar */}
      <div className="h-9 bg-[#111111] text-white px-6 lg:px-12 flex items-center justify-between text-[11px] gap-4">
        <div className="hidden lg:flex items-center gap-4 text-neutral-400 tracking-wider font-semibold shrink-0">
          <span>ARCHIVE</span>
          <span>ROTATION SERIES</span>
        </div>

        <p className="text-white font-normal text-center truncate flex-1 lg:flex-initial">
          Join MOTIVE Pass for early access to limited drops &amp; saved lists.{" "}
          <button onClick={openSignIn} className="underline underline-offset-2 hover:text-neutral-300 transition-colors">
            Learn more.
          </button>{" "}
          <button onClick={openSignIn} className="underline underline-offset-2 hover:text-neutral-300 transition-colors">
            Join now.
          </button>
        </p>

        <div className="hidden lg:flex items-center gap-3 text-[12px] text-white shrink-0">
          <button
            onClick={() => {
              if (locationOpen) closeLocation();
              else {
                openLocation();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            aria-label={`Change delivery location (${activeRegion.name})`}
            aria-pressed={locationOpen}
            className="flex items-center gap-1.5 text-[12px] text-white cursor-pointer hover:opacity-80 transition-opacity"
          >
            <RegionFlag code={activeRegion.code} className="w-5 h-3.5" />
            <span>{activeRegion.shortLang}</span>
          </button>
          <button
            onClick={() => pick("About Us")}
            aria-label="Help"
            className="flex items-center text-white cursor-pointer hover:opacity-80 transition-opacity"
          >
            <HelpCircle size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Top utility & main navigation row */}
      <div className="border-b border-neutral-200 relative">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <button className="lg:hidden p-1" aria-label="Menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen((v) => !v)}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <button onClick={() => pick("Shop the Season")} aria-label="MOTIVE home"><Logo responsiveHeader /></button>
          </div>

          <nav className="hidden lg:flex items-center lg:gap-5 xl:gap-8 text-[15px] font-medium text-neutral-900">
            {NAV_LINKS.map((label) => {
              const isHighlighted = hoveredMenu === label || category === label;
              return (
                <button
                  key={label}
                  onMouseEnter={() => setHoveredMenu(label)}
                  onFocus={() => setHoveredMenu(label)}
                  onClick={() => pick(label)}
                  aria-pressed={category === label}
                  aria-expanded={hoveredMenu === label}
                  className={`pb-1 border-b-2 whitespace-nowrap transition-colors ${
                    isHighlighted ? "border-neutral-900" : "border-transparent hover:border-neutral-300"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 lg:gap-6 shrink-0">
            <button onClick={openSearch} aria-label="Search" className="p-2 lg:p-0">
              <Search className="w-5 h-5 lg:w-6 lg:h-6" strokeWidth={1.75} />
            </button>
            <button onClick={openSignIn} aria-label="Account" className="p-2 lg:p-0">
              <User className="w-5 h-5 lg:w-6 lg:h-6" strokeWidth={1.75} />
            </button>
            <button onClick={openCart} aria-label={`Bag: ${saved.length} saved`} className="relative p-2 lg:p-0">
              <ShoppingBag className="w-5 h-5 lg:w-6 lg:h-6" strokeWidth={1.75} />
              {saved.length > 0 && (
                <span className="absolute top-0 right-0 lg:-top-1.5 lg:-right-2 bg-[#111111] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center">
                  {saved.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="lg:hidden flex flex-col px-6 pb-4">
            {NAV_LINKS.map((label) => (
              <button key={label} onClick={() => pick(label)} className="text-left py-2 text-[14px] font-medium">
                {label}
              </button>
            ))}
          </nav>
        )}
        <MegaMenu activeMenu={hoveredMenu} onClose={() => setHoveredMenu(null)} />
      </div>

      {/* Second sub-header row */}
      <div className="border-b border-neutral-200 bg-white px-6 lg:px-12 py-3.5 lg:py-4 flex items-center justify-between gap-3 overflow-x-auto">
        <span className="text-[20px] md:text-[24px] lg:text-[26px] font-black tracking-tight text-[#111111] whitespace-nowrap">FIND WHAT MOVES YOU</span>
        <div className="flex items-center gap-2 shrink-0">
          {QUICK_FILTERS.map((label) => (
            <button
              key={label}
              onClick={() => {
                closeLocation();
                setQuery(label.replace(/^(Top|Go-to)\s/, ""));
                setCategory(null);
                document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-[2px] bg-[#1C1C1C] hover:bg-black text-white text-[12px] lg:text-[13px] font-semibold px-4 py-2 lg:px-5 lg:py-2.5 whitespace-nowrap"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
