import { nowMs } from "./teaser";

// Carpeta pública del Drive donde el diseñador sube los pósters de jueces: "01_NOMBRE@ig_2027-03-15.png".
// El número es el póster (orden de CATEGORIES) y la fecha, el día en que se revela en IG (hora de Lima).
// Vacío = aún no hay carpeta: se ven las siluetas genéricas.
export const JUDGES_FOLDER = "";
const JUDGE_NAME = /^(\d{1,2})_([^@.]+?)(?:@([\w.]+?))?_(\d{4}-\d{2}-\d{2})\.(?:png|webp|jpe?g)$/i;

const CATEGORIES = ["CS / Shuffle 1vs1", "CS / Shuffle 2vs2", "Open Style 1vs1", "Fem 1vs1"];

export type Judge = {
  category: string;
  name: string | null; // null hasta su fecha
  ig: string | null;
  photo: string | null; // foto real, solo desde su fecha
  silhouette: string; // silueta negra: la del Drive (sin cara ni ropa, la recorta /api/juez) o la genérica
};

export type DriveJudge = { id: string; name: string; ig: string | null; reveal: number };

/** Lee los archivos de la vista embebida pública de la carpeta. Clave = índice del póster (0-3). */
export function parseJudgesFolder(html: string) {
  const out = new Map<number, DriveJudge>();
  for (const [, id, title] of html.matchAll(/id="entry-([\w-]+)"[\s\S]*?flip-entry-title">([^<]+)</g)) {
    const m = JUDGE_NAME.exec(title.trim());
    if (!m) continue;
    const name = m[2].replace(/_/g, " ").toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
    out.set(Number(m[1]) - 1, { id, name, ig: m[3] ?? null, reveal: Date.parse(`${m[4]}T00:00:00-05:00`) });
  }
  return out;
}

export async function driveJudges(): Promise<Map<number, DriveJudge>> {
  if (!JUDGES_FOLDER) return new Map();
  try {
    const res = await fetch(`https://drive.google.com/embeddedfolderview?id=${JUDGES_FOLDER}`, { next: { revalidate: 300 } });
    return res.ok ? parseJudgesFolder(await res.text()) : new Map();
  } catch {
    return new Map();
  }
}

export const drivePhoto = (id: string, w = 900) => `https://lh3.googleusercontent.com/d/${id}=w${w}`;

export async function getJudges(): Promise<Judge[]> {
  const drive = await driveJudges();
  const now = nowMs();
  return CATEGORIES.map((category, i) => {
    const d = drive.get(i);
    const generic = `/sites/cslunited/jueces/incognito-${i + 1}.png`;
    if (!d) return { category, name: null, ig: null, photo: null, silhouette: generic };
    // Antes de su fecha la página no lleva ni el nombre ni la dirección de la foto: solo la silueta.
    if (now < d.reveal) return { category, name: null, ig: null, photo: null, silhouette: `/api/juez/${i + 1}` };
    return { category, name: d.name, ig: d.ig, photo: drivePhoto(d.id), silhouette: generic };
  });
}
