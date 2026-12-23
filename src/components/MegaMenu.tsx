import { useEffect, useState } from "react";
import { useStore } from "../context/StoreContext";

import giftGuidesImg from "../assets/images/gift_guides_card_1798033057622.jpg";
import exploreCatalogImg from "../assets/images/explore_catalog_card_1798033058672.jpg";
import archiveCollabImg from "../assets/images/archive_collab_banner_1798033059309.jpg";
import winterJacketsImg from "../assets/images/winter_jackets_tile_1798033059201.jpg";
import winterBootsImg from "../assets/images/winter_boots_tile_1798033060290.jpg";
import dailyRotationImg from "../assets/images/daily_rotation_banner_1798033060176.jpg";

interface MenuLink {
  label: string;
  category?: string | null;
  query?: string;
}

interface MenuColumn {
  heading: string;
  links: MenuLink[];
}

interface FeaturedCard {
  title: string;
  image: string;
  alt: string;
  category?: string | null;
  query?: string;
}

interface StandardMenuConfig {
  shopAllLabel: string;
  shopAllAction: MenuLink;
  columns: MenuColumn[];
  featured: FeaturedCard;
}

const STANDARD_MENUS: Record<string, StandardMenuConfig> = {
  "Shop the Season": {
    shopAllLabel: "Shop All Season Picks",
    shopAllAction: { label: "Shop All Season Picks", category: "Shop the Season" },
    columns: [
      {
        heading: "Featured Edits",
        links: [
          { label: "New Arrivals", category: "Shop the Season" },
          { label: "Holiday Favorites", category: "Shop the Season" },
          { label: "MOTIVE // ARCHIVE", category: "Shop the Season" },
          { label: "Full Catalog", category: "Shop All" },
        ],
      },
      {
        heading: "Jackets & Vests",
        links: [
          { label: "Insulated Puffers", query: "Puffer" },
          { label: "Retro Nuptse", query: "Nuptse" },
          { label: "Cold-Weather Parkas", query: "Parka" },
          { label: "All Jackets", query: "Jacket" },
        ],
      },
      {
        heading: "Footwear",
        links: [
          { label: "All Footwear", category: "Footwear" },
          { label: "Retro Sneakers", query: "Retro" },
          { label: "Daily Court Pairs", query: "Dunk" },
          { label: "Kids' Court", query: "Kids'" },
        ],
      },
      {
        heading: "Activity",
        links: [
          { label: "Street Rotation", category: "Shop All" },
          { label: "Winter Weather", query: "The North Face" },
          { label: "Daily Carry", query: "Backpack" },
          { label: "Essentials", query: "Nike" },
        ],
      },
    ],
    featured: {
      title: "Explore Archive",
      image: archiveCollabImg,
      alt: "Editorial puffer jacket silhouette in coastal mist",
      category: "Shop the Season",
    },
  },
  "Men's": {
    shopAllLabel: "Shop All Men's",
    shopAllAction: { label: "Shop All Men's", category: "Men's" },
    columns: [
      {
        heading: "Jackets & Vests",
        links: [
          { label: "Puffer Jackets", query: "Nuptse" },
          { label: "Winter Parkas", query: "Parka" },
          { label: "All Outerwear", query: "The North Face" },
        ],
      },
      {
        heading: "Tops & Fleece",
        links: [
          { label: "Hoodies & Fleece", query: "Hoodie" },
          { label: "Tech Fleece", query: "Fleece" },
          { label: "Heavyweight Layers", query: "Champion" },
        ],
      },
      {
        heading: "Bottoms & Accessories",
        links: [
          { label: "Joggers", query: "Joggers" },
          { label: "Beanies & Hats", query: "Hat" },
          { label: "Crew Socks", query: "Socks" },
        ],
      },
      {
        heading: "Footwear",
        links: [
          { label: "All Footwear", category: "Footwear" },
          { label: "Jordan Retro", query: "Jordan" },
          { label: "Nike Dunks", query: "Dunk" },
        ],
      },
    ],
    featured: {
      title: "Men's Snow",
      image: archiveCollabImg,
      alt: "Men's matte black winter puffer jacket editorial",
      query: "The North Face",
    },
  },
  "Women's": {
    shopAllLabel: "Shop All Women's",
    shopAllAction: { label: "Shop All Women's", category: "Women's" },
    columns: [
      {
        heading: "Jackets & Vests",
        links: [
          { label: "Insulated Shells", query: "Jacket" },
          { label: "Retro Nuptse", query: "Nuptse" },
          { label: "Long Parkas", query: "Parka" },
        ],
      },
      {
        heading: "Tops & Fleece",
        links: [
          { label: "Everyday Hoodies", query: "Hoodie" },
          { label: "Soft Fleece", query: "Fleece" },
          { label: "Seasonal Layers", category: "Shop the Season" },
        ],
      },
      {
        heading: "Footwear & Accessories",
        links: [
          { label: "All Footwear", category: "Footwear" },
          { label: "Knit Beanies", query: "Hat" },
          { label: "Crew Socks", query: "Socks" },
        ],
      },
      {
        heading: "Activity",
        links: [
          { label: "City Commute", query: "Backpack" },
          { label: "Cold Weather", query: "The North Face" },
          { label: "Daily Rotation", category: "Women's" },
        ],
      },
    ],
    featured: {
      title: "Women's Snow",
      image: winterJacketsImg,
      alt: "Women's olive-charcoal insulated winter shell jacket",
      query: "Jacket",
    },
  },
  "Kids'": {
    shopAllLabel: "Shop All Kids'",
    shopAllAction: { label: "Shop All Kids'", category: "Kids'" },
    columns: [
      {
        heading: "Jackets & Vests",
        links: [
          { label: "Kids' Puffers", query: "Kids' Puffer" },
          { label: "Winter Outerwear", category: "Kids'" },
        ],
      },
      {
        heading: "Footwear",
        links: [
          { label: "Court Sneakers", query: "Kids' Court" },
          { label: "All Kids' Picks", category: "Kids'" },
        ],
      },
      {
        heading: "Activity",
        links: [
          { label: "School Mornings", query: "Kids' Puffer" },
          { label: "Everyday Play", query: "Kids' Court" },
          { label: "Gift Guides", category: "Shop the Season" },
        ],
      },
    ],
    featured: {
      title: "Kids' Snow",
      image: giftGuidesImg,
      alt: "Curated winter essentials flat lay",
      category: "Kids'",
    },
  },
  Footwear: {
    shopAllLabel: "Shop All Footwear",
    shopAllAction: { label: "Shop All Footwear", category: "Footwear" },
    columns: [
      {
        heading: "By Style",
        links: [
          { label: "High-Tops", query: "High" },
          { label: "Low-Tops", query: "Low" },
          { label: "Retro Basketball", query: "Retro" },
        ],
      },
      {
        heading: "By Brand",
        links: [
          { label: "Jordan", query: "Jordan" },
          { label: "Nike", query: "Nike" },
        ],
      },
      {
        heading: "Sizing & Picks",
        links: [
          { label: "Men's & Women's", category: "Footwear" },
          { label: "Kids' Footwear", query: "Kids' Court" },
          { label: "Crew Socks", query: "Socks" },
        ],
      },
    ],
    featured: {
      title: "Winter Boots",
      image: winterBootsImg,
      alt: "Rugged matte black and stone gray winter boots on basalt rock",
      category: "Footwear",
    },
  },
  "Bags & Gear": {
    shopAllLabel: "Shop All Bags & Gear",
    shopAllAction: { label: "Shop All Bags & Gear", category: "Bags & Gear" },
    columns: [
      {
        heading: "Backpacks & Carry",
        links: [
          { label: "Classic Backpacks", query: "Backpack" },
          { label: "Herschel Carry", query: "Herschel" },
        ],
      },
      {
        heading: "Technical Outerwear",
        links: [
          { label: "1996 Retro Nuptse", query: "Nuptse" },
          { label: "McMurdo Parka", query: "Parka" },
          { label: "Kids' Puffer", query: "Kids' Puffer" },
        ],
      },
      {
        heading: "Accessories",
        links: [
          { label: "Watch Hats & Beanies", query: "Hat" },
          { label: "Everyday Socks", query: "Socks" },
          { label: "All Bags & Gear", category: "Bags & Gear" },
        ],
      },
    ],
    featured: {
      title: "Shop Travel",
      image: exploreCatalogImg,
      alt: "Minimalist showroom displaying structured backpacks and outerwear",
      category: "Bags & Gear",
    },
  },
  "About Us": {
    shopAllLabel: "About MOTIVE",
    shopAllAction: { label: "About MOTIVE", category: "About Us" },
    columns: [
      {
        heading: "Our Store",
        links: [
          { label: "Our Philosophy", category: "About Us" },
          { label: "How Curation Works", category: "About Us" },
          { label: "Affiliate Disclosure", category: "About Us" },
        ],
      },
      {
        heading: "Explore",
        links: [
          { label: "Shop the Season", category: "Shop the Season" },
          { label: "Full Catalog", category: "Shop All" },
        ],
      },
      {
        heading: "Support",
        links: [
          { label: "Shipping & Returns", category: "About Us" },
          { label: "Size Reference", category: "About Us" },
          { label: "Help", category: "About Us" },
        ],
      },
    ],
    featured: {
      title: "Explore Archive",
      image: dailyRotationImg,
      alt: "Editorial lookbook shot across warm brutalist concrete plaza",
      category: "About Us",
    },
  },
};

const SALE_CARDS: FeaturedCard[] = [
  {
    title: "Women's Sale",
    image: winterJacketsImg,
    alt: "Women's winter outerwear sale",
    category: "Sale",
  },
  {
    title: "Men's Sale",
    image: archiveCollabImg,
    alt: "Men's outerwear and puffer sale",
    category: "Sale",
  },
  {
    title: "Kids' Sale",
    image: giftGuidesImg,
    alt: "Kids' winter gear sale",
    category: "Sale",
  },
  {
    title: "Footwear Sale",
    image: winterBootsImg,
    alt: "Footwear and winter boots sale",
    category: "Sale",
  },
];

export default function MegaMenu({
  activeMenu,
  onClose,
}: {
  activeMenu: string | null;
  onClose: () => void;
}) {
  const { setCategory, setQuery, closeLocation } = useStore();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!activeMenu) {
      setVisible(false);
      return;
    }
    const raf = requestAnimationFrame(() => setVisible(true));
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeMenu, onClose]);

  if (!activeMenu) return null;

  const navigate = (item: { category?: string | null; query?: string }) => {
    closeLocation();
    if (item.query) {
      setCategory(null);
      setQuery(item.query);
    } else if (item.category !== undefined) {
      setQuery("");
      setCategory(item.category);
    }
    onClose();
    setTimeout(() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }), 0);
  };

  const standard = STANDARD_MENUS[activeMenu];

  return (
    <div className="hidden lg:block">
      {/* Subtle backdrop dim below the mega-menu */}
      <div
        className={`absolute inset-x-0 top-full h-screen bg-black/35 z-30 transition-opacity duration-150 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Full-width white mega-menu panel */}
      <div
        role="region"
        aria-label={`${activeMenu} menu`}
        className={`absolute left-0 right-0 top-full z-40 bg-white border-t border-b border-neutral-200 shadow-xl transition-opacity duration-150 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        {activeMenu === "Sale" ? (
          <div className="max-w-7xl mx-auto px-10 py-9">
            <div className="grid grid-cols-4 gap-5">
              {SALE_CARDS.map((card) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => navigate(card)}
                  className="group text-left"
                >
                  <div className="w-full aspect-[3/4] bg-[#F4F4F5] rounded-none overflow-hidden">
                    <img
                      src={card.image}
                      alt={card.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <p className="text-[13px] font-semibold text-[#111111] mt-2.5 group-hover:underline">
                    {card.title}
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          standard && (
            <div className="max-w-7xl mx-auto px-10 py-9 grid grid-cols-12 gap-8">
              <div className="col-span-9">
                <button
                  type="button"
                  onClick={() => navigate(standard.shopAllAction)}
                  className="text-[13px] font-semibold text-[#111111] underline underline-offset-4 hover:text-neutral-600 transition-colors"
                >
                  {standard.shopAllLabel}
                </button>

                <div
                  className={`grid gap-8 mt-6 ${
                    standard.columns.length === 4 ? "grid-cols-4" : "grid-cols-3"
                  }`}
                >
                  {standard.columns.map((col) => (
                    <div key={col.heading}>
                      <h3 className="text-[12px] font-bold text-[#111111] mb-3">{col.heading}</h3>
                      <ul className="space-y-2">
                        {col.links.map((link) => (
                          <li key={link.label}>
                            <button
                              type="button"
                              onClick={() => navigate(link)}
                              className="text-[12px] text-neutral-600 hover:text-black transition-colors text-left"
                            >
                              {link.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-span-3">
                <button
                  type="button"
                  onClick={() => navigate(standard.featured)}
                  className="group block w-full text-left"
                >
                  <div className="w-full aspect-[3/4] bg-[#F4F4F5] rounded-none overflow-hidden">
                    <img
                      src={standard.featured.image}
                      alt={standard.featured.alt}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <p className="text-[13px] font-semibold text-[#111111] mt-2.5 group-hover:underline">
                    {standard.featured.title}
                  </p>
                </button>
              </div>
            </div>
          )
        )}
      </div>
    </div>
  );
}
