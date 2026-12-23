import { useId } from "react";

/**
 * MOTIVE Circular Expedition Crest:
 * - Outer stone-gray (#E5E7EB) ring with #111111 border and curved MOTIVE / MOVES YOU arcs
 * - Inner split ring: #111111 jet-black left half, #DC2626 crimson-red right half
 * - White center circle with subtle gray topographic contour lines and a sharp #111111
 *   square emblem with stacked MOT / IVE wordmark.
 */
export default function CircularBadge({ size = 92 }: { size?: number }) {
  const uid = useId().replace(/:/g, "");
  const topArcId = `motive-top-arc-${uid}`;
  const bottomArcId = `motive-bot-arc-${uid}`;
  const centerClipId = `motive-center-clip-${uid}`;

  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true" className="shrink-0 max-w-full max-h-full">
      <defs>
        {/* Top clockwise arc: glyphs rise away from center inside the stone-gray outer ring */}
        <path id={topArcId} d="M 12.2,50 A 37.8,37.8 0 0 1 87.8,50" />
        {/* Bottom counter-clockwise arc: glyphs rise toward center, upright left-to-right */}
        <path id={bottomArcId} d="M 6,50 A 44,44 0 0 0 94,50" />
        {/* Clip topographic contours cleanly inside the white center circle */}
        <clipPath id={centerClipId}>
          <circle cx="50" cy="50" r="25.5" />
        </clipPath>
      </defs>

      {/* Outer stone-gray ring */}
      <circle cx="50" cy="50" r="48.5" fill="#E5E7EB" stroke="#111111" strokeWidth="2.5" />

      {/* Curved uppercase ring typography */}
      <text
        fill="#111111"
        fontSize="9.2"
        fontWeight="800"
        letterSpacing="1.6"
        className="font-sans"
      >
        <textPath href={`#${topArcId}`} startOffset="50%" textAnchor="middle">
          MOTIVE
        </textPath>
      </text>
      <text
        fill="#111111"
        fontSize="8.2"
        fontWeight="800"
        letterSpacing="1.3"
        className="font-sans"
      >
        <textPath href={`#${bottomArcId}`} startOffset="50%" textAnchor="middle">
          MOVES YOU
        </textPath>
      </text>

      {/* Inner split ring: jet-black left half / crimson-red right half */}
      <path d="M 50,15.5 A 34.5,34.5 0 0 0 50,84.5 Z" fill="#111111" />
      <path d="M 50,15.5 A 34.5,34.5 0 0 1 50,84.5 Z" fill="#DC2626" />
      <circle cx="50" cy="50" r="34.5" fill="none" stroke="#111111" strokeWidth="1.2" />

      {/* White center circle with subtle gray topographic contours */}
      <circle cx="50" cy="50" r="25.5" fill="#FFFFFF" stroke="#111111" strokeWidth="1.2" />
      <g clipPath={`url(#${centerClipId})`} fill="none" stroke="#CBD5E1" strokeWidth="0.9">
        <path d="M 21,39 C 29,34 36,42 45,35 C 55,27 65,33 79,28" />
        <path d="M 20,47 C 31,42 38,48 48,43 C 58,38 66,44 80,39" />
        <path d="M 21,55 C 32,51 40,59 51,54 C 62,49 69,56 79,51" />
        <path d="M 23,63 C 33,59 41,66 52,62 C 63,58 70,64 78,60" />
        <path d="M 27,71 C 37,67 45,73 56,70 C 64,68 70,71 75,68" />
        <path d="M 30,29 C 38,32 45,25 56,28 C 63,30 68,26 73,25" />
      </g>

      {/* Sharp #111111 black square center emblem with stacked MOTIVE */}
      <rect x="35" y="35" width="30" height="30" fill="#111111" />
      <text
        x="50"
        y="48.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="9.2"
        fontWeight="900"
        letterSpacing="0.8"
        className="font-sans"
      >
        MOT
      </text>
      <text
        x="50"
        y="59.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="9.2"
        fontWeight="900"
        letterSpacing="1.2"
        className="font-sans"
      >
        IVE
      </text>
    </svg>
  );
}
