import type { Category, Product } from "../types/product";

import studioAf1White from "../assets/images/studio_af1_white_1798047781684.jpg";
import studioDunkPanda from "../assets/images/studio_dunk_panda_1798047782404.jpg";
import studioSambaOg from "../assets/images/studio_samba_og_1798047782800.jpg";
import studioNb550 from "../assets/images/studio_nb_550_1798047783405.jpg";
import studioSneakerLow from "../assets/images/studio_sneaker_low_1798041589076.jpg";
import studioSneakerRunner from "../assets/images/studio_sneaker_runner_1798041590341.jpg";
import studioPufferJacket from "../assets/images/studio_puffer_jacket_1798041590443.jpg";
import studioCreamSherpa from "../assets/images/studio_cream_sherpa_1798047783525.jpg";
import studioFleecePullover from "../assets/images/studio_fleece_pullover_1798041590202.jpg";
import studioSnowBootTan from "../assets/images/studio_snow_boot_tan_1798047783334.jpg";
import studioWinterBoot from "../assets/images/studio_winter_boot_1798041591616.jpg";
import studioDaypackBag from "../assets/images/studio_daypack_bag_1798041591213.jpg";

/**
 * MOTIVE catalog. Add a row: [category, brand, title, isKids?].
 * Every product uses a bundled studio photo matched to its silhouette and colorway
 * (12 distinct local studio photos — zero broken external links or Amazon hotlinks).
 */
const TAG = "curatearchive-20";

const RUNNER_RE = /max|pegasus|vomero|ultraboost|530|2002r|9060|gel|clifton|cloud/i;
const PANDA_RE = /dunk low|superstar|old skool|jordan|blazer/i;
const TERRACE_RE = /samba|gazelle|campus|suede classic|speedcat/i;
const RETRO_COURT_RE = /\b550\b|\b574\b/i;
const WHITE_LOW_RE = /air force 1|stan smith|chuck|court borough/i;

const CREAM_SHERPA_RE = /cream sherpa|sherpa|retro-x|los gatos|campshire|cragmont|synchilla|pile/i;
const TAN_SNOW_BOOT_RE = /insulated waterproof snow|timberland 6-inch|6-inch|ugg|caribou|1964 pac|joan of arctic|yoot pac|nation plus|bugaboot|blundstone|newton ridge|white ledge|mt\. maddsen|classic ii/i;

function studioPhoto(category: Category, brand: string, title: string): string {
  const key = `${brand} ${title}`;

  if (category === "Outerwear") {
    return studioPufferJacket;
  }

  if (category === "Fleece") {
    return CREAM_SHERPA_RE.test(key) ? studioCreamSherpa : studioFleecePullover;
  }

  if (category === "Winter Boots") {
    return TAN_SNOW_BOOT_RE.test(key) ? studioSnowBootTan : studioWinterBoot;
  }

  if (category === "Bags & Gear") {
    return studioDaypackBag;
  }

  if (category === "Footwear") {
    if (WHITE_LOW_RE.test(key)) return studioAf1White;
    if (PANDA_RE.test(key)) return studioDunkPanda;
    if (TERRACE_RE.test(key)) return studioSambaOg;
    if (RETRO_COURT_RE.test(key)) return studioNb550;
    if (RUNNER_RE.test(key)) return studioSneakerRunner;
    return studioSneakerLow;
  }

  return studioSneakerLow;
}

function amazonSearchUrl(search: string): string {
  return `https://www.amazon.com/s?k=${encodeURIComponent(search).replace(/%20/g, "+")}&tag=${TAG}`;
}

const ROWS: [Category, string, string, boolean?][] = [
  // Footwear (Featured flagship models first)
  ["Footwear", "Nike", "Air Force 1 '07 White"],
  ["Footwear", "Nike", "Dunk Low Retro Black/White"],
  ["Footwear", "adidas", "Samba OG"],
  ["Footwear", "New Balance", "550"],
  ["Footwear", "Nike", "Air Max 90"],
  ["Footwear", "Nike", "Air Max 97"],
  ["Footwear", "Nike", "Blazer Mid '77"],
  ["Footwear", "Nike", "Pegasus 41"],
  ["Footwear", "Nike", "Vomero 5"],
  ["Footwear", "adidas", "Gazelle"],
  ["Footwear", "adidas", "Campus 00s"],
  ["Footwear", "adidas", "Superstar"],
  ["Footwear", "adidas", "Stan Smith"],
  ["Footwear", "adidas", "Ultraboost 1.0"],
  ["Footwear", "Jordan", "Air Jordan 1 Retro High OG"],
  ["Footwear", "Jordan", "Air Jordan 4 Retro"],
  ["Footwear", "Jordan", "Air Jordan 3 Retro"],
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

  // Top Jackets / Outerwear
  ["Outerwear", "MOTIVE Edit", "1996 Retro Black Puffer Jacket"],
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

  // Go-to Fleece
  ["Fleece", "MOTIVE Edit", "Cream Sherpa Fleece Zip-Up"],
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

  // Winter Boots
  ["Winter Boots", "MOTIVE Edit", "Insulated Waterproof Snow Boots"],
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

  // Bags & Gear
  ["Bags & Gear", "MOTIVE Edit", "Black Technical Ripstop Backpack"],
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

  // Kids' Collection
  ["Footwear", "Nike", "Kids' Air Force 1 White", true],
  ["Footwear", "Nike", "Kids' Dunk Low Black/White", true],
  ["Footwear", "Nike", "Kids' Air Max 90", true],
  ["Footwear", "Nike", "Kids' Court Borough Low", true],
  ["Footwear", "adidas", "Kids' Samba OG", true],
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
  const isGenericEdit = brand === "MOTIVE Edit";
  const baseQuery = isGenericEdit ? title : title.startsWith("Kids'") ? `${brand} ${title}` : `${brand} ${title}${forKids ? " Kids" : ""}`;
  seen[category] = (seen[category] ?? 0) + 1;
  return {
    id: `${brand} ${title}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    category,
    brand,
    title,
    forKids,
    isNew: seen[category] <= 6,
    note: "Check sizes, colors and current price on Amazon.",
    image: studioPhoto(category, brand, title),
    url: amazonSearchUrl(baseQuery),
  };
});
