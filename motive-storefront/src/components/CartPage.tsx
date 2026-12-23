import { useEffect } from "react";
import { X } from "lucide-react";
import CircularBadge from "./CircularBadge";
import { PRODUCTS } from "../data/products";
import { useStore } from "../context/StoreContext";

export default function CartPage() {
  const { cartOpen, closeCart, saved, toggleSaved, user, openSignIn } = useStore();
  const items = PRODUCTS.filter((p) => saved.includes(p.id));

  useEffect(() => {
    if (!cartOpen) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [cartOpen, closeCart]);

  if (!cartOpen) return null;

  const openAllSavedLinks = () => items.forEach((p) => window.open(p.url, "_blank", "noopener"));

  return (
    <div className="fixed inset-0 z-40 bg-white overflow-y-auto">
      <div className="border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
          <h1 className="text-[20px] font-black tracking-tight">Your Cart ({items.length})</h1>
          <button onClick={closeCart} className="flex items-center gap-2 text-sm font-semibold">
            ← Continue Shopping
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-10 grid lg:grid-cols-[65%_35%] gap-10">
        {/* Left column */}
        <div>
          {items.length === 0 ? (
            <div className="py-16 text-center lg:text-left">
              <h2 className="text-[22px] font-black tracking-tight mb-3">Your shopping Cart is empty</h2>
              <p className="text-sm text-neutral-600 mb-6 max-w-sm mx-auto lg:mx-0">
                Sign in to save or access saved items in your shopping Cart.
              </p>
              {!user && (
                <button onClick={openSignIn} className="bg-[#111111] text-white font-bold text-[13px] tracking-wide px-8 py-3.5">
                  Sign In
                </button>
              )}
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-neutral-200">
              {items.map((p) => (
                <div key={p.id} className="flex items-center gap-4 py-5">
                  <div className="w-20 h-20 bg-[#F4F4F5] shrink-0 flex items-center justify-center">
                    {p.image ? (
                      <img src={p.image} alt={p.title} className="w-full h-full object-contain p-1" />
                    ) : (
                      <span className="text-[9px] text-neutral-400 text-center px-1">No image</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] text-neutral-500">{p.brand}</p>
                    <h3 className="text-[14px] font-medium truncate">{p.title}</h3>
                  </div>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="nofollow sponsored noopener"
                    className="text-[12px] font-semibold underline shrink-0"
                  >
                    Buy on Amazon ↗
                  </a>
                  <button onClick={() => toggleSaved(p.id)} aria-label={`Remove ${p.title}`} className="p-2 shrink-0">
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          <div className="bg-[#F7F7F8] p-5">
            <div className="flex items-center gap-3.5 mb-3">
              <CircularBadge size={48} />
              <span className="font-bold">Have an Account?</span>
            </div>
            <p className="text-sm text-neutral-600 mb-3">
              Members get early access to limited drops, saved rotation lists, and exclusive member perks.
            </p>
            {!user && (
              <button onClick={openSignIn} className="underline text-sm font-semibold">
                Sign in or sign up
              </button>
            )}
          </div>

          <div className="bg-[#F7F7F8] p-5">
            <h3 className="font-bold mb-3">Order Summary</h3>
            <div className="flex justify-between text-sm mb-2">
              <span>Saved Items ({items.length})</span>
            </div>
            <div className="flex justify-between text-sm mb-2 text-neutral-600">
              <span>Partner Fulfillment</span>
              <span>Direct via Amazon</span>
            </div>
            <div className="flex justify-between text-sm mb-4 text-neutral-600">
              <span>Estimated Shipping</span>
              <span>Free via Amazon Prime eligible</span>
            </div>
            <button
              onClick={openAllSavedLinks}
              disabled={items.length === 0}
              className="bg-[#111111] disabled:bg-neutral-300 text-white font-bold text-[13px] tracking-wide py-3.5 w-full mb-3"
            >
              Open Saved Links
            </button>
            <p className="text-[11px] text-neutral-400">
              You'll be taken to Amazon to complete each purchase. See MOTIVE's Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
