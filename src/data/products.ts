import type { Product } from "../types/product";

/**
 * MOTIVE catalog
 * ───────────────
 * This is the ONLY file you need to touch to add, remove, or edit products.
 * There is no admin panel on purpose — paste a new item in here, or drop a
 * fresh array in chat, and ask me to push the update.
 *
 * - `url`     your SiteStripe affiliate link (amzn.to/...). Placeholder
 *             entries point to a plain Amazon search and earn nothing.
 * - `image`   a product photo you have the right to use. Leave "" to show
 *             a studio placeholder box instead (never scrape Amazon photos —
 *             it isn't allowed under the Associates Program policies).
 * - `forKids` set true to also list the item under Kids'.
 * - `isNew`   set true to list it under "Shop the Season".
 * - `onSale`  only set true once you've personally confirmed a live discount.
 */
const amazonSearch = (q: string) => `https://www.amazon.com/s?k=${encodeURIComponent(q)}`;

export const PRODUCTS: Product[] = [
  {
    id: "aj1-retro-high-og",
    category: "Footwear",
    brand: "Jordan",
    title: "Air Jordan 1 Retro High OG",
    note: "Let it lead: straight-leg denim and a plain overshirt.",
    isNew: true,
    colorways: ["#111111", "#C8102E", "#F4F4F5"],
    sizes: ["8", "9", "9.5", "10", "10.5", "11", "12"],
    image: "",
    url: amazonSearch("Jordan Air Jordan 1 Retro High OG"),
  },
  {
    id: "dunk-low-retro",
    category: "Footwear",
    brand: "Nike",
    title: "Dunk Low Retro",
    note: "Works with wide cargos or pleated trousers.",
    colorways: ["#FFFFFF", "#111111"],
    sizes: ["7", "8", "9", "10", "11", "12"],
    image: "",
    url: amazonSearch("Nike Dunk Low Retro"),
  },
  {
    id: "jordan-4-retro",
    category: "Footwear",
    brand: "Jordan",
    title: "Jordan 4 Retro",
    note: "A chunky shape that balances relaxed pants.",
    isNew: true,
    colorways: ["#111111", "#9CA3AF"],
    sizes: ["8", "9", "10", "11", "12"],
    image: "",
    url: amazonSearch("Jordan 4 Retro"),
  },
  {
    id: "kids-court-sneakers",
    category: "Footwear",
    brand: "Nike",
    title: "Kids' Court Sneakers",
    note: "An everyday pair for play.",
    forKids: true,
    colorways: ["#FFFFFF", "#C8102E"],
    sizes: ["11C", "12C", "13C", "1Y", "2Y", "3Y"],
    image: "",
    url: amazonSearch("Nike Kids Court Sneakers"),
  },
  {
    id: "1996-retro-nuptse",
    category: "Bags & Gear",
    brand: "The North Face",
    title: "1996 Retro Nuptse Jacket",
    note: "Volume up top, so go slimmer below.",
    isNew: true,
    colorways: ["#111111", "#F4F4F5"],
    sizes: ["XS", "S", "M", "L", "XL"],
    image: "",
    url: amazonSearch("The North Face 1996 Retro Nuptse Jacket"),
  },
  {
    id: "mcmurdo-parka",
    category: "Bags & Gear",
    brand: "The North Face",
    title: "McMurdo Parka",
    note: "A long layer over knitwear and boots.",
    colorways: ["#111111"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "",
    url: amazonSearch("The North Face McMurdo Parka"),
  },
  {
    id: "kids-puffer-jacket",
    category: "Bags & Gear",
    brand: "The North Face",
    title: "Kids' Puffer Jacket",
    note: "A warm top layer for school mornings.",
    forKids: true,
    colorways: ["#C8102E", "#111111"],
    sizes: ["XS", "S", "M", "L"],
    image: "",
    url: amazonSearch("The North Face Kids Puffer Jacket"),
  },
  {
    id: "reverse-weave-hoodie",
    category: "Men's",
    brand: "Champion",
    title: "Reverse Weave Hoodie",
    note: "A dense base layer that holds its shape.",
    colorways: ["#9CA3AF", "#111111", "#F4F4F5"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    image: "",
    url: amazonSearch("Champion Reverse Weave Hoodie"),
  },
  {
    id: "tech-fleece-joggers",
    category: "Men's",
    brand: "Nike",
    title: "Tech Fleece Joggers",
    note: "A tapered base for sneakers and a shell.",
    isNew: true,
    colorways: ["#111111", "#9CA3AF"],
    sizes: ["S", "M", "L", "XL"],
    image: "",
    url: amazonSearch("Nike Tech Fleece Joggers"),
  },
  {
    id: "classic-backpack",
    category: "Bags & Gear",
    brand: "Herschel",
    title: "Classic Backpack",
    note: "A quiet carry for daily miles.",
    colorways: ["#111111", "#9CA3AF", "#C8102E"],
    image: "",
    url: amazonSearch("Herschel Classic Backpack"),
  },
  {
    id: "acrylic-watch-hat",
    category: "Men's",
    brand: "Carhartt",
    title: "Acrylic Watch Hat",
    note: "The finishing piece for a puffer.",
    colorways: ["#111111", "#9CA3AF"],
    image: "",
    url: amazonSearch("Carhartt Acrylic Watch Hat"),
  },
  {
    id: "cushioned-crew-socks",
    category: "Men's",
    brand: "Nike",
    title: "Everyday Cushioned Crew Socks",
    note: "A clean layer between hem and shoe.",
    colorways: ["#FFFFFF", "#111111"],
    image: "",
    url: amazonSearch("Nike Everyday Cushioned Crew Socks"),
  },
];
