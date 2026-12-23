import { useState } from "react";
import Logo from "./Logo";

const SOCIALS = [
  { label: "YouTube", short: "YT" },
  { label: "Instagram", short: "IG" },
  { label: "TikTok", short: "TT" },
  { label: "Pinterest", short: "P" },
];

const COLUMNS: Record<string, string[]> = {
  Shop: ["Women's", "Men's", "Kids'", "Footwear", "Equipment", "By Activity", "Gift Guides", "Seasonal Drops"],
  Help: ["Help Center", "Size Chart", "Shipping & Returns", "Partner Info", "Contact Us", "FAQ"],
  "About Us": ["Who We Are", "Our Vision", "Sustainability", "Editorial Stories", "Brand Partners", "Careers"],
  Discover: ["Men's Fall Jackets", "Gear For Rainy Hikes", "Cold Weather Gear", "Everyday Sneakers", "Technical Fleece", "Large Duffel Bags"],
  Explore: ["MOTIVE Pass", "The MOTIVE App", "Upcoming Drops", "Student Perks", "Member Access"],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [joined, setJoined] = useState(false);

  const join = () => {
    if (!/^\S+@\S+\.\S+$/.test(email) || !agreed) return;
    setJoined(true);
  };

  return (
    <footer className="bg-white border-t border-neutral-200">
      <div className="max-w-5xl mx-auto px-8 pt-14 pb-12">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
          {Object.entries(COLUMNS).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="text-[13px] font-bold tracking-wide mb-4">{heading}</h3>
              <ul className="flex flex-col gap-2.5">
                {links.map((label) => (
                  <li key={label}>
                    <a href="#" className="text-[13px] text-neutral-600 hover:text-neutral-900">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-neutral-200 pt-10 mt-12 grid lg:grid-cols-2 gap-10">
          {/* Left: newsletter + archive */}
          <div>
            <h3 className="text-[16px] font-bold mb-1">Join Our Email List</h3>
            <p className="text-sm text-neutral-600 mb-4">Movement is everywhere. Even in your inbox.</p>
            {joined ? (
              <p className="text-sm font-semibold mb-4">You're on the list.</p>
            ) : (
              <>
                <div className="flex mb-3">
                  <input
                    type="email"
                    placeholder="Email Address *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 border border-neutral-400 border-r-0 px-3.5 py-3 text-sm"
                  />
                  <button onClick={join} aria-label="Join" className="bg-[#111111] text-white px-5 font-bold">
                    →
                  </button>
                </div>
                <label className="flex items-center gap-2 text-[12px] text-neutral-500 mb-6">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />I agree to the Privacy Policy
                </label>
              </>
            )}
            <h3 className="text-[16px] font-bold mb-3">Explore the Archive</h3>
            <button
              onClick={() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" })}
              className="bg-[#111111] text-white font-bold text-[13px] tracking-wide px-8 py-3.5"
            >
              Browse Catalog
            </button>
          </div>

          {/* Right: social + app + disclosure */}
          <div className="flex flex-col lg:items-end gap-5">
            <div>
              <p className="text-[13px] font-bold mb-3 lg:text-right">Follow MOTIVE</p>
              <div className="flex gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href="#"
                    aria-label={s.label}
                    className="w-9 h-9 border border-neutral-300 flex items-center justify-center text-[11px] font-bold"
                  >
                    {s.short}
                  </a>
                ))}
              </div>
            </div>
            <div className="lg:text-right">
              <p className="text-[13px] font-bold mb-2">Download the App</p>
              <a href="#" className="inline-block bg-[#111111] text-white text-[12px] font-semibold px-4 py-2.5">
                Download on the App Store
              </a>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <Logo markSize={24} />
            </div>
            <p className="text-[11px] text-neutral-400 lg:text-right max-w-sm">
              As an Amazon Associate, MOTIVE earns from qualifying purchases. All trademarks and brand names are property of their
              respective holders.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
