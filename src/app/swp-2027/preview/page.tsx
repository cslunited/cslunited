import type { Metadata } from "next";
import { Landing } from "../landing";

// Vista previa de la landing completa antes del lanzamiento. No enlazada ni indexada.
export const metadata: Metadata = {
  title: "Vista previa · Shuffle Warriors Perú 2027",
  robots: { index: false, follow: false },
};

export default function Preview() {
  return <Landing />;
}
