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
import CatalogManager from "./components/CatalogManager";
import { isOwnerEmail } from "./config/owner";
import { useStore } from "./context/StoreContext";

export default function App() {
  const {
    products: catalogProducts,
    category,
    query,
    locationOpen,
    activeProduct,
    closeProduct,
    user,
    catalogManagerOpen,
    closeCatalogManager,
    openSignIn,
  } = useStore();
  const prevNavRef = useRef({ category, query, locationOpen });

  useEffect(() => {
    const prev = prevNavRef.current;
    if (prev.category !== category || prev.query !== query || prev.locationOpen !== locationOpen) {
      prevNavRef.current = { category, query, locationOpen };
      if (activeProduct) closeProduct();
    }
  }, [category, query, locationOpen, activeProduct, closeProduct]);

  const showCatalogManager = catalogManagerOpen && isOwnerEmail(user?.email);

  const q = query.trim().toLowerCase();
  const products = catalogProducts.filter(
    (p) => matchesFilter(p, category) && `${p.brand} ${p.title} ${p.category === "Outerwear" ? "Jackets" : p.category}`.toLowerCase().includes(q)
  );
  const heading = category ?? (q ? `Results for "${query}"` : "Shop All");

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      {showCatalogManager && (
        <CatalogManager
          onBackToAccount={() => {
            closeCatalogManager();
            if (window.innerWidth >= 768) {
              openSignIn();
            }
          }}
        />
      )}

      <div className={showCatalogManager ? "hidden" : ""}>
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
    </div>
  );
}
