import type { SVGProps } from "react";

/** The steps-into-the-river stroke, in the mark's 100-unit box. Shared with
 *  the diya card's canvas renderer. */
export const MARK_STEPS_PATH =
  "M21.5 26.7H32.9A3.5 3.5 0 0 1 36.4 30.2V38.6A3.5 3.5 0 0 0 39.9 42.1H48A3.5 3.5 0 0 1 51.5 45.6V53.8A3.5 3.5 0 0 0 55 57.3H63.6C71.3 57.3 77.6 61.5 77.6 66.7C77.6 73.2 67.6 78.5 55.2 78.5C45 78.5 34.5 75.8 28.8 72.1";

/**
 * The Ganga Tiram mark: ghat steps running down into the river, the sun above,
 * on a white tile. Keeps its own colours wherever it sits. Mirrors
 * `public/brand/ganga-tiram-mark.svg`, which the scripts build the favicon set
 * (`make-brand-icons.mjs`) and the full lockup (`make-logo-lockup.py`) from.
 */
export function GangaTiramMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden {...props}>
      <rect width="100" height="100" rx="24" fill="#fff" />
      <path
        d={MARK_STEPS_PATH}
        fill="none"
        stroke="#0a84b0"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="70.9" cy="27.9" r="7.5" fill="#e9a35f" />
    </svg>
  );
}
