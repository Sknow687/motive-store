export type Category = "Footwear" | "Men's" | "Women's" | "Kids'" | "Bags & Gear" | "Outerwear" | "Fleece" | "Winter Boots";

export interface Product {
  id: string;
  category: Category;
  brand: string;
  title: string;
  note: string;
  /** true if this item should also appear under Kids' */
  forKids?: boolean;
  /** true if this item is a current-season pick (Shop the Season) */
  isNew?: boolean;
  /** true only once you've confirmed a real discount is live */
  onSale?: boolean;
  /** swatch colors shown under the product card, as CSS colors */
  colorways?: string[];
  /** size options shown on the product detail view */
  sizes?: string[];
  /** image URL you have the right to use; "" shows a studio placeholder */
  image?: string;
  /** your SiteStripe affiliate link */
  url: string;
}
