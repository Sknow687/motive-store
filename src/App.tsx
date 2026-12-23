import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductGrid, { matchesFilter } from "./components/ProductGrid";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import ProductDetailModal from "./components/ProductDetailModal";
import SignInModal from "./components/SignInModal";
import CartPage from "./components/CartPage";
import { PRODUCTS } from "./data/products";
import { useStore } from "./context/StoreContext";

export default function App() {
  const { category, query } = useStore();

  const q = query.trim().toLowerCase();
  const products = PRODUCTS.filter(
    (p) => matchesFilter(p, category) && `${p.brand} ${p.title} ${p.category === "Outerwear" ? "Jackets" : p.category}`.toLowerCase().includes(q)
  );
  const heading = category ?? (q ? `Results for "${query}"` : "Shop All");

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Header />
      <Hero />
      {category === "About Us" ? <AboutSection /> : <ProductGrid products={products} heading={heading} />}
      <Footer />
      <ProductDetailModal />
      <SignInModal />
      <CartPage />
    </div>
  );
}
