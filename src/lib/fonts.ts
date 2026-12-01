import { Lexend } from "next/font/google";

// next/font downloads the font at build time and serves it from this site:
// visitors never connect to Google.
export const lexend = Lexend({
  subsets: ["latin", "latin-ext"],
  variable: "--font-lexend",
  display: "swap",
});
