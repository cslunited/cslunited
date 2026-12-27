import type { Metadata } from "next";
import { Teaser } from "../../teaser";

// Vista previa del suspense: ?fecha=2026-12-27 (a mediodía) o con hora y zona, ?fecha=2026-12-27T11:59:50-05:00; el reloj avanza desde ahí.
// No enlazada ni indexada.
export const metadata: Metadata = {
  title: "Vista previa del suspense · Shuffle Warriors Perú 2027",
  robots: { index: false, follow: false },
};

export default async function SuspensePreview({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  const { fecha } = await searchParams;
  const m = typeof fecha === "string" ? /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2})?(Z|[+-]\d{2}:\d{2}))?$/.exec(fecha) : null;
  const t = m ? Date.parse(m[1] ? m[0] : `${m[0]}T12:00:00-05:00`) : NaN;
  return <Teaser now={Number.isNaN(t) ? undefined : t} />;
}
