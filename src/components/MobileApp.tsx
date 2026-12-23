import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Lock,
  Plus,
  Search,
  Shield,
  ShoppingBag,
  User,
  Zap,
} from "lucide-react";
import { PRODUCTS } from "../data/products";
import { useStore } from "../context/StoreContext";
import CircularBadge from "./CircularBadge";
import type { Category, Product } from "../types/product";

import shopCollageImg from "../assets/images/mobile_shop_collage_1798045819165.jpg";

type AppStage = "signin" | "app";
type MobileTab = "home" | "shop" | "pass" | "account";
type ShopView = "root" | "grid" | "about" | "saved";
type MobileTheme = "light" | "dark";
type MobileLang = "EN" | "ES";

type GridFilter = "All" | "Footwear" | "Outerwear" | "Fleece" | "Winter Boots" | "Bags & Gear" | "Kids'";
const GRID_FILTERS: GridFilter[] = ["All", "Footwear", "Outerwear", "Fleece", "Winter Boots", "Bags & Gear", "Kids'"];

const COPY = {
  EN: {
    signInHeading: "Sign In or Join For Free",
    passBlurb: "Members save drops across devices, get early drop alerts, and unlock member perks.",
    continueBtn: "Continue",
    continueGuest: "Continue as Guest",
    becomeMember: "Become a MOTIVE Pass member",
    becomeSub: "Save favorites, unlock early drop alerts, and explore curated gear.",
    homeTagline: "Find what moves you.",
    shopAllGear: "SHOP ALL GEAR",
    searchPlaceholder: "Search sneakers, Air Force 1, Dunk...",
    aboutUs: "About Us",
    activeMember: "Active MOTIVE Pass Member",
    myAccount: "My Account",
    savedFavorites: "Saved Favorites",
    settings: "Settings",
    appearance: "Appearance",
    language: "Language",
    aboutMotive: "About MOTIVE",
    signOut: "Sign Out",
    signIn: "Sign In",
    tabHome: "Home",
    tabShop: "Shop",
    tabPass: "MOTIVE Pass",
    tabAccount: "Account",
  },
  ES: {
    signInHeading: "Inicia Sesión o Únete Gratis",
    passBlurb: "Los miembros guardan lanzamientos, reciben alertas tempranas y desbloquean beneficios.",
    continueBtn: "Continuar",
    continueGuest: "Continuar como Invitado",
    becomeMember: "Hazte miembro de MOTIVE Pass",
    becomeSub: "Guarda favoritos, recibe alertas y explora esenciales seleccionados.",
    homeTagline: "Encuentra lo que te mueve.",
    shopAllGear: "VER TODO EL CATÁLOGO",
    searchPlaceholder: "Buscar tenis, Air Force 1, Dunk...",
    aboutUs: "Nosotros",
    activeMember: "Miembro Activo MOTIVE Pass",
    myAccount: "Mi Cuenta",
    savedFavorites: "Favoritos Guardados",
    settings: "Ajustes",
    appearance: "Apariencia",
    language: "Idioma",
    aboutMotive: "Acerca de MOTIVE",
    signOut: "Cerrar Sesión",
    signIn: "Iniciar Sesión",
    tabHome: "Inicio",
    tabShop: "Tienda",
    tabPass: "MOTIVE Pass",
    tabAccount: "Cuenta",
  },
} as const;

const SWATCH_MAP: Record<Category, { name: string; hex: string }[]> = {
  Outerwear: [
    { name: "Obsidian Black", hex: "#111111" },
    { name: "Olive Slate", hex: "#4A543E" },
    { name: "Storm Charcoal", hex: "#374151" },
  ],
  Fleece: [
    { name: "Washed Charcoal", hex: "#27272A" },
    { name: "Heather Ash", hex: "#6B7280" },
    { name: "Timber Brown", hex: "#5C4B3B" },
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

const PHOTO_VIEWS = [
  { label: "Studio view", className: "object-cover object-center" },
  { label: "Detail zoom", className: "object-cover object-center scale-125" },
  { label: "Upper profile", className: "object-cover object-top scale-110" },
  { label: "Lower detail", className: "object-cover object-bottom scale-110" },
];

function getSizes(p: Product): string[] {
  if (p.sizes?.length) return p.sizes;
  if (p.category === "Footwear" || p.category === "Winter Boots") {
    return ["7", "8", "9", "10", "11", "12"];
  }
  return ["XS", "S", "M", "L", "XL", "XXL"];
}

function CircularPassBadge({ size = 56 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full border-2 border-white bg-white/10 flex flex-col items-center justify-center shrink-0 text-white leading-none select-none"
      aria-hidden="true"
    >
      <span className="text-[9px] font-black tracking-[0.14em]">MOTIVE</span>
      <span className="w-6 h-px bg-white/60 my-0.5" />
      <span className="text-[8px] font-bold tracking-[0.18em] text-blue-100">PASS</span>
    </div>
  );
}

function MobileBrandLogo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2 shrink-0">
      <CircularBadge size={30} />
      <span className={`text-[16px] font-black tracking-tight leading-none ${dark ? "text-white" : "text-[#111111]"}`}>
        MOTIVE
      </span>
    </span>
  );
}

function TabHomeIcon({ active, dark }: { active: boolean; dark: boolean }) {
  const stroke = dark ? "#FFFFFF" : "#111111";
  const activeBg = dark ? "#FFFFFF" : "#111111";
  const activeText = dark ? "#111111" : "#FFFFFF";
  return (
    <span
      className="w-5 h-5 flex items-center justify-center rounded-[2px] text-[11px] font-black leading-none transition-colors"
      style={
        active
          ? { backgroundColor: activeBg, color: activeText }
          : { border: `1.5px solid ${stroke}`, color: stroke, opacity: 0.65 }
      }
      aria-hidden="true"
    >
      M
    </span>
  );
}

/* 1. Mobile Sign-In / Guest Screen */
function MobileSignInScreen({
  lang,
  onComplete,
}: {
  lang: MobileLang;
  onComplete: () => void;
}) {
  const { setUser } = useStore();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const t = COPY[lang];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(trimmed)) {
      setError(lang === "ES" ? "Ingresa un correo electrónico válido." : "Please enter a valid email address.");
      return;
    }
    const localName = trimmed.split("@")[0].replace(/[._-]+/g, " ");
    const first = localName.charAt(0).toUpperCase() + localName.slice(1);
    setUser({ first, last: "", email: trimmed });
    setError("");
    onComplete();
  };

  return (
    <div className="min-h-dvh w-full bg-white text-[#111111] flex flex-col px-6 pt-12 pb-10">
      {/* Top-center existing MOTIVE circular expedition crest logo */}
      <div className="flex flex-col items-center gap-2.5">
        <CircularBadge size={72} />
        <span className="text-[20px] font-black tracking-tight text-[#111111] leading-none">
          MOTIVE
        </span>
      </div>

      <h1 className="text-[26px] font-black tracking-tight text-[#111111] text-center mt-5">
        {t.signInHeading}
      </h1>

      {/* Rounded Royal-Blue MOTIVE Pass Card */}
      <div className="bg-[#1E3A8A] text-white rounded-xl p-5 flex items-center gap-4 mt-6">
        <CircularPassBadge size={54} />
        <p className="text-[13px] leading-snug text-white/95">{t.passBlurb}</p>
      </div>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col" noValidate>
        <label htmlFor="mobile-signin-email" className="text-[12px] font-semibold text-neutral-700">
          Email*
        </label>
        <input
          id="mobile-signin-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError("");
          }}
          placeholder="name@example.com"
          autoComplete="email"
          className="mt-1.5 w-full bg-transparent border-b border-neutral-400 focus:border-black py-2.5 text-[15px] text-[#111111] placeholder:text-neutral-400 rounded-none focus:outline-none"
        />
        {error && <p className="text-[12px] text-red-600 mt-2">{error}</p>}

        <button
          type="submit"
          className="mt-7 h-12 w-full rounded-full bg-black hover:bg-neutral-900 text-white text-[14px] font-semibold transition-colors"
        >
          {t.continueBtn}
        </button>
      </form>

      <button
        type="button"
        onClick={onComplete}
        className="mt-5 self-center text-[13px] font-medium text-neutral-800 underline underline-offset-4 hover:text-black"
      >
        {t.continueGuest}
      </button>
    </div>
  );
}

function MobileProductCard({
  product,
  dark,
}: {
  product: Product;
  dark: boolean;
}) {
  const { saved, toggleSaved, openProduct } = useStore();
  const isSaved = saved.includes(product.id);
  const swatches = SWATCH_MAP[product.category] ?? SWATCH_MAP.Footwear;
  const [swatchIdx, setSwatchIdx] = useState(0);

  return (
    <article className="flex flex-col">
      <div className="relative">
        <button
          type="button"
          onClick={() => openProduct(product)}
          aria-label={`View ${product.title}`}
          className="block w-full aspect-[3/4] bg-[#F4F4F5] rounded-none overflow-hidden"
        >
          {product.image && (
            <img
              src={product.image}
              alt={product.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          )}
        </button>

        <button
          type="button"
          onClick={() => toggleSaved(product.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? `Remove ${product.title} from saved` : `Save ${product.title}`}
          className="absolute top-2 right-2 w-7 h-7 bg-white border border-neutral-200 rounded-none flex items-center justify-center text-[#111111]"
        >
          {isSaved ? <Check size={14} strokeWidth={2} /> : <Plus size={14} strokeWidth={2} />}
        </button>
      </div>

      <div className="flex items-center gap-1.5 mt-2">
        {swatches.map((s, idx) => (
          <button
            key={s.name}
            type="button"
            onClick={() => setSwatchIdx(idx)}
            aria-label={`Select ${s.name}`}
            aria-pressed={swatchIdx === idx}
            className={`w-2.5 h-2.5 rounded-none ${
              swatchIdx === idx
                ? dark
                  ? "ring-1 ring-white ring-offset-1 ring-offset-neutral-950"
                  : "ring-1 ring-[#111111] ring-offset-1"
                : "border border-neutral-400"
            }`}
            style={{ backgroundColor: s.hex }}
          />
        ))}
      </div>

      <button type="button" onClick={() => openProduct(product)} className="text-left mt-1.5">
        <p className={`text-[10px] truncate ${dark ? "text-neutral-400" : "text-neutral-500"}`}>
          {product.brand}
        </p>
        <h3 className={`text-[12px] font-bold leading-snug line-clamp-2 ${dark ? "text-white" : "text-[#111111]"}`}>
          {product.title}
        </h3>
        <p className={`text-[11px] font-semibold mt-0.5 ${dark ? "text-neutral-300" : "text-neutral-700"}`}>
          Check Price on Amazon
        </p>
      </button>

      <a
        href={product.url}
        target="_blank"
        rel="nofollow sponsored noopener"
        className={`mt-2 h-8 w-full text-[11px] font-semibold flex items-center justify-center gap-1 rounded-[4px] ${
          dark
            ? "bg-white text-[#111111]"
            : "bg-[#1C1C1C] text-white"
        }`}
      >
        Buy on Amazon <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}

function MobileProductDetail({
  product,
  dark,
}: {
  product: Product;
  dark: boolean;
}) {
  const { openProduct, closeProduct, saved, toggleSaved } = useStore();
  const [colorIdx, setColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [photoIdx, setPhotoIdx] = useState(0);

  const isSaved = saved.includes(product.id);
  const colors = SWATCH_MAP[product.category] ?? SWATCH_MAP.Footwear;
  const activeColor = colors[colorIdx] ?? colors[0];
  const sizes = getSizes(product);
  const view = PHOTO_VIEWS[photoIdx % PHOTO_VIEWS.length];

  useEffect(() => {
    setColorIdx(0);
    setSelectedSize("");
    setPhotoIdx(0);
    window.scrollTo({ top: 0 });
  }, [product.id]);

  const pairs = useMemo(() => {
    return PRODUCTS.filter(
      (item) => item.id !== product.id && item.category !== product.category && !item.forKids === !product.forKids
    ).slice(0, 2);
  }, [product]);

  const bg = dark ? "bg-neutral-950 text-white" : "bg-white text-[#111111]";
  const bar = dark ? "bg-neutral-950 border-neutral-800" : "bg-white border-neutral-200";
  const muted = dark ? "text-neutral-400" : "text-neutral-500";

  return (
    <div className={`min-h-dvh pb-24 ${bg}`}>
      <div className={`sticky top-0 z-30 h-14 border-b px-4 flex items-center justify-between gap-3 ${bar}`}>
        <button
          type="button"
          onClick={closeProduct}
          className="flex items-center gap-1.5 text-[12px] font-semibold shrink-0"
        >
          <ArrowLeft size={18} strokeWidth={1.75} />
          Back
        </button>
        <span className={`text-[11px] font-semibold uppercase tracking-wider truncate ${muted}`}>
          {product.category}
        </span>
        <button
          type="button"
          onClick={() => toggleSaved(product.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? "Remove from saved" : "Save product"}
          className="p-1.5 shrink-0"
        >
          <Heart
            size={19}
            strokeWidth={1.75}
            className={isSaved ? (dark ? "fill-white text-white" : "fill-[#111111] text-[#111111]") : ""}
          />
        </button>
      </div>

      <div className="relative w-full aspect-[3/4] bg-[#F4F4F5] rounded-none overflow-hidden">
        {product.image && (
          <img
            src={product.image}
            alt={`${product.title} — ${view.label}`}
            referrerPolicy="no-referrer"
            className={`w-full h-full transition-transform duration-300 ${view.className}`}
          />
        )}
        {product.isNew && (
          <span className="absolute top-3 right-3 bg-white text-[#111111] text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-none">
            TOP SELLER
          </span>
        )}
        <div className="absolute bottom-3 left-3 flex items-center gap-1">
          <button
            type="button"
            onClick={() => setPhotoIdx((i) => (i - 1 + PHOTO_VIEWS.length) % PHOTO_VIEWS.length)}
            aria-label="Previous view"
            className="w-8 h-8 bg-white/95 border border-neutral-200 text-[#111111] flex items-center justify-center rounded-none"
          >
            <ChevronLeft size={16} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => setPhotoIdx((i) => (i + 1) % PHOTO_VIEWS.length)}
            aria-label="Next view"
            className="w-8 h-8 bg-white/95 border border-neutral-200 text-[#111111] flex items-center justify-center rounded-none"
          >
            <ChevronRight size={16} strokeWidth={1.75} />
          </button>
        </div>
      </div>

      <div className="px-4 pt-5 pb-6">
        <p className={`text-[12px] font-medium ${muted}`}>{product.brand}</p>
        <h1 className="text-[22px] font-bold leading-tight mt-0.5">{product.title}</h1>
        <p className="text-[14px] font-semibold mt-1.5">Check Price on Amazon</p>
        <p className={`text-[13px] mt-2.5 leading-relaxed ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
          {product.note}
        </p>

        <div className="mt-5">
          <p className="text-[12px] mb-2">
            <span className="font-semibold">Color :</span>{" "}
            <span className={muted}>{activeColor.name}</span>
          </p>
          <div className="flex items-center gap-2">
            {colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setColorIdx(idx)}
                aria-label={`Select ${c.name}`}
                aria-pressed={colorIdx === idx}
                className={`w-6 h-6 rounded-none ${
                  colorIdx === idx
                    ? dark
                      ? "border-2 border-white ring-1 ring-inset ring-neutral-950"
                      : "border-2 border-[#111111] ring-1 ring-inset ring-white"
                    : "border border-neutral-400"
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>

        <div className="mt-5">
          <p className="text-[12px] mb-2">
            <span className="font-semibold">Size :</span>{" "}
            <span className={muted}>{selectedSize || "Reference only"}</span>
          </p>
          <div className="grid grid-cols-6 gap-1.5">
            {sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(selectedSize === size ? "" : size)}
                aria-pressed={selectedSize === size}
                className={`h-9 rounded-none border text-[12px] font-medium ${
                  selectedSize === size
                    ? dark
                      ? "bg-white border-white text-[#111111]"
                      : "bg-[#1C1C1C] border-[#1C1C1C] text-white"
                    : dark
                    ? "bg-neutral-900 border-neutral-700 text-white"
                    : "bg-white border-neutral-300 text-neutral-900"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        <p className={`text-[11px] mt-5 leading-relaxed ${muted}`}>
          As an Amazon Associate, MOTIVE earns from qualifying purchases.
        </p>

        {pairs.length > 0 && (
          <div className={`mt-6 pt-5 border-t ${dark ? "border-neutral-800" : "border-neutral-200"}`}>
            <h2 className="text-[13px] font-bold mb-3">Pairs well with</h2>
            <div className="grid grid-cols-2 gap-3">
              {pairs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openProduct(item)}
                  className="text-left"
                >
                  <div className="aspect-[3/4] bg-[#F4F4F5] rounded-none overflow-hidden">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <p className={`text-[10px] mt-1.5 truncate ${muted}`}>{item.brand}</p>
                  <p className="text-[12px] font-semibold line-clamp-1">{item.title}</p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className={`fixed bottom-0 inset-x-0 z-40 border-t px-4 py-3 flex items-center gap-2.5 ${bar}`}>
        <button
          type="button"
          onClick={() => toggleSaved(product.id)}
          aria-pressed={isSaved}
          aria-label={isSaved ? "Saved to bag" : "Save to bag"}
          className={`h-12 w-12 shrink-0 border rounded-[4px] flex items-center justify-center ${
            dark ? "border-neutral-600 bg-neutral-900" : "border-neutral-400 bg-white"
          }`}
        >
          <Heart
            size={18}
            strokeWidth={1.75}
            className={isSaved ? (dark ? "fill-white text-white" : "fill-[#111111] text-[#111111]") : ""}
          />
        </button>
        <a
          href={product.url}
          target="_blank"
          rel="nofollow sponsored noopener"
          className={`h-12 flex-1 text-[14px] font-semibold rounded-[4px] flex items-center justify-center gap-1.5 ${
            dark ? "bg-white text-[#111111]" : "bg-[#1C1C1C] hover:bg-black text-white"
          }`}
        >
          Buy on Amazon <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}

export default function MobileApp() {
  const { saved, user, signOut, activeProduct, openSearch, openCart } = useStore();

  const [stage, setStage] = useState<AppStage>("signin");
  const [tab, setTab] = useState<MobileTab>("home");
  const [backToTab, setBackToTab] = useState<MobileTab>("shop");
  const [shopView, setShopView] = useState<ShopView>("root");
  const [gridFilter, setGridFilter] = useState<GridFilter>("All");
  const [shopSearch, setShopSearch] = useState("");
  const [theme, setTheme] = useState<MobileTheme>("light");
  const [lang, setLang] = useState<MobileLang>("EN");
  const [openAccordion, setOpenAccordion] = useState<"about" | "faqs" | null>("about");

  const dark = theme === "dark";
  const t = COPY[lang];

  const gridProducts = useMemo(() => {
    const q = shopSearch.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (shopView === "saved" && !saved.includes(p.id)) return false;
      if (shopView === "grid") {
        if (gridFilter === "Kids'" && !p.forKids) return false;
        if (gridFilter !== "All" && gridFilter !== "Kids'" && p.category !== gridFilter) return false;
      }
      if (!q) return true;
      return `${p.brand} ${p.title} ${p.category === "Outerwear" ? "Jackets" : p.category}`.toLowerCase().includes(q);
    });
  }, [shopView, gridFilter, shopSearch, saved]);

  // 1. Mobile Sign-In / Guest Screen
  if (stage === "signin") {
    return <MobileSignInScreen lang={lang} onComplete={() => setStage("app")} />;
  }

  // Product Detail Page when any card is tapped
  if (activeProduct) {
    return <MobileProductDetail product={activeProduct} dark={dark} />;
  }

  const rootBg = dark ? "bg-neutral-950 text-white" : "bg-white text-[#111111]";
  const surfaceBar = dark ? "bg-neutral-950 border-neutral-800" : "bg-white border-neutral-200";
  const mutedText = dark ? "text-neutral-400" : "text-neutral-500";
  const rowBorder = dark ? "border-neutral-800" : "border-neutral-200";
  const subCardBg = dark ? "bg-neutral-900 border-neutral-800" : "bg-white border-neutral-200";

  const showSubBack = tab === "shop" && shopView !== "root";
  const centerTitle =
    tab === "shop"
      ? shopView === "grid"
        ? `All (${gridProducts.length})`
        : shopView === "saved"
        ? t.savedFavorites
        : shopView === "about"
        ? t.aboutUs
        : t.tabShop
      : tab === "pass"
      ? t.tabPass
      : tab === "account"
      ? t.tabAccount
      : "";

  const memberDisplayName = user
    ? [user.first, user.last].filter(Boolean).join(" ") || user.email
    : "MOTIVE Member";

  return (
    <div className={`min-h-dvh flex flex-col ${rootBg}`}>
      {/* 3. Sticky Mobile Header */}
      <header className={`sticky top-0 z-30 h-14 border-b px-4 flex items-center justify-between gap-2 ${surfaceBar}`}>
        <div className="flex items-center min-w-[84px]">
          {tab === "home" ? (
            <button
              type="button"
              onClick={() => {
                setTab("home");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              aria-label="MOTIVE Home"
            >
              <MobileBrandLogo dark={dark} />
            </button>
          ) : showSubBack ? (
            <button
              type="button"
              onClick={() => {
                if (shopView === "saved" || shopView === "about") {
                  setTab(backToTab);
                }
                setShopView("root");
                setShopSearch("");
              }}
              className="flex items-center gap-1 text-[13px] font-semibold"
              aria-label="Back"
            >
              <ArrowLeft size={18} strokeWidth={1.75} />
              Back
            </button>
          ) : (
            <span className="w-10" aria-hidden="true" />
          )}
        </div>

        <span className="text-[15px] font-bold tracking-tight truncate text-center flex-1">
          {centerTitle}
        </span>

        <div className="flex items-center justify-end gap-3 min-w-[84px]">
          <button type="button" onClick={openSearch} aria-label="Search" className="p-1">
            <Search size={20} strokeWidth={1.75} />
          </button>
          <button type="button" onClick={openCart} aria-label={`Bag: ${saved.length} saved`} className="relative p-1">
            <ShoppingBag size={20} strokeWidth={1.75} />
            {saved.length > 0 && (
              <span
                className={`absolute -top-0.5 -right-0.5 text-[9px] font-bold w-4 h-4 flex items-center justify-center rounded-full tabular-nums ${
                  dark ? "bg-white text-[#111111]" : "bg-[#111111] text-white"
                }`}
              >
                {saved.length}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* 4. Exact 4 Mobile Tab Screens */}
      <main className="flex-1 pb-24">
        {/* TAB 1: HOME */}
        {tab === "home" && (
          <div className="px-4 pt-8 flex flex-col items-center">
            <div className="w-full flex flex-col items-center py-8">
              <CircularBadge size={140} />
              <h1 className={`text-[34px] font-black tracking-tight mt-5 leading-none ${dark ? "text-white" : "text-[#111111]"}`}>
                MOTIVE
              </h1>
              <p className={`text-[12px] font-semibold tracking-[0.22em] uppercase mt-2.5 ${mutedText}`}>
                {t.homeTagline}
              </p>
            </div>

            {/* Rounded Royal-Blue MOTIVE | MOTIVE PASS Membership Banner */}
            <button
              type="button"
              onClick={() => {
                setTab("pass");
                window.scrollTo({ top: 0 });
              }}
              className="w-full bg-[#1E3A8A] text-white rounded-xl p-6 text-center mt-4 flex flex-col items-center gap-3 active:scale-[0.99] transition-transform"
            >
              <div className="flex items-center gap-2.5 text-[11px] font-bold tracking-[0.18em] uppercase text-blue-100">
                <span>MOTIVE</span>
                <span className="opacity-50">|</span>
                <span>MOTIVE PASS</span>
              </div>
              <h2 className="text-[22px] font-black tracking-tight leading-tight text-white">
                {t.becomeMember}
              </h2>
              <p className="text-[12px] text-blue-100/90 max-w-[260px] leading-relaxed">
                {t.becomeSub}
              </p>
              <span className="mt-1 inline-flex items-center gap-1.5 bg-white text-[#1E3A8A] text-[12px] font-bold px-5 py-2.5 rounded-full">
                {t.tabPass} <ChevronRight size={14} strokeWidth={2.5} />
              </span>
            </button>
          </div>
        )}

        {/* TAB 2: SHOP */}
        {tab === "shop" && shopView === "root" && (
          <div className="px-4 pt-4">
            {/* Rounded Gray Search Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setGridFilter("All");
                setShopView("grid");
              }}
              className={`h-11 rounded-full px-4 flex items-center gap-2.5 ${
                dark ? "bg-neutral-900 text-white" : "bg-[#F4F4F5] text-[#111111]"
              }`}
            >
              <Search size={17} strokeWidth={1.75} className={mutedText} aria-hidden="true" />
              <input
                type="text"
                value={shopSearch}
                onChange={(e) => setShopSearch(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label="Search sneakers or gear"
                className="flex-1 min-w-0 bg-transparent text-[13px] placeholder:text-neutral-500 focus:outline-none"
              />
            </form>

            {/* Rounded Sneaker-Collage Hero Card */}
            <div className="relative rounded-xl overflow-hidden h-52 mt-4 bg-[#111111]">
              <img
                src={shopCollageImg}
                alt="Curated sneakers, jackets, fleece, and winter boots"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/15" />
              <div className="absolute inset-0 p-5 flex flex-col justify-end items-start">
                <h1 className="text-[24px] font-black tracking-tight text-white leading-tight">
                  {t.homeTagline}
                </h1>
                <button
                  type="button"
                  onClick={() => {
                    setGridFilter("All");
                    setShopSearch("");
                    setShopView("grid");
                    window.scrollTo({ top: 0 });
                  }}
                  className="mt-3 bg-white text-[#111111] rounded-full px-5 py-2.5 text-[11px] font-bold tracking-wider uppercase flex items-center gap-1"
                >
                  {t.shopAllGear} <ChevronRight size={14} strokeWidth={2.5} />
                </button>
              </div>
            </div>

            {/* Clean Full-Width List Rows */}
            <div className={`mt-5 border-t border-b divide-y ${rowBorder}`}>
              <button
                type="button"
                onClick={() => {
                  setGridFilter("All");
                  setShopView("grid");
                  window.scrollTo({ top: 0 });
                }}
                className="w-full py-4 flex items-center justify-between text-left"
              >
                <span className="text-[15px] font-semibold">All ({PRODUCTS.length})</span>
                <ChevronRight size={18} className={mutedText} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setBackToTab("shop");
                  setShopView("about");
                  window.scrollTo({ top: 0 });
                }}
                className="w-full py-4 flex items-center justify-between text-left"
              >
                <span className="text-[15px] font-semibold">{t.aboutUs}</span>
                <ChevronRight size={18} className={mutedText} />
              </button>
            </div>
          </div>
        )}

        {/* TAB 2 SUB-VIEW: Filterable 2-Column Product Grid / Saved Favorites */}
        {tab === "shop" && (shopView === "grid" || shopView === "saved") && (
          <div>
            {shopView === "grid" && (
              <>
                <div className="px-3 pt-3">
                  <div
                    className={`h-10 rounded-full px-3.5 flex items-center gap-2 ${
                      dark ? "bg-neutral-900" : "bg-[#F4F4F5]"
                    }`}
                  >
                    <Search size={16} className={mutedText} aria-hidden="true" />
                    <input
                      type="text"
                      value={shopSearch}
                      onChange={(e) => setShopSearch(e.target.value)}
                      placeholder={t.searchPlaceholder}
                      className="flex-1 min-w-0 bg-transparent text-[13px] placeholder:text-neutral-500 focus:outline-none"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto px-3 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {GRID_FILTERS.map((f) => {
                    const active = gridFilter === f;
                    return (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setGridFilter(f)}
                        className={`px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider rounded-none whitespace-nowrap shrink-0 border ${
                          active
                            ? dark
                              ? "bg-white text-[#111111] border-white"
                              : "bg-[#1C1C1C] text-white border-[#1C1C1C]"
                            : dark
                            ? "bg-neutral-900 text-neutral-300 border-neutral-800"
                            : "bg-[#F4F4F5] text-[#111111] border-neutral-200"
                        }`}
                      >
                        {f === "Outerwear" ? "Jackets" : f === "Winter Boots" ? "Boots" : f === "Bags & Gear" ? "Bags" : f}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {gridProducts.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <p className="text-[14px] font-semibold">
                  {shopView === "saved" ? "No saved favorites yet." : "No matching products found."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShopSearch("");
                    setGridFilter("All");
                    setShopView("grid");
                  }}
                  className={`mt-4 px-5 py-2.5 rounded-full text-[12px] font-semibold ${
                    dark ? "bg-white text-[#111111]" : "bg-[#1C1C1C] text-white"
                  }`}
                >
                  Browse All Gear
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 px-3 pt-3">
                {gridProducts.map((p) => (
                  <MobileProductCard key={p.id} product={p} dark={dark} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2 / TAB 4 SUB-VIEW: About MOTIVE */}
        {tab === "shop" && shopView === "about" && (
          <div className="px-5 pt-6 space-y-4">
            <h1 className="text-[26px] font-black tracking-tight">About MOTIVE</h1>
            <p className={`text-[14px] leading-relaxed ${dark ? "text-neutral-300" : "text-neutral-700"}`}>
              MOTIVE exists to help you find what moves you. Every sneaker, insulated shell, fleece layer, winter boot, and daily pack in our catalog is curated for lasting utility and clean streetwear silhouette.
            </p>
            <p className={`text-[13px] leading-relaxed ${mutedText}`}>
              As an Amazon Associate, MOTIVE earns from qualifying purchases. Prices, sizing, and stock are confirmed directly on Amazon.
            </p>
          </div>
        )}

        {/* TAB 3: MOTIVE PASS */}
        {tab === "pass" && (
          <div className="px-4 pt-5 space-y-4">
            {/* Green Status Strip */}
            <div
              className={`rounded-xl px-4 py-3 flex items-center justify-between text-[12px] font-semibold border ${
                dark
                  ? "bg-emerald-950/60 border-emerald-800 text-emerald-200"
                  : "bg-emerald-50 border-emerald-200 text-emerald-900"
              }`}
            >
              <span className="flex items-center gap-1.5">
                {t.activeMember} <Check size={14} strokeWidth={2.5} />
              </span>
              <span className="text-[10px] font-black tracking-[0.16em] uppercase">
                TIER 1 VIP
              </span>
            </div>

            {/* Royal-Blue MOTIVE | MOTIVE PASS Member Card */}
            <div className="bg-[#1E3A8A] text-white rounded-xl p-6 flex flex-col justify-between min-h-[168px]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.18em] uppercase text-blue-100">
                  <span>MOTIVE</span>
                  <span className="opacity-50">|</span>
                  <span>MOTIVE PASS</span>
                </div>
                <CircularPassBadge size={44} />
              </div>
              <div className="mt-6">
                <p className="text-[20px] font-bold text-white leading-tight">{memberDisplayName}</p>
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-blue-200 mt-1">
                  TIER 1 COLLECTOR
                </p>
              </div>
            </div>

            {/* Interactive Accordion Rows */}
            <div className={`rounded-xl border divide-y overflow-hidden ${subCardBg} ${rowBorder}`}>
              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion((prev) => (prev === "about" ? null : "about"))}
                  aria-expanded={openAccordion === "about"}
                  className="w-full px-4 py-4 flex items-center justify-between text-left"
                >
                  <span className="flex items-center gap-2.5 text-[14px] font-semibold">
                    <Zap size={16} strokeWidth={2} className="text-amber-500" />
                    About MOTIVE Pass
                  </span>
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${mutedText} ${openAccordion === "about" ? "rotate-180" : ""}`}
                  />
                </button>
                {openAccordion === "about" && (
                  <p className={`px-4 pb-4 text-[13px] leading-relaxed ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
                    MOTIVE Pass connects you to curated seasonal rotations, saved drop lists, and direct links to verified Amazon listings with zero membership fees.
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion((prev) => (prev === "faqs" ? null : "faqs"))}
                  aria-expanded={openAccordion === "faqs"}
                  className="w-full px-4 py-4 flex items-center justify-between text-left"
                >
                  <span className="flex items-center gap-2.5 text-[14px] font-semibold">
                    <Lock size={16} strokeWidth={2} className="text-blue-600" />
                    MOTIVE Pass FAQs
                  </span>
                  <ChevronDown
                    size={18}
                    className={`transition-transform ${mutedText} ${openAccordion === "faqs" ? "rotate-180" : ""}`}
                  />
                </button>
                {openAccordion === "faqs" && (
                  <div className={`px-4 pb-4 space-y-2.5 text-[13px] leading-relaxed ${dark ? "text-neutral-300" : "text-neutral-600"}`}>
                    <p>
                      <strong className={dark ? "text-white" : "text-[#111111]"}>Is MOTIVE Pass free?</strong>{" "}
                      Yes, joining MOTIVE Pass is completely free for every shopper.
                    </p>
                    <p>
                      <strong className={dark ? "text-white" : "text-[#111111]"}>Where do orders ship from?</strong>{" "}
                      Every Buy on Amazon link opens the product directly on Amazon for checkout, sizing, and shipping.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: ACCOUNT */}
        {tab === "account" && (
          <div className="px-4 pt-5 space-y-6">
            <h1 className="text-[26px] font-black tracking-tight">{t.myAccount}</h1>

            {/* Royal-Blue MOTIVE | MOTIVE PASS Card */}
            <div className="bg-[#1E3A8A] text-white rounded-xl p-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.18em] uppercase text-blue-100">
                  <span>MOTIVE</span>
                  <span className="opacity-50">|</span>
                  <span>MOTIVE PASS</span>
                </div>
                <p className="text-[16px] font-bold mt-1.5 truncate">
                  {user ? memberDisplayName : "Guest Member"}
                </p>
                {user?.email && (
                  <p className="text-[12px] text-blue-200 truncate">{user.email}</p>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  if (user) signOut();
                  setStage("signin");
                }}
                className="bg-white text-[#1E3A8A] text-[12px] font-bold px-4 py-2 rounded-full whitespace-nowrap shrink-0"
              >
                {user ? t.signOut : t.signIn}
              </button>
            </div>

            {/* Saved Favorites Row */}
            <div className={`border-t border-b divide-y ${rowBorder}`}>
              <button
                type="button"
                onClick={() => {
                  setBackToTab("account");
                  setTab("shop");
                  setShopView("saved");
                  window.scrollTo({ top: 0 });
                }}
                className="w-full py-4 flex items-center justify-between text-left"
              >
                <span className="text-[15px] font-semibold">
                  {t.savedFavorites} ({saved.length})
                </span>
                <ChevronRight size={18} className={mutedText} />
              </button>
            </div>

            {/* Settings Section */}
            <div>
              <h2 className={`text-[12px] font-bold uppercase tracking-wider mb-2 ${mutedText}`}>
                {t.settings}
              </h2>
              <div className={`rounded-xl border divide-y overflow-hidden ${subCardBg} ${rowBorder}`}>
                <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                  <span className="text-[14px] font-medium">{t.appearance}</span>
                  <div className={`flex p-0.5 rounded-full ${dark ? "bg-neutral-800" : "bg-[#F4F4F5]"}`}>
                    {(["light", "dark"] as MobileTheme[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setTheme(mode)}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold capitalize transition-colors ${
                          theme === mode
                            ? dark
                              ? "bg-white text-[#111111]"
                              : "bg-[#111111] text-white"
                            : mutedText
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                  <span className="text-[14px] font-medium">{t.language}</span>
                  <div className={`flex p-0.5 rounded-full ${dark ? "bg-neutral-800" : "bg-[#F4F4F5]"}`}>
                    {(["EN", "ES"] as MobileLang[]).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setLang(code)}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                          lang === code
                            ? dark
                              ? "bg-white text-[#111111]"
                              : "bg-[#111111] text-white"
                            : mutedText
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setBackToTab("account");
                    setTab("shop");
                    setShopView("about");
                    window.scrollTo({ top: 0 });
                  }}
                  className="w-full px-4 py-3.5 flex items-center justify-between text-left"
                >
                  <span className="text-[14px] font-medium">{t.aboutMotive}</span>
                  <ChevronRight size={18} className={mutedText} />
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Fixed 4-Tab Bottom App Bar */}
      <nav
        aria-label="Mobile navigation"
        className={`fixed bottom-0 inset-x-0 h-16 border-t grid grid-cols-4 z-40 ${surfaceBar}`}
      >
        <button
          type="button"
          onClick={() => {
            setTab("home");
            window.scrollTo({ top: 0 });
          }}
          className={`flex flex-col items-center justify-center gap-1 ${
            tab === "home" ? (dark ? "text-white" : "text-[#111111]") : mutedText
          }`}
        >
          <TabHomeIcon active={tab === "home"} dark={dark} />
          <span className="text-[10px] font-semibold tracking-wide">{t.tabHome}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setTab("shop");
            setShopView("root");
            window.scrollTo({ top: 0 });
          }}
          className={`flex flex-col items-center justify-center gap-1 ${
            tab === "shop" ? (dark ? "text-white" : "text-[#111111]") : mutedText
          }`}
        >
          <Search size={20} strokeWidth={tab === "shop" ? 2.2 : 1.6} />
          <span className="text-[10px] font-semibold tracking-wide">{t.tabShop}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setTab("pass");
            window.scrollTo({ top: 0 });
          }}
          className={`flex flex-col items-center justify-center gap-1 ${
            tab === "pass" ? (dark ? "text-white" : "text-[#111111]") : mutedText
          }`}
        >
          <Shield size={20} strokeWidth={tab === "pass" ? 2.2 : 1.6} />
          <span className="text-[10px] font-semibold tracking-wide">{t.tabPass}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setTab("account");
            window.scrollTo({ top: 0 });
          }}
          className={`flex flex-col items-center justify-center gap-1 ${
            tab === "account" ? (dark ? "text-white" : "text-[#111111]") : mutedText
          }`}
        >
          <User size={20} strokeWidth={tab === "account" ? 2.2 : 1.6} />
          <span className="text-[10px] font-semibold tracking-wide">{t.tabAccount}</span>
        </button>
      </nav>
    </div>
  );
}
