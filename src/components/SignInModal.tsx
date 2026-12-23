import { useEffect } from "react";
import { X } from "lucide-react";
import CircularBadge from "./CircularBadge";
import SignInFlow from "./SignInFlow";
import { useStore } from "../context/StoreContext";
import { isOwnerEmail } from "../config/owner";

export default function SignInModal() {
  const { signInOpen, closeSignIn, user, signOut, openCatalogManager } = useStore();

  useEffect(() => {
    if (!signInOpen) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && closeSignIn();
    window.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", esc);
      document.body.style.overflow = "";
    };
  }, [signInOpen, closeSignIn]);

  if (!signInOpen) return null;

  const isOwner = isOwnerEmail(user?.email);

  return (
    <div
      className="fixed inset-0 z-50 hidden md:flex bg-black/50"
      onClick={closeSignIn}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Sign in or join"
        onClick={(e) => e.stopPropagation()}
        className="fixed top-12 right-6 w-[500px] max-w-[calc(100vw-3rem)] min-h-[82vh] bg-white rounded-md shadow-2xl border border-neutral-200 p-10 z-50 flex flex-col justify-between overflow-visible"
      >
        <button
          type="button"
          onClick={closeSignIn}
          aria-label="Close"
          className="absolute top-6 right-6 w-10 h-10 border border-neutral-300 flex items-center justify-center hover:border-black transition-colors"
        >
          <X size={18} />
        </button>

        <div className="flex-1 flex flex-col">
          {user ? (
            <div className="text-center my-auto py-4">
              <div className="flex justify-center mb-5">
                {user.photo ? (
                  <img
                    src={user.photo}
                    alt={[user.first, user.last].filter(Boolean).join(" ") || user.email}
                    referrerPolicy="no-referrer"
                    className="w-[88px] h-[88px] rounded-full object-cover border border-neutral-200"
                  />
                ) : (
                  <CircularBadge size={92} />
                )}
              </div>
              <h2 className="text-[26px] font-bold tracking-tight text-neutral-900 mb-2">
                You're signed in
              </h2>
              <p className="text-[15px] font-semibold text-neutral-900">
                {[user.first, user.last].filter(Boolean).join(" ") || user.email}
              </p>
              {(user.first || user.last) && user.email && (
                <p className="text-sm text-neutral-500 mt-0.5 mb-8">{user.email}</p>
              )}
              {(!(user.first || user.last) || !user.email) && <div className="mb-8" />}
              {isOwner && (
                <button
                  type="button"
                  onClick={() => {
                    closeSignIn();
                    openCatalogManager();
                  }}
                  className="w-full h-12 mb-3 bg-[#111111] hover:bg-black text-white font-semibold transition-colors"
                >
                  Manage Catalog
                </button>
              )}
              <button
                type="button"
                onClick={signOut}
                className="w-full h-12 border border-neutral-400 hover:border-black font-semibold transition-colors"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <SignInFlow
              variant="modal"
              onComplete={(_mode, signedEmail) => {
                if (!isOwnerEmail(signedEmail)) {
                  closeSignIn();
                }
              }}
            />
          )}
        </div>

        <p className="text-[11px] text-neutral-400 text-center pt-6 shrink-0">
          By continuing, you agree to MOTIVE's Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
