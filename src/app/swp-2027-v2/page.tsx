import type { Metadata } from "next";
import { LandingV2 } from "../swp-2027/_v2/landing";

// Versión 2 de la landing (capítulos del reencuentro), para comparar con /swp-2027-v1. No enlazada ni indexada.
export const metadata: Metadata = {
  title: "v2 · Shuffle Warriors Perú 2027",
  robots: { index: false, follow: false },
};

export default function V2() {
  return <LandingV2 />;
}
