import type { Metadata } from "next";
import { Teaser } from "../../teaser";

// Vista previa del suspense en cualquier fecha: ?fecha=2026-12-27 (y opcional &teaser=<código del reel>). No enlazada ni indexada.
export const metadata: Metadata = {
  title: "Vista previa del suspense · Shuffle Warriors Perú 2027",
  robots: { index: false, follow: false },
};

export default async function SuspensePreview({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const { fecha, teaser } = await searchParams;
  const day = typeof fecha === "string" && /^\d{4}-\d{2}-\d{2}$/.test(fecha) ? new Date(`${fecha}T12:00:00-05:00`).getTime() : undefined;
  const id = typeof teaser === "string" && /^[\w-]{6,20}$/.test(teaser) ? teaser : undefined;
  return <Teaser now={day} teaser={id} />;
}
