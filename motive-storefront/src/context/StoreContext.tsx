import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Product } from "../types/product";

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

export function StoreProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>(readSaved);
  const [user, setUserState] = useState<User | null>(readUser);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [signInOpen, setSignInOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [category, setCategory] = useState<string | null>(null);
  const [query, setQuery] = useState("");

  useEffect(() => {
    localStorage.setItem("motive:saved", JSON.stringify(saved));
  }, [saved]);
  useEffect(() => {
    if (user) localStorage.setItem("motive:user", JSON.stringify(user));
    else localStorage.removeItem("motive:user");
  }, [user]);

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
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreState {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within a StoreProvider");
  return ctx;
}
