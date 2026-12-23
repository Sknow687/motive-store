import { useState } from "react";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { useStore } from "../context/StoreContext";

const NAV_LINKS = ["Shop the Season", "Men's", "Women's", "Kids'", "Footwear", "Bags & Gear", "Sale", "About Us"];
const QUICK_FILTERS = ["Top Jackets", "Go-to Fleece", "Winter Boots"];

export default function Header() {
  const { category, setCategory, query, setQuery, openSignIn, openCart, saved } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const pick = (label: string) => {
    setCategory(category === label ? null : label);
    setMobileOpen(false);
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="bg-white sticky top-0 z-30">
      {/* Top utility & main navigation row */}
      <div className="border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button className="lg:hidden p-1" aria-label="Menu" aria-expanded={mobileOpen} onClick={() => setMobileOpen((v) => !v)}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
            <button onClick={() => pick("Shop the Season")} aria-label="MOTIVE home"><Logo /></button>
          </div>

          <nav className="hidden lg:flex items-center gap-7 text-[14px] font-medium text-neutral-900">
            {NAV_LINKS.map((label) => (
              <button
                key={label}
                onClick={() => pick(label)}
                aria-pressed={category === label}
                className={`pb-1 border-b-2 ${category === label ? "border-neutral-900" : "border-transparent hover:border-neutral-300"}`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button onClick={() => setSearchOpen((v) => !v)} aria-label="Search" aria-expanded={searchOpen} className="p-2">
              <Search size={20} />
            </button>
            <button onClick={openSignIn} aria-label="Account" className="p-2">
              <User size={20} />
            </button>
            <button onClick={openCart} aria-label={`Bag: ${saved.length} saved`} className="relative p-2">
              <ShoppingBag size={20} />
              {saved.length > 0 && (
                <span className="absolute top-0 right-0 bg-[#111111] text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center">
                  {saved.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="px-6 lg:px-10 pb-3">
            <input
              autoFocus
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setCategory(null);
                document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
              }}
              placeholder="Search products and brands"
              aria-label="Search products and brands"
              className="w-full bg-[#F4F4F5] px-4 py-3 text-sm"
            />
          </div>
        )}

        {mobileOpen && (
          <nav className="lg:hidden flex flex-col px-6 pb-4">
            {NAV_LINKS.map((label) => (
              <button key={label} onClick={() => pick(label)} className="text-left py-2 text-[14px] font-medium">
                {label}
              </button>
            ))}
          </nav>
        )}
      </div>

      {/* Second sub-header row */}
      <div className="border-b border-neutral-200 bg-white px-6 lg:px-10 py-3.5 flex items-center justify-between gap-3 overflow-x-auto">
        <span className="text-[20px] font-black tracking-tight text-[#111111] whitespace-nowrap">FIND WHAT MOVES YOU™</span>
        <div className="flex items-center gap-2 shrink-0">
          {QUICK_FILTERS.map((label) => (
            <button
              key={label}
              onClick={() => {
                setQuery(label.replace(/^(Top|Go-to)\s/, ""));
                setCategory(null);
                document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="rounded-[2px] bg-[#1C1C1C] hover:bg-black text-white text-[12px] font-semibold px-4 py-2 whitespace-nowrap"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
