import type { Metadata } from "next";
import { LandingV1 } from "../swp-2027/_v1/landing";

// Versión 1 de la landing (antes del rediseño), para comparar con /swp-2027-v2. No enlazada ni indexada.
export const metadata: Metadata = {
  title: "v1 · Shuffle Warriors Perú 2027",
  robots: { index: false, follow: false },
};

export default function V1() {
  return <LandingV1 />;
}
