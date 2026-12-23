import type { Category, Product } from "../types/product";
import studioSneakerLow from "../assets/images/studio_sneaker_low_1798041589076.jpg";
import studioSneakerRunner from "../assets/images/studio_sneaker_runner_1798041590341.jpg";
import studioPufferJacket from "../assets/images/studio_puffer_jacket_1798041590443.jpg";
import studioFleecePullover from "../assets/images/studio_fleece_pullover_1798041590202.jpg";
import studioWinterBoot from "../assets/images/studio_winter_boot_1798041591616.jpg";
import studioDaypackBag from "../assets/images/studio_daypack_bag_1798041591213.jpg";

/**
 * MOTIVE catalog. Add a row: [category, brand, title, isKids?].
 * Images use studio product photography bundled from src/assets/images.
 */
const TAG = "curatearchive-20";
const RUNNER_RE = /max|pegasus|vomero|ultraboost|530|2002r|9060|gel|clifton|cloud/i;

function studioPhoto(category: Category, title: string): string {
  if (category === "Outerwear") return studioPufferJacket;
  if (category === "Fleece") return studioFleecePullover;
  if (category === "Winter Boots") return studioWinterBoot;
  if (category === "Bags & Gear") return studioDaypackBag;
  if (category === "Footwear") {
    return RUNNER_RE.test(title) ? studioSneakerRunner : studioSneakerLow;
  }
  return studioSneakerLow;
}

function amazonSearchUrl(search: string): string {
  return `https://www.amazon.com/s?k=${encodeURIComponent(search).replace(/%20/g, "+")}&tag=${TAG}`;
}

const ROWS: [Category, string, string, boolean?][] = [
  ["Footwear", "Nike", "Air Force 1 '07"],
  ["Footwear", "Nike", "Dunk Low Retro"],
  ["Footwear", "Nike", "Air Max 90"],
  ["Footwear", "Nike", "Air Max 97"],
  ["Footwear", "Nike", "Blazer Mid '77"],
  ["Footwear", "Nike", "Pegasus 41"],
  ["Footwear", "Nike", "Vomero 5"],
  ["Footwear", "adidas", "Samba OG"],
  ["Footwear", "adidas", "Gazelle"],
  ["Footwear", "adidas", "Campus 00s"],
  ["Footwear", "adidas", "Superstar"],
  ["Footwear", "adidas", "Stan Smith"],
  ["Footwear", "adidas", "Ultraboost 1.0"],
  ["Footwear", "Jordan", "Air Jordan 1 Retro High OG"],
  ["Footwear", "Jordan", "Air Jordan 4 Retro"],
  ["Footwear", "Jordan", "Air Jordan 3 Retro"],
  ["Footwear", "New Balance", "550"],
  ["Footwear", "New Balance", "530"],
  ["Footwear", "New Balance", "2002R"],
  ["Footwear", "New Balance", "9060"],
  ["Footwear", "ASICS", "GEL-Kayano 14"],
  ["Footwear", "ASICS", "GEL-1130"],
  ["Footwear", "Puma", "Suede Classic"],
  ["Footwear", "Puma", "Speedcat OG"],
  ["Footwear", "Converse", "Chuck 70 High"],
  ["Footwear", "Vans", "Old Skool"],
  ["Footwear", "HOKA", "Clifton 9"],
  ["Footwear", "On", "Cloud 5"],
  ["Outerwear", "The North Face", "1996 Retro Nuptse Jacket"],
  ["Outerwear", "The North Face", "McMurdo Parka"],
  ["Outerwear", "The North Face", "Antora Rain Jacket"],
  ["Outerwear", "The North Face", "Denali Jacket"],
  ["Outerwear", "The North Face", "Gotham Jacket"],
  ["Outerwear", "The North Face", "Mountain Light Jacket"],
  ["Outerwear", "Patagonia", "Torrentshell 3L Jacket"],
  ["Outerwear", "Patagonia", "Nano Puff Jacket"],
  ["Outerwear", "Patagonia", "Down Sweater"],
  ["Outerwear", "Patagonia", "Jackson Glacier Parka"],
  ["Outerwear", "Columbia", "Watertight II Jacket"],
  ["Outerwear", "Columbia", "Powder Lite Jacket"],
  ["Outerwear", "Columbia", "Bugaboo II Interchange Jacket"],
  ["Outerwear", "Carhartt", "Active Jacket J130"],
  ["Outerwear", "Carhartt", "Detroit Jacket"],
  ["Outerwear", "Carhartt", "Chore Coat"],
  ["Outerwear", "Arc'teryx", "Beta Jacket"],
  ["Outerwear", "Arc'teryx", "Atom Hoody"],
  ["Outerwear", "Canada Goose", "Expedition Parka"],
  ["Outerwear", "Canada Goose", "Chilliwack Bomber"],
  ["Outerwear", "Marmot", "PreCip Eco Jacket"],
  ["Outerwear", "Levi's", "Trucker Jacket"],
  ["Outerwear", "Alpha Industries", "MA-1 Bomber Jacket"],
  ["Outerwear", "Helly Hansen", "Crew Sailing Jacket"],
  ["Fleece", "Patagonia", "Better Sweater Jacket"],
  ["Fleece", "Patagonia", "Better Sweater Quarter Zip"],
  ["Fleece", "Patagonia", "Synchilla Snap-T Pullover"],
  ["Fleece", "Patagonia", "Retro-X Jacket"],
  ["Fleece", "Patagonia", "R1 Air Hoody"],
  ["Fleece", "Patagonia", "Los Gatos Quarter Zip"],
  ["Fleece", "The North Face", "Denali 2 Fleece"],
  ["Fleece", "The North Face", "Campshire Hoodie"],
  ["Fleece", "The North Face", "TKA Glacier Quarter Zip"],
  ["Fleece", "The North Face", "Extreme Pile Pullover"],
  ["Fleece", "The North Face", "Cragmont Fleece Jacket"],
  ["Fleece", "Columbia", "Steens Mountain Full Zip"],
  ["Fleece", "Columbia", "Benton Springs Full Zip"],
  ["Fleece", "Columbia", "Fast Trek II Fleece"],
  ["Fleece", "Nike", "Tech Fleece Joggers"],
  ["Fleece", "Nike", "Tech Fleece Windrunner Hoodie"],
  ["Fleece", "Nike", "Club Fleece Hoodie"],
  ["Fleece", "adidas", "Essentials Fleece Hoodie"],
  ["Fleece", "Carhartt", "Sherpa Lined Zip Sweatshirt"],
  ["Fleece", "Carhartt", "Midweight Hooded Sweatshirt"],
  ["Fleece", "Champion", "Reverse Weave Hoodie"],
  ["Fleece", "Champion", "Powerblend Fleece Joggers"],
  ["Fleece", "Arc'teryx", "Kyanite Jacket"],
  ["Fleece", "L.L.Bean", "Sherpa Fleece Pullover"],
  ["Winter Boots", "Timberland", "6-Inch Premium Waterproof Boot"],
  ["Winter Boots", "Timberland", "White Ledge Waterproof Boot"],
  ["Winter Boots", "Timberland", "Mt. Maddsen Mid Boot"],
  ["Winter Boots", "UGG", "Classic Short II Boot"],
  ["Winter Boots", "UGG", "Classic Ultra Mini Boot"],
  ["Winter Boots", "UGG", "Tasman Slipper"],
  ["Winter Boots", "UGG", "Neumel Boot"],
  ["Winter Boots", "UGG", "Adirondack III Boot"],
  ["Winter Boots", "Sorel", "Caribou Boot"],
  ["Winter Boots", "Sorel", "1964 Pac Nylon Boot"],
  ["Winter Boots", "Sorel", "Joan of Arctic Boot"],
  ["Winter Boots", "The North Face", "ThermoBall Traction Bootie"],
  ["Winter Boots", "The North Face", "Chilkat V 400 Boot"],
  ["Winter Boots", "Columbia", "Bugaboot III Boot"],
  ["Winter Boots", "Columbia", "Newton Ridge Plus Boot"],
  ["Winter Boots", "Merrell", "Thermo Chill Waterproof Boot"],
  ["Winter Boots", "Merrell", "Moab 3 Mid Waterproof Boot"],
  ["Winter Boots", "Bogs", "Classic High Boot"],
  ["Winter Boots", "Kamik", "Nation Plus Boot"],
  ["Winter Boots", "Dr. Martens", "1460 Boot"],
  ["Winter Boots", "Dr. Martens", "2976 Chelsea Boot"],
  ["Winter Boots", "Blundstone", "585 Chelsea Boot"],
  ["Winter Boots", "KEEN", "Targhee III Mid Boot"],
  ["Winter Boots", "Muck Boot", "Arctic Sport Boot"],
  ["Bags & Gear", "The North Face", "Borealis Backpack"],
  ["Bags & Gear", "The North Face", "Jester Backpack"],
  ["Bags & Gear", "The North Face", "Recon Backpack"],
  ["Bags & Gear", "The North Face", "Base Camp Duffel"],
  ["Bags & Gear", "Patagonia", "Black Hole Duffel 55L"],
  ["Bags & Gear", "Patagonia", "Refugio Daypack 26L"],
  ["Bags & Gear", "Patagonia", "Atom Sling 8L"],
  ["Bags & Gear", "Herschel", "Classic Backpack"],
  ["Bags & Gear", "Herschel", "Little America Backpack"],
  ["Bags & Gear", "JanSport", "SuperBreak Plus Backpack"],
  ["Bags & Gear", "JanSport", "Right Pack"],
  ["Bags & Gear", "Osprey", "Daylite Plus Pack"],
  ["Bags & Gear", "Osprey", "Farpoint 40 Pack"],
  ["Bags & Gear", "Carhartt", "Acrylic Watch Hat"],
  ["Bags & Gear", "Carhartt", "Legacy Backpack"],
  ["Bags & Gear", "Nike", "Brasilia Duffel"],
  ["Bags & Gear", "Nike", "Everyday Cushioned Crew Socks"],
  ["Bags & Gear", "Fjallraven", "Kanken Backpack"],
  ["Bags & Gear", "adidas", "Defender Duffel"],
  ["Bags & Gear", "lululemon", "Everywhere Belt Bag"],
  ["Bags & Gear", "Hydro Flask", "32 oz Wide Mouth Bottle"],
  ["Bags & Gear", "YETI", "Rambler 26 oz Bottle"],
  ["Bags & Gear", "Stanley", "Quencher H2.0 Tumbler"],
  ["Bags & Gear", "Darn Tough", "Hiker Micro Crew Socks"],
  ["Footwear", "Nike", "Kids' Air Force 1", true],
  ["Footwear", "Nike", "Kids' Dunk Low", true],
  ["Footwear", "Nike", "Kids' Air Max 90", true],
  ["Footwear", "Nike", "Kids' Court Borough Low", true],
  ["Footwear", "adidas", "Kids' Samba", true],
  ["Footwear", "adidas", "Kids' Superstar", true],
  ["Footwear", "New Balance", "Kids' 574", true],
  ["Footwear", "New Balance", "Kids' 530", true],
  ["Footwear", "Converse", "Kids' Chuck Taylor All Star", true],
  ["Footwear", "Vans", "Kids' Old Skool", true],
  ["Outerwear", "The North Face", "Kids' 1996 Retro Nuptse Jacket", true],
  ["Outerwear", "The North Face", "Kids' Antora Rain Jacket", true],
  ["Outerwear", "Columbia", "Kids' Watertight Jacket", true],
  ["Outerwear", "Patagonia", "Kids' Down Sweater", true],
  ["Fleece", "The North Face", "Kids' Glacier Fleece", true],
  ["Fleece", "Columbia", "Kids' Steens Mountain Fleece", true],
  ["Fleece", "Patagonia", "Kids' Synchilla Snap-T", true],
  ["Fleece", "Nike", "Kids' Tech Fleece Hoodie", true],
  ["Winter Boots", "UGG", "Kids' Classic II Boot", true],
  ["Winter Boots", "Sorel", "Kids' Yoot Pac Boot", true],
  ["Winter Boots", "Timberland", "Kids' 6-Inch Boot", true],
  ["Winter Boots", "Columbia", "Kids' Bugaboot Boot", true],
  ["Bags & Gear", "The North Face", "Kids' Borealis Backpack", true],
  ["Bags & Gear", "JanSport", "Half Pint Mini Backpack", true],
];

const seen: Record<string, number> = {};

export const PRODUCTS: Product[] = ROWS.map(([category, brand, title, forKids]) => {
  const search = title.startsWith("Kids'") ? `${brand} ${title}` : `${brand} ${title}${forKids ? " Kids" : ""}`;
  seen[category] = (seen[category] ?? 0) + 1;
  return {
    id: `${brand} ${title}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    category,
    brand,
    title,
    forKids,
    isNew: seen[category] <= 6,
    note: "Check sizes, colors and current price on Amazon.",
    image: studioPhoto(category, title),
    url: amazonSearchUrl(search),
  };
});
