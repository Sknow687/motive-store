import { useEffect, useState } from "react";
import { X, Percent } from "lucide-react";
import CircularBadge from "./CircularBadge";
import { useStore } from "../context/StoreContext";

function GoogleG() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.71-1.57 2.68-3.88 2.68-6.62z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.84.87-3.04.87-2.34 0-4.32-1.58-5.03-3.71H.95v2.33A9 9 0 0 0 9 18z" />
      <path fill="#FBBC05" d="M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.28-1.72V4.95H.95A9 9 0 0 0 0 9c0 1.45.35 2.83.95 4.05z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.51.46 3.44 1.35l2.58-2.58C13.46.89 11.43 0 9 0A9 9 0 0 0 .95 4.95l3.02 2.33C4.68 5.16 6.66 3.58 9 3.58z" />
    </svg>
  );
}

export default function SignInModal() {
  const { signInOpen, closeSignIn, user, setUser, signOut } = useStore();
  const [step, setStep] = useState<"email" | "signin" | "create">("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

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

  const go = (s: typeof step) => {
    setStep(s);
    setError("");
    setNotice("");
    setPassword("");
  };
  const continueEmail = () => {
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    go("signin");
  };
  const submitSignIn = () => {
    if (password.length < 8) return setError("Enter your password.");
    setUser({ first: "", last: "", email });
    closeSignIn();
  };
  const submitCreate = () => {
    if (!first.trim() || !last.trim()) return setError("Enter your first and last name.");
    if (password.length < 8) return setError("Choose a password with at least 8 characters.");
    setUser({ first: first.trim(), last: last.trim(), email });
    closeSignIn();
  };
  const google = () => setNotice("Google sign-in isn't available right now. Please continue with email.");

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.6)" }} onClick={closeSignIn}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Sign in or join"
        onClick={(e) => e.stopPropagation()}
        className="bg-white p-8 shadow-2xl relative w-full max-w-[460px] max-h-full overflow-y-auto"
      >
        <button
          onClick={closeSignIn}
          aria-label="Close"
          className="absolute top-4 right-4 w-9 h-9 border border-neutral-300 flex items-center justify-center"
        >
          <X size={16} />
        </button>

        <div className="flex justify-center mb-5">
          <CircularBadge size={92} />
        </div>

        {user ? (
          <div className="text-center">
            <h2 className="text-[26px] font-medium text-neutral-900 mb-3">You're signed in</h2>
            <p className="text-sm text-neutral-600 mb-8">{user.first || user.email}</p>
            <button
              onClick={() => {
                signOut();
                go("email");
              }}
              className="w-full h-12 border border-neutral-400 font-semibold"
            >
              Sign Out
            </button>
          </div>
        ) : (
          <>
            {step === "email" && (
              <>
                <h2 className="text-[26px] font-medium text-neutral-900 mt-5 mb-6 text-center">Sign in or Join for Free</h2>
                <div className="bg-[#F7F7F8] rounded-md px-4 py-3.5 flex items-center gap-3.5 text-left mb-6">
                  <Percent size={18} className="shrink-0" />
                  <p className="text-sm">Members get early access to limited drops, saved rotation lists, and exclusive member perks.</p>
                </div>
                <input
                  autoFocus
                  type="email"
                  autoComplete="off"
                  placeholder="Email *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && continueEmail()}
                  className="h-12 border border-neutral-400 rounded-[4px] px-3.5 w-full mb-2"
                />
                {error && (
                  <p role="alert" className="text-sm font-semibold mb-2">
                    {error}
                  </p>
                )}
                <button onClick={continueEmail} className="h-12 bg-[#222222] text-white rounded-[4px] w-full font-semibold mt-2 mb-6">
                  Continue With Email
                </button>
                <div className="flex items-center gap-3 text-xs text-neutral-400 mb-6">
                  <span className="flex-1 border-t border-neutral-300" />
                  Or
                  <span className="flex-1 border-t border-neutral-300" />
                </div>
                <button
                  onClick={google}
                  className="border border-neutral-400 rounded-[4px] w-full h-12 flex items-center justify-center gap-2 font-semibold text-sm"
                >
                  <GoogleG /> Sign in with Google
                </button>
                {notice && <p className="text-sm text-center mt-4">{notice}</p>}
              </>
            )}

            {step === "signin" && (
              <>
                <h2 className="text-[26px] font-medium text-neutral-900 mt-5 mb-6 text-center">Sign in</h2>
                <p className="text-sm mb-1">Signing in as</p>
                <p className="font-semibold mb-5 break-all">{email}</p>
                <input
                  autoFocus
                  type="password"
                  autoComplete="current-password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submitSignIn()}
                  className="h-12 border border-neutral-400 rounded-[4px] px-3.5 w-full mb-3"
                />
                {error && (
                  <p role="alert" className="text-sm font-semibold mb-3">
                    {error}
                  </p>
                )}
                <button onClick={submitSignIn} className="h-12 bg-[#222222] text-white rounded-[4px] w-full font-semibold mb-5">
                  Sign In
                </button>
                <p className="text-sm text-center mb-4">
                  New to MOTIVE?{" "}
                  <button onClick={() => go("create")} className="underline font-semibold">
                    Create an account
                  </button>
                </p>
                <button onClick={() => go("email")} className="underline text-sm">
                  ← Use a different email
                </button>
              </>
            )}

            {step === "create" && (
              <>
                <h2 className="text-[26px] font-medium text-neutral-900 mt-5 mb-6 text-center">Create an account</h2>
                <p className="text-sm mb-4">
                  Creating an account with <span className="font-semibold break-all">{email}</span>
                </p>
                <input
                  autoFocus
                  placeholder="First Name"
                  value={first}
                  onChange={(e) => setFirst(e.target.value)}
                  className="h-12 border border-neutral-400 rounded-[4px] px-3.5 w-full mb-3"
                />
                <input
                  placeholder="Last Name"
                  value={last}
                  onChange={(e) => setLast(e.target.value)}
                  className="h-12 border border-neutral-400 rounded-[4px] px-3.5 w-full mb-3"
                />
                <input
                  type="password"
                  autoComplete="new-password"
                  placeholder="Password (8+ characters)"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submitCreate()}
                  className="h-12 border border-neutral-400 rounded-[4px] px-3.5 w-full mb-3"
                />
                {error && (
                  <p role="alert" className="text-sm font-semibold mb-3">
                    {error}
                  </p>
                )}
                <button onClick={submitCreate} className="h-12 bg-[#222222] text-white rounded-[4px] w-full font-semibold mb-5">
                  Create Account
                </button>
                <p className="text-sm text-center mb-4">
                  Already have an account?{" "}
                  <button onClick={() => go("signin")} className="underline font-semibold">
                    Sign in
                  </button>
                </p>
                <button onClick={() => go("email")} className="underline text-sm">
                  ← Use a different email
                </button>
              </>
            )}
          </>
        )}

        <p className="text-[11px] text-neutral-400 text-center mt-6">
          By continuing, you agree to MOTIVE's Terms of Service and Privacy Policy.
        </p>
      </div>
    </div>
  );
}
