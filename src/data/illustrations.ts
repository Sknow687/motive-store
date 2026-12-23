import type { Category } from "../types/product";

const SHAPES: Record<string, string> = {
  shoe: "M20 130V85l30-5 25 20 30-25 30 25 40 12q15 5 15 20v10H20z",
  boot: "M60 40h55v75l55 15q15 5 15 20v15H60z",
  jacket: "M75 35h50l35 20 20 100-28 6-12-65v74H60V96l-12 65-28-6L40 55z",
  fleece: "M70 40q30-30 60 0l30 18 18 100-26 5-14-62v64H62v-64l-14 62-26-5 18-100z",
  bag: "M75 60V45q25-25 50 0v15q25 10 25 40v70H50v-70q0-30 25-40z",
  sock: "M75 30h45v85l35 25q15 20-5 32t-40-4l-35-30z",
};

export function illustration(category: Category, title: string): string {
  let shape = "bag";
  if (category === "Footwear") shape = "shoe";
  if (category === "Winter Boots") shape = "boot";
  if (category === "Outerwear") shape = "jacket";
  if (category === "Fleece") shape = /Jogger/.test(title) ? "" : "fleece";
  if (/Socks/.test(title)) shape = "sock";
  if (/Hat/.test(title)) shape = "";
  const d = shape
    ? SHAPES[shape]
    : /Hat/.test(title)
      ? "M45 130q0-80 55-80t55 80v30H45z"
      : "M65 30h70l15 140h-35l-15-90-15 90H50z";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><path d="${d}" fill="#222"/></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
