import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { useStore } from "../context/StoreContext";

export type RegionCode =
  | "US"
  | "CA-EN"
  | "CA-FR"
  | "MX"
  | "BR"
  | "HT"
  | "GB"
  | "FR"
  | "DE"
  | "IT"
  | "ES"
  | "NL"
  | "SE"
  | "NO"
  | "DK"
  | "AT"
  | "CH"
  | "PL"
  | "JP"
  | "KR"
  | "CN"
  | "TW"
  | "AU"
  | "NZ"
  | "AE"
  | "ZA";

export type RegionGroup = "Americas" | "Europe" | "Asia-Pacific" | "Middle East & Africa";

export interface RegionInfo {
  code: RegionCode;
  name: string;
  language: string;
  shortLang: string;
  currency: string;
  group: RegionGroup;
}

const REGION_GROUPS: RegionGroup[] = [
  "Americas",
  "Europe",
  "Asia-Pacific",
  "Middle East & Africa",
];

export const REGIONS: RegionInfo[] = [
  // Americas
  { code: "US", name: "United States", language: "English", shortLang: "EN", currency: "USD", group: "Americas" },
  { code: "CA-EN", name: "Canada (English)", language: "English", shortLang: "EN", currency: "CAD", group: "Americas" },
  { code: "CA-FR", name: "Canada (Français)", language: "Français", shortLang: "FR", currency: "CAD", group: "Americas" },
  { code: "MX", name: "México (Español)", language: "Español", shortLang: "ES", currency: "MXN", group: "Americas" },
  { code: "BR", name: "Brasil (Português)", language: "Português", shortLang: "PT", currency: "BRL", group: "Americas" },
  { code: "HT", name: "Haïti (Kreyòl Ayisyen / Français)", language: "Kreyòl Ayisyen / Français", shortLang: "HT", currency: "HTG", group: "Americas" },

  // Europe
  { code: "GB", name: "United Kingdom", language: "English", shortLang: "EN", currency: "GBP", group: "Europe" },
  { code: "FR", name: "France (Français)", language: "Français", shortLang: "FR", currency: "EUR", group: "Europe" },
  { code: "DE", name: "Deutschland (Deutsch)", language: "Deutsch", shortLang: "DE", currency: "EUR", group: "Europe" },
  { code: "IT", name: "Italia (Italiano)", language: "Italiano", shortLang: "IT", currency: "EUR", group: "Europe" },
  { code: "ES", name: "España (Español)", language: "Español", shortLang: "ES", currency: "EUR", group: "Europe" },
  { code: "NL", name: "Nederland (Nederlands)", language: "Nederlands", shortLang: "NL", currency: "EUR", group: "Europe" },
  { code: "SE", name: "Sverige (Svenska)", language: "Svenska", shortLang: "SV", currency: "SEK", group: "Europe" },
  { code: "NO", name: "Norge (Norsk)", language: "Norsk", shortLang: "NO", currency: "NOK", group: "Europe" },
  { code: "DK", name: "Danmark (Dansk)", language: "Dansk", shortLang: "DA", currency: "DKK", group: "Europe" },
  { code: "AT", name: "Österreich (Deutsch)", language: "Deutsch", shortLang: "DE", currency: "EUR", group: "Europe" },
  { code: "CH", name: "Schweiz / Suisse (Deutsch / Français)", language: "Deutsch / Français", shortLang: "DE", currency: "CHF", group: "Europe" },
  { code: "PL", name: "Polska (Polski)", language: "Polski", shortLang: "PL", currency: "PLN", group: "Europe" },

  // Asia-Pacific
  { code: "JP", name: "Japan / 日本 (日本語)", language: "日本語 (Japanese)", shortLang: "JA", currency: "JPY", group: "Asia-Pacific" },
  { code: "KR", name: "South Korea / 대한민국 (한국어)", language: "한국어 (Korean)", shortLang: "KO", currency: "KRW", group: "Asia-Pacific" },
  { code: "CN", name: "China / 中国 (简体中文)", language: "简体中文 (Chinese)", shortLang: "ZH", currency: "CNY", group: "Asia-Pacific" },
  { code: "TW", name: "Taiwan / 台灣 (繁體中文)", language: "繁體中文", shortLang: "ZH", currency: "TWD", group: "Asia-Pacific" },
  { code: "AU", name: "Australia", language: "English", shortLang: "EN", currency: "AUD", group: "Asia-Pacific" },
  { code: "NZ", name: "New Zealand", language: "English", shortLang: "EN", currency: "NZD", group: "Asia-Pacific" },

  // Middle East & Africa
  { code: "AE", name: "United Arab Emirates (العربية / English)", language: "العربية / English", shortLang: "AR", currency: "AED", group: "Middle East & Africa" },
  { code: "ZA", name: "South Africa", language: "English", shortLang: "EN", currency: "ZAR", group: "Middle East & Africa" },
];

export function isValidRegion(value: string | null): value is RegionCode {
  return !!value && REGIONS.some((r) => r.code === value);
}

export function getRegion(code: RegionCode): RegionInfo {
  return REGIONS.find((r) => r.code === code) ?? REGIONS[0];
}

export function RegionFlag({ code, className = "w-5 h-3.5" }: { code: RegionCode; className?: string }) {
  const c = `${className} shrink-0 block`;

  switch (code) {
    case "CA-EN":
    case "CA-FR":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#FFFFFF" />
          <rect width="7" height="20" fill="#D52B1E" />
          <rect x="21" width="7" height="20" fill="#D52B1E" />
          <polygon points="14,4 15.6,8.2 18.8,7.6 16.9,11.2 19,12.4 14.7,12.8 14.7,16 13.3,16 13.3,12.8 9,12.4 11.1,11.2 9.2,7.6 12.4,8.2" fill="#D52B1E" />
        </svg>
      );
    case "MX":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="9.33" height="20" fill="#006847" />
          <rect x="9.33" width="9.34" height="20" fill="#FFFFFF" />
          <rect x="18.67" width="9.33" height="20" fill="#CE1126" />
          <circle cx="14" cy="10" r="2.2" fill="#8C5E3C" />
        </svg>
      );
    case "BR":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#009739" />
          <polygon points="14,2.5 25,10 14,17.5 3,10" fill="#FEDD00" />
          <circle cx="14" cy="10" r="4" fill="#012169" />
          <path d="M10.2,9.2 Q14,8.2 17.8,10.6" stroke="#FFFFFF" strokeWidth="1" fill="none" />
        </svg>
      );
    case "HT":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="10" fill="#00209F" />
          <rect y="10" width="28" height="10" fill="#D21034" />
          <rect x="11.5" y="7.5" width="5" height="5" fill="#FFFFFF" />
          <rect x="13" y="9" width="2" height="2.4" fill="#006A38" />
        </svg>
      );
    case "GB":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#012169" />
          <path d="M0,0 L28,20 M28,0 L0,20" stroke="#FFFFFF" strokeWidth="4" />
          <path d="M0,0 L28,20 M28,0 L0,20" stroke="#C8102E" strokeWidth="2" />
          <path d="M14,0 V20 M0,10 H28" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M14,0 V20 M0,10 H28" stroke="#C8102E" strokeWidth="3.5" />
        </svg>
      );
    case "FR":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="9.33" height="20" fill="#002395" />
          <rect x="9.33" width="9.34" height="20" fill="#FFFFFF" />
          <rect x="18.67" width="9.33" height="20" fill="#ED2939" />
        </svg>
      );
    case "DE":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="6.67" fill="#000000" />
          <rect y="6.67" width="28" height="6.66" fill="#DD0000" />
          <rect y="13.33" width="28" height="6.67" fill="#FFCE00" />
        </svg>
      );
    case "IT":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="9.33" height="20" fill="#009246" />
          <rect x="9.33" width="9.34" height="20" fill="#FFFFFF" />
          <rect x="18.67" width="9.33" height="20" fill="#CE2B37" />
        </svg>
      );
    case "ES":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="5" fill="#AA151B" />
          <rect y="5" width="28" height="10" fill="#F1BF00" />
          <rect y="15" width="28" height="5" fill="#AA151B" />
          <rect x="6" y="7.5" width="3" height="5" fill="#AA151B" />
        </svg>
      );
    case "NL":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="6.67" fill="#AE1C28" />
          <rect y="6.67" width="28" height="6.66" fill="#FFFFFF" />
          <rect y="13.33" width="28" height="6.67" fill="#21468B" />
        </svg>
      );
    case "SE":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#006AA7" />
          <rect x="8" width="4" height="20" fill="#FECC00" />
          <rect y="8" width="28" height="4" fill="#FECC00" />
        </svg>
      );
    case "NO":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#BA0C2F" />
          <rect x="7" width="6" height="20" fill="#FFFFFF" />
          <rect y="7" width="28" height="6" fill="#FFFFFF" />
          <rect x="8.5" width="3" height="20" fill="#00205B" />
          <rect y="8.5" width="28" height="3" fill="#00205B" />
        </svg>
      );
    case "DK":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#C60C30" />
          <rect x="8" width="3.5" height="20" fill="#FFFFFF" />
          <rect y="8.25" width="28" height="3.5" fill="#FFFFFF" />
        </svg>
      );
    case "AT":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="6.67" fill="#ED2939" />
          <rect y="6.67" width="28" height="6.66" fill="#FFFFFF" />
          <rect y="13.33" width="28" height="6.67" fill="#ED2939" />
        </svg>
      );
    case "CH":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#D52B1E" />
          <rect x="12" y="4" width="4" height="12" fill="#FFFFFF" />
          <rect x="8" y="8" width="12" height="4" fill="#FFFFFF" />
        </svg>
      );
    case "PL":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="10" fill="#FFFFFF" />
          <rect y="10" width="28" height="10" fill="#DC143C" />
        </svg>
      );
    case "JP":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#FFFFFF" />
          <circle cx="14" cy="10" r="5.5" fill="#BC002D" />
        </svg>
      );
    case "KR":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#FFFFFF" />
          <path d="M9.5,10 A4.5,4.5 0 0 1 18.5,10 Z" fill="#CD2E3A" />
          <path d="M9.5,10 A4.5,4.5 0 0 0 18.5,10 Z" fill="#0047A0" />
          <path d="M4,4 L6.5,6.5 M21.5,13.5 L24,16 M24,4 L21.5,6.5 M6.5,13.5 L4,16" stroke="#111111" strokeWidth="1.2" />
        </svg>
      );
    case "CN":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#DE2910" />
          <circle cx="6.2" cy="6" r="2.2" fill="#FFDE00" />
          <circle cx="10.5" cy="3.5" r="0.7" fill="#FFDE00" />
          <circle cx="12" cy="5.5" r="0.7" fill="#FFDE00" />
          <circle cx="11.8" cy="8" r="0.7" fill="#FFDE00" />
          <circle cx="10.2" cy="9.7" r="0.7" fill="#FFDE00" />
        </svg>
      );
    case "TW":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#FE0000" />
          <rect width="14" height="10" fill="#000095" />
          <circle cx="7" cy="5" r="2.4" fill="#FFFFFF" />
        </svg>
      );
    case "AU":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#00008B" />
          <path d="M0,0 L14,10 M14,0 L0,10" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M7,0 V10 M0,5 H14" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M7,0 V10 M0,5 H14" stroke="#FF0000" strokeWidth="1.6" />
          <circle cx="21" cy="5" r="0.9" fill="#FFFFFF" />
          <circle cx="24" cy="8.5" r="0.9" fill="#FFFFFF" />
          <circle cx="21" cy="14" r="1" fill="#FFFFFF" />
          <circle cx="18.5" cy="9.5" r="0.85" fill="#FFFFFF" />
          <circle cx="7" cy="15" r="1.4" fill="#FFFFFF" />
        </svg>
      );
    case "NZ":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#00247D" />
          <path d="M0,0 L14,10 M14,0 L0,10" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M7,0 V10 M0,5 H14" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M7,0 V10 M0,5 H14" stroke="#CC142B" strokeWidth="1.6" />
          <circle cx="21" cy="5.2" r="1.1" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.5" />
          <circle cx="24" cy="9.2" r="1" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.5" />
          <circle cx="21" cy="15" r="1.2" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.5" />
          <circle cx="18.5" cy="9.8" r="0.95" fill="#CC142B" stroke="#FFFFFF" strokeWidth="0.5" />
        </svg>
      );
    case "AE":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="6.67" fill="#00732F" />
          <rect y="6.67" width="28" height="6.66" fill="#FFFFFF" />
          <rect y="13.33" width="28" height="6.67" fill="#000000" />
          <rect width="7" height="20" fill="#FF0000" />
        </svg>
      );
    case "ZA":
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="10" fill="#E03C31" />
          <rect y="10" width="28" height="10" fill="#001489" />
          <path d="M0,0 L12,10 L0,20" fill="none" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M12,10 H28" stroke="#FFFFFF" strokeWidth="7" />
          <path d="M0,0 L12,10 L0,20 M12,10 H28" fill="none" stroke="#007749" strokeWidth="4.2" />
          <polygon points="0,3.2 8.2,10 0,16.8" fill="#FFB81C" />
          <polygon points="0,5.2 5.8,10 0,14.8" fill="#000000" />
        </svg>
      );
    default:
      // United States
      return (
        <svg viewBox="0 0 28 20" className={c} aria-hidden="true">
          <rect width="28" height="20" fill="#FFFFFF" />
          {[0, 3.08, 6.16, 9.24, 12.32, 15.4, 18.48].map((y) => (
            <rect key={y} y={y} width="28" height="1.54" fill="#B22234" />
          ))}
          <rect width="12.5" height="10.78" fill="#3C3B6E" />
          {[2, 4.3, 6.6, 8.9].map((cy, rowIdx) =>
            [2, 4.5, 7, 9.5].map((cx) => (
              <circle key={`${rowIdx}-${cx}`} cx={rowIdx % 2 === 1 ? cx + 0.6 : cx} cy={cy} r="0.55" fill="#FFFFFF" />
            ))
          )}
        </svg>
      );
  }
}

export default function LocationPage() {
  const { region, setRegion, closeLocation } = useStore();
  const [selectedCode, setSelectedCode] = useState<RegionCode>(region);
  const selected = getRegion(selectedCode);

  const handleGo = () => {
    setRegion(selectedCode);
    closeLocation();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="bg-white">
      <div className="max-w-[440px] mx-auto py-16 px-4 text-left">
        <h1 className="text-[26px] font-medium text-neutral-900 mb-3">Welcome to MOTIVE</h1>
        <p className="text-[13px] text-neutral-800 mb-3">Please select your delivery location:</p>

        <div className="relative mt-4">
          <label
            htmlFor="motive-country-select"
            className="absolute -top-2 left-2.5 bg-white px-1 text-[11px] text-neutral-700 z-10 pointer-events-none"
          >
            Country/Region *
          </label>
          <select
            id="motive-country-select"
            value={selectedCode}
            onChange={(e) => setSelectedCode(e.target.value as RegionCode)}
            className="h-12 border border-neutral-500 rounded-[4px] px-3.5 pr-10 text-[14px] w-full bg-white text-neutral-900 appearance-none focus:outline-none focus:border-neutral-900"
          >
            {REGION_GROUPS.map((group) => (
              <optgroup key={group} label={group}>
                {REGIONS.filter((r) => r.group === group).map((r) => (
                  <option key={r.code} value={r.code}>
                    {r.name}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          <ChevronDown
            size={16}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-700 pointer-events-none"
            aria-hidden="true"
          />
        </div>

        <div className="flex items-center gap-2.5 mt-4 text-[13px] text-neutral-800">
          <RegionFlag code={selected.code} className="w-5 h-3.5" />
          <span className="font-medium">{selected.name}</span>
          <span className="text-neutral-400">·</span>
          <span className="text-neutral-600">{selected.shortLang}</span>
        </div>

        <div className="text-[13px] text-neutral-800 space-y-2 mt-3 mb-6">
          <p>
            <span className="font-medium">Language:</span> {selected.language}
          </p>
          <p>
            <span className="font-medium">Currency:</span> {selected.currency}
          </p>
        </div>

        <button
          onClick={handleGo}
          className="h-11 bg-[#1C1C1C] hover:bg-black text-white text-[13px] font-semibold rounded-[4px] w-full transition-colors"
        >
          Go
        </button>

        <p className="text-[12px] text-neutral-600 mt-3 leading-relaxed">
          Please note that by changing your location all items in your shopping cart will be removed.
        </p>
      </div>
    </main>
  );
}
