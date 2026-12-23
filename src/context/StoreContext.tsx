import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Product } from "../types/product";
import { isValidRegion, type RegionCode } from "../components/LocationPage";

export interface User {
  first: string;
  last: string;
  email: string;
}

interface StoreState {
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

export function StoreProvider({ children }: { children: ReactNode }) {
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

  const setRegion = (code: RegionCode) => {
    if (code !== region) {
      setSaved([]);
      setRegionState(code);
    }
  };

  const toggleSaved = (id: string) =>
    setSaved((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));

  const value: StoreState = {
    saved,
    toggleSaved,
    user,
    setUser: setUserState,
    signOut: () => setUserState(null),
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
