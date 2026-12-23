import { useEffect, useRef } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HomeSections from "./components/HomeSections";
import ProductGrid, { matchesFilter } from "./components/ProductGrid";
import AboutSection from "./components/AboutSection";
import LocationPage from "./components/LocationPage";
import SearchDrawer from "./components/SearchDrawer";
import Footer from "./components/Footer";
import ProductDetailModal from "./components/ProductDetailModal";
import SignInModal from "./components/SignInModal";
import CartPage from "./components/CartPage";
import MobileApp from "./components/MobileApp";
import { PRODUCTS } from "./data/products";
import { useStore } from "./context/StoreContext";

export default function App() {
  const { category, query, locationOpen, activeProduct, closeProduct } = useStore();
  const prevNavRef = useRef({ category, query, locationOpen });

  useEffect(() => {
    const prev = prevNavRef.current;
    if (prev.category !== category || prev.query !== query || prev.locationOpen !== locationOpen) {
      prevNavRef.current = { category, query, locationOpen };
      if (activeProduct) closeProduct();
    }
  }, [category, query, locationOpen, activeProduct, closeProduct]);

  const q = query.trim().toLowerCase();
  const products = PRODUCTS.filter(
    (p) => matchesFilter(p, category) && `${p.brand} ${p.title} ${p.category === "Outerwear" ? "Jackets" : p.category}`.toLowerCase().includes(q)
  );
  const heading = category ?? (q ? `Results for "${query}"` : "Shop All");

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {/* Dedicated Mobile App Experience (< 768px) */}
      <div className="md:hidden">
        <MobileApp />
      </div>

      {/* Desktop Layout (100% Untouched, >= 768px) */}
      <div className="hidden md:block min-h-screen bg-white text-[#111111]">
        <Header />
        {locationOpen ? (
          <LocationPage />
        ) : activeProduct ? (
          <ProductDetailModal />
        ) : (
          <>
            <Hero />
            {category === "About Us" ? (
              <AboutSection />
            ) : category || q ? (
              <ProductGrid products={products} heading={heading} />
            ) : (
              <HomeSections />
            )}
          </>
        )}
        <Footer />
      </div>

      <SearchDrawer />
      <SignInModal />
      <CartPage />
    </div>
  );
}
