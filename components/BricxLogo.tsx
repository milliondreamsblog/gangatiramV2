import localFont from "next/font/local";
import { GangaTiramMark } from "@/components/GangaTiramMark";
import { cn } from "@/lib/utils";

/** The wordmark face (Lora Bold). Local rather than Google so the OG image
 *  can read the same file. */
export const wordmarkFont = localFont({
  src: "../public/fonts/lora/Lora-Bold.woff",
  weight: "700",
  display: "swap",
});

/**
 * The Ganga Tiram logo: the mark beside the stacked "Ganga / Tiram" wordmark.
 * The wordmark uses currentColor so it can be tinted via `text-*` /
 * `className` (white over the hero, black on light bands); the tile keeps its
 * own colours, with a soft shadow so it still reads on white.
 */
export function BricxLogo({ className }: { className?: string }) {
  return (
    <div
      aria-label="Ganga Tiram"
      role="img"
      className={cn("flex items-center gap-2", className)}
    >
      <GangaTiramMark className="size-9 shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)]" />
      <span
        className={cn(
          wordmarkFont.className,
          "flex flex-col whitespace-nowrap text-[18px] leading-[0.92] tracking-[-0.01em]",
        )}
      >
        <span>Ganga</span>
        <span>Tiram</span>
      </span>
    </div>
  );
}
