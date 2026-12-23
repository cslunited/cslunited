import type { Metadata } from "next";
import { Landing } from "./landing";
import { Teaser } from "./teaser";

// Lanzamiento oficial de la web: hasta entonces el público ve la página de suspense.
// Cambia la fecha si se mueve el lanzamiento. La landing completa se puede revisar antes en /swp-2027/preview.
const LAUNCH = new Date("2027-02-26T00:00:00-05:00");

// La página se regenera cada hora, así cambia sola de suspense a landing el día del lanzamiento.
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Shuffle Warriors Perú 2027 · CSL United",
  description: "Shuffle Warriors Perú 2027, 5ta edición, del 28 de julio al 3 de agosto: meet up, rave, workshops y torneo de Cutting Shapes, Shuffle, Open Style y Fem en Lima. Organiza CSL United.",
};

const launched = () => Date.now() >= LAUNCH.getTime();

export default function Swp2027() {
  return launched() ? <Landing /> : <Teaser />;
}
