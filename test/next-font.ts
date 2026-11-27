// Vitest stand-in for next/font/local and next/font/google: the real loaders
// only run under Next's compiler and throw when called anywhere else. Returns
// the shape components read. Add a named export when a new Google font is used.
const font = () => ({ className: "", variable: "", style: { fontFamily: "serif" } });

export default font;
export const Inter = font;
export const Pixelify_Sans = font;
