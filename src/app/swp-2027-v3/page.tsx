import type { Metadata } from "next";
import { Landing } from "../swp-2027/landing";

// Versión 3 de la landing (base v1 + ajustes de la reunión). No enlazada ni indexada.
export const metadata: Metadata = {
  title: "v3 · Shuffle Warriors Perú 2027",
  robots: { index: false, follow: false },
};

export default function V3() {
  return <Landing />;
}
