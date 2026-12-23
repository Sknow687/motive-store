import CircularBadge from "./CircularBadge";

/** Circular Expedition Crest mark used in the header, footer, and favicon. */
export function MarkSquare({ size = 44 }: { size?: number }) {
  return <CircularBadge size={size} />;
}

/** Logo lockup: the Circular Expedition Crest beside the bold MOTIVE wordmark. */
export default function Logo({
  markSize = 44,
  responsiveHeader = false,
}: {
  markSize?: number;
  responsiveHeader?: boolean;
}) {
  if (responsiveHeader) {
    return (
      <span className="flex items-center gap-2.5 lg:gap-3">
        <span className="w-10 h-10 lg:w-11 lg:h-11 shrink-0 flex items-center justify-center">
          <CircularBadge size={44} />
        </span>
        <span className="font-black tracking-tight text-[20px] lg:text-[23px] text-[#111111] leading-none">MOTIVE</span>
      </span>
    );
  }
  return (
    <span className="flex items-center gap-2.5">
      <CircularBadge size={markSize} />
      <span className="font-black tracking-tight text-[20px] text-[#111111] leading-none">MOTIVE</span>
    </span>
  );
}
