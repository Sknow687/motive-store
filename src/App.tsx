import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductGrid, { matchesFilter } from "./components/ProductGrid";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import ProductDetailModal from "./components/ProductDetailModal";
import SignInModal from "./components/SignInModal";
import CartPage from "./components/CartPage";
import LocationPage from "./components/LocationPage";
import SearchDrawer from "./components/SearchDrawer";
import HomeSections from "./components/HomeSections";
import { PRODUCTS } from "./data/products";
import { useStore } from "./context/StoreContext";

export default function App() {
  const { category, query, locationOpen } = useStore();

  const q = query.trim().toLowerCase();
  const products = PRODUCTS.filter(
    (p) => matchesFilter(p, category) && `${p.brand} ${p.title}`.toLowerCase().includes(q)
  );
  const heading = category ?? (q ? `Results for "${query}"` : "Shop All");

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <Header />
      {locationOpen ? (
        <LocationPage />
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
      <ProductDetailModal />
      <SignInModal />
      <CartPage />
      <SearchDrawer />
    </div>
  );
}
