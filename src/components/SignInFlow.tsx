import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, KeyRound, Percent } from "lucide-react";
import CircularBadge from "./CircularBadge";
import { isOwnerEmail } from "../config/owner";
import { isFirebaseConfigured, signInWithGoogle } from "../config/firebase";
import { useStore } from "../context/StoreContext";

type Step = "email" | "code" | "passkey";

function DesktopPassCircleBadge({ size = 88 }: { size?: number }) {
  const uid = useId().replace(/:/g, "");
  const topArcId = `pass-top-arc-${uid}`;
  const bottomArcId = `pass-bot-arc-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="shrink-0 mx-auto block"
    >
      <defs>
        <path id={topArcId} d="M 14,50 A 36,36 0 0 1 86,50" />
        <path id={bottomArcId} d="M 8,50 A 42,42 0 0 0 92,50" />
      </defs>

      {/* White circular badge with crisp 2px solid black outer ring */}
      <circle cx="50" cy="50" r="47.5" fill="#FFFFFF" stroke="#111111" strokeWidth="2.2" />

      {/* Curved uppercase MOTIVE on top & PASS on bottom */}
      <text
        fill="#111111"
        fontSize="9.5"
        fontWeight="800"
        letterSpacing="1.8"
        className="font-sans"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          MOTIVE
        </textPath>
      </text>
      <text
        fill="#111111"
        fontSize="9.2"
        fontWeight="800"
        letterSpacing="2.2"
        className="font-sans"
      >
        <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
          PASS
        </textPath>
      </text>

      {/* Center MOTIVE square mark */}
      <rect x="33.5" y="33.5" width="33" height="33" fill="#111111" />
      <text
        x="50"
        y="48"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="9.5"
        fontWeight="900"
        letterSpacing="0.8"
        className="font-sans"
      >
        MOT
      </text>
      <text
        x="50"
        y="60.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="9.5"
        fontWeight="900"
        letterSpacing="1.2"
        className="font-sans"
      >
        IVE
      </text>
    </svg>
  );
}

function GoogleGIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

function PassBadge({ size = 52 }: { size?: number }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-full border-2 border-white bg-white/10 flex flex-col items-center justify-center shrink-0 text-white leading-none select-none"
      aria-hidden="true"
    >
      <span className="text-[8px] font-black tracking-[0.14em]">MOTIVE</span>
      <span className="w-5 h-px bg-white/60 my-0.5" />
      <span className="text-[7px] font-bold tracking-[0.18em] text-blue-100">PASS</span>
    </div>
  );
}

function SixDigitInput({
  digits,
  onChange,
  onComplete,
}: {
  digits: string[];
  onChange: (next: string[]) => void;
  onComplete: () => void;
}) {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, raw: string) => {
    const cleaned = raw.replace(/\D/g, "");
    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      onChange(next);
      return;
    }

    if (cleaned.length > 1) {
      const next = [...digits];
      for (let i = 0; i < 6 && i < cleaned.length; i++) {
        next[i] = cleaned[i];
      }
      onChange(next);
      const focusIdx = Math.min(5, cleaned.length - 1);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = cleaned;
    onChange(next);
    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      const next = [...digits];
      next[index - 1] = "";
      onChange(next);
      inputRefs.current[index - 1]?.focus();
      e.preventDefault();
    } else if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < 5) {
      inputRefs.current[index + 1]?.focus();
    } else if (e.key === "Enter" && digits.every((d) => d.length === 1)) {
      e.preventDefault();
      onComplete();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!pasted) return;
    e.preventDefault();
    const next = ["", "", "", "", "", ""];
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    onChange(next);
    inputRefs.current[Math.min(5, pasted.length - 1)]?.focus();
  };

  return (
    <div className="grid grid-cols-6 gap-2 sm:gap-2.5" role="group" aria-label="6-digit verification code">
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            inputRefs.current[i] = el;
          }}
          type="text"
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={6}
          value={digit}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          aria-label={`Digit ${i + 1}`}
          className="h-12 w-full border border-neutral-300 focus:border-black rounded-none text-center text-[18px] font-bold tabular-nums text-[#111111] bg-white focus:outline-none transition-colors"
        />
      ))}
    </div>
  );
}

export default function SignInFlow({
  variant,
  onComplete,
}: {
  variant: "mobile" | "modal";
  onComplete: (mode: "member" | "guest", signedEmail?: string) => void;
}) {
  const { setUser } = useStore();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [googleLoading, setGoogleLoading] = useState(false);
  const [resentMsg, setResentMsg] = useState(false);

  const isCodeComplete = digits.every((d) => d.length === 1);
  const isMobile = variant === "mobile";

  const wrapperClass = isMobile
    ? "min-h-dvh w-full bg-white text-[#111111] flex flex-col justify-between px-6 pt-8 pb-8"
    : "w-full bg-white text-[#111111] flex flex-col flex-1 justify-between";

  const finishSignIn = (withPasskey: boolean, overrideEmail?: string) => {
    const trimmed = (overrideEmail ?? email).trim();
    const localName = trimmed.split("@")[0].replace(/[._-]+/g, " ");
    const first = localName.charAt(0).toUpperCase() + localName.slice(1);
    if (withPasskey) {
      try {
        localStorage.setItem("motive:passkey", "true");
      } catch {
        // Ignore storage quota errors
      }
    }
    setUser({ first, last: "", email: trimmed });
    onComplete("member", trimmed);
  };

  const submitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^\S+@\S+\.\S+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    if (isOwnerEmail(trimmed)) {
      finishSignIn(false, trimmed);
      return;
    }
    setDigits(["", "", "", "", "", ""]);
    setResentMsg(false);
    setStep("code");
  };

  const submitCode = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!isCodeComplete) return;
    setError("");
    setStep("passkey");
  };

  const handleResend = () => {
    setDigits(["", "", "", "", "", ""]);
    setResentMsg(true);
    window.setTimeout(() => setResentMsg(false), 3000);
  };

  const handleGoogleSignIn = async () => {
    setError("");
    setGoogleLoading(true);
    try {
      const cred = await signInWithGoogle();
      const gUser = cred.user;
      const gEmail = gUser.email ?? "";
      const displayName = (gUser.displayName ?? "").trim();
      const [first = "", ...rest] = displayName ? displayName.split(/\s+/) : [];
      const last = rest.join(" ");
      setUser({
        first: first || (gEmail ? gEmail.split("@")[0] : "MOTIVE Member"),
        last,
        email: gEmail,
      });
      onComplete("member", gEmail);
    } catch (err: unknown) {
      const code =
        typeof err === "object" && err !== null && "code" in err
          ? String((err as { code?: unknown }).code)
          : "";
      if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
        setGoogleLoading(false);
        return;
      }
      if (
        !isFirebaseConfigured ||
        code === "auth/api-key-not-valid" ||
        code === "auth/invalid-api-key" ||
        code === "auth/configuration-not-found"
      ) {
        setError(
          "Google Sign-In requires your Firebase project config inside src/config/firebase.ts."
        );
      } else if (code === "auth/unauthorized-domain") {
        setError(
          "Add this preview domain under Firebase Console -> Authentication -> Settings -> Authorized domains."
        );
      } else if (code === "auth/popup-blocked") {
        setError("Sign-in popup was blocked by your browser. Please allow popups and try again.");
      } else {
        setError(
          err instanceof Error
            ? err.message
            : "Could not complete Google Sign-In. Please try again."
        );
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  /* Step 1: Sign In or Join For Free */
  if (step === "email") {
    if (!isMobile) {
      return (
        <form onSubmit={submitEmail} className="w-full bg-white text-[#111111] flex flex-col flex-1 justify-center" noValidate>
          <div className="flex flex-col gap-5">
            <DesktopPassCircleBadge size={96} />

            <h2 className="text-[28px] font-bold tracking-tight text-[#111111] text-center">
              Sign in or Join for Free
            </h2>

            <div className="bg-[#F4F4F5] p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white border border-neutral-200 flex items-center justify-center shrink-0 text-[#111111]">
                <Percent size={18} strokeWidth={2} aria-hidden="true" />
              </div>
              <p className="text-[14px] leading-snug text-neutral-700">
                Members get early access to limited drops, saved lists, and exclusive rewards.
              </p>
            </div>

            <div>
              <label htmlFor={`signin-email-${variant}`} className="block text-[13px] font-semibold text-neutral-800 mb-2">
                Email <span className="text-neutral-500">*</span>
              </label>
              <input
                id={`signin-email-${variant}`}
                type="email"
                autoFocus
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                placeholder="name@example.com"
                className="w-full h-[52px] bg-white border border-neutral-300 focus:border-black px-4 text-[15px] text-[#111111] placeholder:text-neutral-400 rounded-none focus:outline-none transition-colors"
              />
              {error && (
                <p role="alert" className="text-[13px] font-semibold text-red-600 mt-2.5 leading-snug">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="h-[50px] w-full bg-[#111111] hover:bg-black text-white text-[15px] font-semibold rounded-none transition-colors"
            >
              Continue With Email
            </button>

            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="flex-1 h-px bg-neutral-200" />
              <span className="text-[12px] font-medium text-neutral-500">Or</span>
              <span className="flex-1 h-px bg-neutral-200" />
            </div>

            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={googleLoading}
              className="h-[50px] w-full border border-neutral-300 hover:border-black bg-white text-[#111111] text-[15px] font-semibold flex items-center justify-center gap-3 rounded-none transition-colors disabled:opacity-60"
            >
              <GoogleGIcon />
              {googleLoading ? "Opening Google..." : "Sign in with Google"}
            </button>
          </div>
        </form>
      );
    }

    return (
      <form onSubmit={submitEmail} className={wrapperClass} noValidate>
        <div className="flex flex-col">
          <div className="flex flex-col items-center gap-2">
            <CircularBadge size={72} />
            <span className="text-[20px] font-black tracking-tight text-[#111111] leading-none">
              MOTIVE
            </span>
          </div>

          <h2 className="text-[26px] font-black tracking-tight text-[#111111] text-center mt-5">
            Sign In or Join For Free
          </h2>

          <div className="bg-[#1E3A8A] text-white rounded-xl p-4 sm:p-5 flex items-center gap-4 mt-5">
            <PassBadge size={52} />
            <p className="text-[13px] leading-snug text-white/95">
              Members get early access to limited drops, saved lists, and exclusive rewards.
            </p>
          </div>

          <div className="mt-7">
            <label htmlFor={`signin-email-${variant}`} className="text-[12px] font-semibold text-neutral-700">
              Email*
            </label>
            <input
              id={`signin-email-${variant}`}
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError("");
              }}
              placeholder="name@example.com"
              className="mt-1.5 w-full bg-transparent border-b border-neutral-400 focus:border-black py-2.5 text-[15px] text-[#111111] placeholder:text-neutral-400 rounded-none focus:outline-none"
            />
            {error && (
              <p role="alert" className="text-[12px] font-semibold text-red-600 mt-2">
                {error}
              </p>
            )}
          </div>
        </div>

        <div className="mt-auto pt-8 flex flex-col gap-3">
          <button
            type="submit"
            className="h-12 w-full rounded-full bg-black hover:bg-neutral-900 text-white text-[14px] font-semibold transition-colors"
          >
            Continue
          </button>

          <button
            type="button"
            onClick={() => onComplete("guest")}
            className="mt-1 self-center text-[13px] font-medium text-neutral-800 underline underline-offset-4 hover:text-black"
          >
            Continue as Guest
          </button>
        </div>
      </form>
    );
  }

  /* Step 2: Enter Verification Code */
  if (step === "code") {
    return (
      <form onSubmit={submitCode} className={wrapperClass} noValidate>
        <div className="flex flex-col">
          <div className="relative flex items-center justify-center">
            <button
              type="button"
              onClick={() => setStep("email")}
              aria-label="Back to email"
              className="absolute left-0 p-1.5 -ml-1.5 text-[#111111] hover:bg-neutral-100 rounded-full transition-colors"
            >
              <ChevronLeft size={22} strokeWidth={2} />
            </button>
            <div className="flex flex-col items-center gap-1.5">
              <CircularBadge size={52} />
              <span className="text-[14px] font-black tracking-tight text-[#111111] leading-none">
                MOTIVE
              </span>
            </div>
          </div>

          <h2 className="text-[26px] font-black tracking-tight text-[#111111] mt-7">
            Enter Verification Code
          </h2>
          <p className="text-[14px] text-neutral-600 mt-2 leading-relaxed">
            We sent a code to <span className="font-semibold text-[#111111] break-all">{email.trim()}</span>.
          </p>

          <div className="mt-8">
            <p className="text-[12px] font-semibold text-neutral-800 mb-3">
              Enter 6-digit code
            </p>
            <SixDigitInput digits={digits} onChange={setDigits} onComplete={() => submitCode()} />
            <p className="text-[11px] text-neutral-500 mt-3">
              Preview mode: enter any 6 digits to verify.
            </p>
            {resentMsg && (
              <p className="text-[12px] font-semibold text-emerald-700 mt-2">
                Verification code resent.
              </p>
            )}
          </div>
        </div>

        <div className="mt-auto pt-8 flex flex-col gap-3">
          <button
            type="submit"
            disabled={!isCodeComplete}
            className={`h-12 w-full rounded-full text-[14px] font-semibold transition-colors ${
              isCodeComplete
                ? "bg-black hover:bg-neutral-900 text-white cursor-pointer"
                : "bg-neutral-200 text-neutral-500 cursor-not-allowed"
            }`}
          >
            Verify
          </button>

          <p className="text-center text-[13px] text-neutral-600 mt-1">
            Didn't receive a code?{" "}
            <button
              type="button"
              onClick={handleResend}
              className="font-semibold text-[#111111] underline underline-offset-4 hover:text-black"
            >
              Resend
            </button>
          </p>
        </div>
      </form>
    );
  }

  /* Step 3: Create a Passkey */
  return (
    <div className={wrapperClass}>
      <div className="flex flex-col">
        <div className="relative flex items-center justify-center">
          <button
            type="button"
            onClick={() => setStep("code")}
            aria-label="Back to verification code"
            className="absolute left-0 p-1.5 -ml-1.5 text-[#111111] hover:bg-neutral-100 rounded-full transition-colors"
          >
            <ChevronLeft size={22} strokeWidth={2} />
          </button>
          <div className="flex flex-col items-center gap-1.5">
            <CircularBadge size={52} />
            <span className="text-[14px] font-black tracking-tight text-[#111111] leading-none">
              MOTIVE
            </span>
          </div>
        </div>

        <div className="mt-8 w-12 h-12 rounded-full bg-[#F4F4F5] flex items-center justify-center text-[#111111]">
          <KeyRound size={22} strokeWidth={1.75} aria-hidden="true" />
        </div>

        <h2 className="text-[26px] font-black tracking-tight text-[#111111] mt-5">
          Create a Passkey
        </h2>
        <p className="text-[14px] text-neutral-600 mt-3 leading-relaxed">
          Passkeys let you sign in with your device (Face ID, fingerprint or PIN). It is the fastest and most secure way to log in.
        </p>
      </div>

      <div className="mt-auto pt-8 flex flex-col gap-3">
        <button
          type="button"
          onClick={() => finishSignIn(true)}
          className="h-12 w-full rounded-full bg-black hover:bg-neutral-900 text-white text-[14px] font-semibold transition-colors"
        >
          Add Passkey
        </button>

        <button
          type="button"
          onClick={() => finishSignIn(false)}
          className="h-12 w-full rounded-full border border-neutral-300 hover:border-black bg-white text-[#111111] text-[14px] font-semibold transition-colors"
        >
          Maybe Later
        </button>
      </div>
    </div>
  );
}
