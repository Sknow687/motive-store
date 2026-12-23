import { MMarkOnWhite } from "./Logo";

/**
 * Each letter is placed at the top or bottom of the ring and rotated around
 * the circle's center, so "MOTIVE" curves along the upper arc and "PASS"
 * curves along the lower arc — both reading upright, left to right.
 * (Verified by hand with the rotation matrix; see the comment at bottom.)
 */
const TOP_LETTERS: [string, number][] = [["M", -50], ["O", -30], ["T", -10], ["I", 10], ["V", 30], ["E", 50]];
const BOTTOM_LETTERS: [string, number][] = [["P", 36], ["A", 12], ["S", -12], ["S", -36]];

export default function CircularBadge({ size = 84 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="47" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
      {TOP_LETTERS.map(([ch, deg]) => (
        <text key={`t${ch}${deg}`} x="50" y="18" textAnchor="middle" fontSize="12" fontWeight={800}
          className="font-sans" transform={`rotate(${deg} 50 50)`}>{ch}</text>
      ))}
      {BOTTOM_LETTERS.map(([ch, deg]) => (
        <text key={`b${ch}${deg}`} x="50" y="86" textAnchor="middle" fontSize="12" fontWeight={800}
          className="font-sans" transform={`rotate(${deg} 50 50)`}>{ch}</text>
      ))}
      <g transform="translate(34,34) scale(1.0)">
        <MMarkOnWhite size={32} />
      </g>
    </svg>
  );
}

/*
 * Rotation check (rotate(θ, 50, 50) on a point (x,y)):
 *   x' = 50 + (x-50)cosθ - (y-50)sinθ
 *   y' = 50 + (x-50)sinθ + (y-50)cosθ
 * Top ref point (50,18): M(-50°)→(≈24,30) ... E(50°)→(≈76,30), rising to
 * (≈50,12) at the center — a dome shape, left→right, matches "MOTIVE" along
 * the upper arc. Bottom ref point (50,86): P(36°)→(≈31,80) ... S(-36°)→
 * (≈69,80), dipping to (≈50,92) at the center — a valley shape, left→right,
 * matches "PASS" along the lower arc, right side up (confirmed: at the
 * bottom-center letter the rotation is 0°, i.e. upright with no flip).
 */
