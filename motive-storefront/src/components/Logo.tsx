/**
 * The Kinetic Arrow-M: a forward-leaning, geometric M whose center vertex
 * is pulled down and to the right into a sharp chevron/arrow notch.
 * Built from three plain shapes (two slanted strokes, one stroked chevron)
 * so the geometry stays simple and verifiable — no mountain-peak silhouette.
 */
function MMark({ fill }: { fill: string }) {
  return (
    <g>
      <polygon points="5,27 10,27 13,5 8,5" fill={fill} />
      <polygon points="19,27 24,27 27,5 22,5" fill={fill} />
      <path d="M13,6 L20,23 L22,6" stroke={fill} strokeWidth={5} fill="none" strokeLinecap="square" strokeLinejoin="round" />
    </g>
  );
}

/** The 32x32 solid-black square mark used in the header and favicon. */
export function MarkSquare({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" fill="#111111" />
      <MMark fill="#FFFFFF" />
    </svg>
  );
}

/** Logo lockup: the square mark beside the MOTIVE wordmark. */
export default function Logo({ markSize = 32 }: { markSize?: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <MarkSquare size={markSize} />
      <span className="font-black tracking-tight text-[20px] leading-none">MOTIVE</span>
    </span>
  );
}

/** Used only inside the circular MOTIVE PASS badge, drawn black-on-white. */
export function MMarkOnWhite({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <MMark fill="#111111" />
    </svg>
  );
}
