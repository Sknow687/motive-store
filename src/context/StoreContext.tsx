import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getRedirectResult, onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import type { Product } from "../types/product";
import { PRODUCTS } from "../data/products";
import { isValidRegion, type RegionCode } from "../components/LocationPage";
import { isOwnerEmail } from "../config/owner";
import { auth, signOutFirebase } from "../config/firebase";

export interface User {
  first: string;
  last: string;
  email: string;
}

export type SeasonalTheme =
  | "Auto"
  | "New Year"
  | "Summer"
  | "Thanksgiving"
  | "Christmas"
  | "Default";

interface StoreState {
  products: Product[];
  addCatalogProduct: (item: Product) => void;
  updateCatalogProduct: (id: string, patch: Partial<Product>) => void;
  deleteCatalogProduct: (id: string) => void;
  importCatalogProducts: (items: Product[], mode?: "replace" | "append") => void;
  resetCatalogProducts: () => void;

  seasonalTheme: SeasonalTheme;
  setSeasonalTheme: (theme: SeasonalTheme) => void;

  catalogManagerOpen: boolean;
  openCatalogManager: () => void;
  closeCatalogManager: () => void;

  saved: string[];
  toggleSaved: (id: string) => void;
  user: User | null;
  setUser: (u: User | null) => void;
  signOut: () => void;

  activeProduct: Product | null;
  openProduct: (p: Product) => void;
  closeProduct: () => void;

  signInOpen: boolean;
  openSignIn: () => void;
  closeSignIn: () => void;

  cartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;

  category: string | null;
  setCategory: (c: string | null) => void;
  query: string;
  setQuery: (q: string) => void;

  region: RegionCode;
  setRegion: (code: RegionCode) => void;
  locationOpen: boolean;
  openLocation: () => void;
  closeLocation: () => void;

  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
}

const StoreContext = createContext<StoreState | null>(null);

const CATALOG_STORAGE_KEY = "motive:catalog_products_v1";
const SEASONAL_STORAGE_KEY = "motive:seasonal_theme_v1";
const VALID_SEASONS: SeasonalTheme[] = [
  "Auto",
  "New Year",
  "Summer",
  "Thanksgiving",
  "Christmas",
  "Default",
];

function readSaved(): string[] {
  try {
    const raw = localStorage.getItem("motive:saved");
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function readUser(): User | null {
  try {
    const raw = localStorage.getItem("motive:user");
    return raw ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}

function readRegion(): RegionCode {
  try {
    const raw = localStorage.getItem("motive:region");
    if (raw === "CA") return "CA-EN";
    if (raw === "EU") return "FR";
    return isValidRegion(raw) ? raw : "US";
  } catch {
    return "US";
  }
}

function readCatalog(): Product[] {
  try {
    const raw = localStorage.getItem(CATALOG_STORAGE_KEY);
    if (!raw) return PRODUCTS;
    const parsed = JSON.parse(raw) as Product[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : PRODUCTS;
  } catch {
    return PRODUCTS;
  }
}

function readSeasonalTheme(): SeasonalTheme {
  try {
    const raw = localStorage.getItem(SEASONAL_STORAGE_KEY) as SeasonalTheme | null;
    return raw && VALID_SEASONS.includes(raw) ? raw : "Auto";
  } catch {
    return "Auto";
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(readCatalog);
  const [seasonalTheme, setSeasonalThemeState] = useState<SeasonalTheme>(readSeasonalTheme);
  const [catalogManagerOpen, setCatalogManagerOpen] = useState(false);

  const [saved, setSaved] = useState<string[]>(readSaved);
  const [user, setUserState] = useState<User | null>(readUser);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [category, setCategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [region, setRegionState] = useState<RegionCode>(readRegion);
  const [locationOpen, setLocationOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem("motive:saved", JSON.stringify(saved));
  }, [saved]);

  useEffect(() => {
    if (user) localStorage.setItem("motive:user", JSON.stringify(user));
    else localStorage.removeItem("motive:user");
  }, [user]);

  useEffect(() => {
    localStorage.setItem("motive:region", region);
  }, [region]);

  useEffect(() => {
    try {
      localStorage.setItem(SEASONAL_STORAGE_KEY, seasonalTheme);
    } catch {
      // Ignore storage errors
    }
  }, [seasonalTheme]);

  useEffect(() => {
    const syncFirebaseUser = (fbUser: FirebaseUser | null) => {
      if (!fbUser) return;
      const gEmail = fbUser.email ?? "";
      const displayName = (fbUser.displayName ?? "").trim();
      const [first = "", ...rest] = displayName ? displayName.split(/\s+/) : [];
      const last = rest.join(" ");
      setUserState({
        first: first || (gEmail ? gEmail.split("@")[0] : "MOTIVE Member"),
        last,
        email: gEmail,
      });
    };

    getRedirectResult(auth)
      .then((result) => {
        if (result?.user) {
          syncFirebaseUser(result.user);
        }
      })
      .catch(() => {
        // Ignore transient redirect resolution errors
      });

    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        syncFirebaseUser(fbUser);
      }
    });

    return () => unsubscribe();
  }, []);

  const persistCatalog = (next: Product[]) => {
    try {
      localStorage.setItem(CATALOG_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
  };

  const addCatalogProduct = (item: Product) => {
    setProducts((prev) => {
      const next = [item, ...prev];
      persistCatalog(next);
      return next;
    });
  };

  const updateCatalogProduct = (id: string, patch: Partial<Product>) => {
    setProducts((prev) => {
      const next = prev.map((p) => (p.id === id ? { ...p, ...patch } : p));
      persistCatalog(next);
      return next;
    });
  };

  const deleteCatalogProduct = (id: string) => {
    setProducts((prev) => {
      const next = prev.filter((p) => p.id !== id);
      persistCatalog(next);
      return next;
    });
  };

  const importCatalogProducts = (items: Product[], mode: "replace" | "append" = "append") => {
    setProducts((prev) => {
      const next = mode === "replace" ? items : [...items, ...prev];
      persistCatalog(next);
      return next;
    });
  };

  const resetCatalogProducts = () => {
    setProducts(PRODUCTS);
    try {
      localStorage.removeItem(CATALOG_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const setRegion = (code: RegionCode) => {
    if (code !== region) {
      setSaved([]);
      setRegionState(code);
    }
  };

  const toggleSaved = (id: string) =>
    setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const signOut = () => {
    setCatalogManagerOpen(false);
    setUserState(null);
    void signOutFirebase();
  };

  const openCatalogManager = () => {
    if (isOwnerEmail(user?.email)) {
      setCatalogManagerOpen(true);
    }
  };

  const value: StoreState = {
    products,
    addCatalogProduct,
    updateCatalogProduct,
    deleteCatalogProduct,
    importCatalogProducts,
    resetCatalogProducts,
    seasonalTheme,
    setSeasonalTheme: setSeasonalThemeState,
    catalogManagerOpen,
    openCatalogManager,
    closeCatalogManager: () => setCatalogManagerOpen(false),
    saved,
    toggleSaved,
    user,
    setUser: setUserState,
    signOut,
    activeProduct,
    openProduct: setActiveProduct,
    closeProduct: () => setActiveProduct(null),
    signInOpen,
    openSignIn: () => setSignInOpen(true),
    closeSignIn: () => setSignInOpen(false),
    cartOpen,
    openCart: () => setCartOpen(true),
    closeCart: () => setCartOpen(false),
    category,
    setCategory,
    query,
    setQuery,
    region,
    setRegion,
    locationOpen,
    openLocation: () => setLocationOpen(true),
    closeLocation: () => setLocationOpen(false),
    searchOpen,
    openSearch: () => setSearchOpen(true),
    closeSearch: () => setSearchOpen(false),
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreState {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within a StoreProvider");
  return ctx;
}
