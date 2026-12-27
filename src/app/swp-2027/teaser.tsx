import { CenterPortal } from "./teaser-portal";
import { GlitchPhrase } from "./teaser-phrase";

/*
 * Página de suspense hasta el lanzamiento de la web. Fondo: la escena de la primera historia (Rodro),
 * ampliada a pantalla completa con el portal central vacío para la persona principal.
 * Doce portales se abren solos hasta el reencuentro (27 dic): ahí el portal central abre el teaser.
 */

export const REUNION = "2026-12-27T12:00:00-05:00"; // mediodía de Lima; si cambia, cámbialo también en src/proxy.ts
// Título del portal: la frase final ilegible; el día del reencuentro, desde las 00:00, se arma letra a letra hasta REUNION.
export const FINAL_START = "2026-12-27T00:00:00-05:00";
export const FINAL_PHRASE = "Before the eyes of the world";
// Teaser: código del reel de Instagram (instagram.com/reel/<código>/) o, mejor, el .mp4 en /public (se reproduce solo, sin clic extra).
const TEASER: string | null = null;
const LAUNCH_LABEL = "26.02"; // fecha de apertura de la web que se anuncia tras el teaser
// Fondo: escena de las historias expandida (Higgsfield). PC 2560x1440 y móvil 768x1376; las proporciones están en globals.css (.scene).
export const SCENE_PC = "/sites/cslunited/teaser/escena-pc.jpg";
export const SCENE_MOVIL = "/sites/cslunited/teaser/escena-movil.jpg";

// Los que vuelven, en orden de aparición. `phrase`: la frase de su historia (es el título de la pestaña mientras sea la última). `photo`: recorte de su historia (el portal con la persona); `ig`: usuario sin @.
// Posición sobre la escena, en %: x/xm (PC/móvil, horizontal/vertical), suelo g/gm, alto h (en móvil se usa al 60 %).
// h: alto del portal en perspectiva, h ≈ 0.89 × (g − 52): 52 es la línea del horizonte de la escena.
export type Warrior = { name: string | null; phrase: string | null; ig: string | null; photo: string | null; date: string; x: number; xm: number; g: number; gm: number; h: number };
export const RETURNING: Warrior[] = [
  { name: "Rodro", phrase: "The moment has arrived", ig: "hwrodro", photo: "/sites/cslunited/teaser/rodro.jpg", date: "2026-12-17", x: 33.5, xm: 24, g: 70, gm: 66, h: 16 },
  { name: "Sheiki", phrase: "We knew that", ig: "sheiki._", photo: "/sites/cslunited/teaser/sheiki.jpg", date: "2026-12-17", x: 66.4, xm: 76, g: 70, gm: 66, h: 16 },
  { name: "Naydelin", phrase: "One Day", ig: "naydemonss", photo: "/sites/cslunited/teaser/naydelin.jpg", date: "2026-12-18", x: 21.9, xm: 14, g: 64.4, gm: 60, h: 11 },
  { name: "Angarita", phrase: "We Learned", ig: "carlos.angarita1", photo: "/sites/cslunited/teaser/angarita.jpg", date: "2026-12-20", x: 78, xm: 86, g: 64.4, gm: 60, h: 11 },
  { name: "Fobos", phrase: "We grew up", ig: "fobos_nightsoul", photo: "/sites/cslunited/teaser/fobos.jpg", date: "2026-12-21", x: 39.3, xm: 34, g: 59.7, gm: 56, h: 7 },
  { name: "Alison", phrase: "We are Here", ig: null, photo: "/sites/cslunited/teaser/alison.jpg", date: "2026-12-23", x: 60.6, xm: 66, g: 59.7, gm: 56, h: 7 },
  { name: "Gabo", phrase: "And Now", ig: null, photo: "/sites/cslunited/teaser/gabo.jpg", date: "2026-12-24", x: 28.7, xm: 22, g: 61.1, gm: 57.5, h: 8 },
  { name: "Kenshi", phrase: "But we remained", ig: "kenshi.shuffler", photo: "/sites/cslunited/teaser/kenshi.jpg", date: "2026-12-22", x: 71.2, xm: 78, g: 61.1, gm: 57.5, h: 8 },
  { name: "Zea", phrase: "Strong and United", ig: null, photo: "/sites/cslunited/teaser/zea.jpg", date: "2026-12-25", x: 13.2, xm: 16, g: 76, gm: 82, h: 21 },
  { name: "Elvis", phrase: "Some People Left us", ig: null, photo: "/sites/cslunited/teaser/elvis.jpg", date: "2026-12-26", x: 86.7, xm: 84, g: 76, gm: 82, h: 21 },
  { name: "Mariano", phrase: "Before the eyes of the world", ig: null, photo: "/sites/cslunited/teaser/mariano.jpg", date: "2026-12-26", x: 42.3, xm: 37, g: 66, gm: 63, h: 12.5 },
  { name: "Bash", phrase: "Once again", ig: null, photo: "/sites/cslunited/teaser/bash.jpg", date: "2026-12-26", x: 57.4, xm: 63.5, g: 66, gm: 63, h: 12.5 },
];

// Carpeta pública Fotos_SneakPeak del Drive de CSL. Cada foto "NN_NOMBRE@ig.jpg" abre el portal NN
// (el @ig es opcional). Se relee cada 5 min: subir la foto al Drive es publicarla.
const DRIVE_FOLDER = "13A9vbmyOeOHa8Q1uA17gkTUtLd3z5S6f";
const DRIVE_NAME = /^(\d{1,2})_([^@.]+?)(?:@([\w.]+?))?\.(?:jpe?g|png|webp)$/i;

/** Lee los archivos de la carpeta (vista embebida pública, sin clave). Si falla, se queda con lo local. */
export function parseDriveFolder(html: string) {
  const out = new Map<number, { name: string; ig: string | null; photo: string }>();
  for (const [, id, title] of html.matchAll(/id="entry-([\w-]+)"[\s\S]*?flip-entry-title">([^<]+)</g)) {
    const m = DRIVE_NAME.exec(title.trim());
    if (!m) continue;
    const name = m[2].replace(/_/g, " ").toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());
    out.set(Number(m[1]) - 1, { name, ig: m[3] ?? null, photo: `https://lh3.googleusercontent.com/d/${id}=w900` });
  }
  return out;
}

async function withDrivePhotos(): Promise<Warrior[]> {
  try {
    const res = await fetch(`https://drive.google.com/embeddedfolderview?id=${DRIVE_FOLDER}`, { next: { revalidate: 300 } });
    if (!res.ok) return RETURNING;
    const drive = parseDriveFolder(await res.text());
    // Las fotos ya recortadas a mano (en /public) ganan; el Drive rellena los portales que faltan.
    return RETURNING.map((w, i) => {
      const d = drive.get(i);
      if (!d) return w;
      // Con foto recortada a mano solo se toma del Drive el IG (si aquí falta); si no, todo.
      return w.photo ? { ...w, ig: w.ig ?? d.ig } : { ...w, name: d.name, ig: d.ig ?? w.ig, photo: d.photo };
    });
  } catch {
    return RETURNING;
  }
}

export const nowMs = () => Date.now();
export const isPast = (iso: string, now: number) => now >= new Date(iso.length === 10 ? `${iso}T00:00:00-05:00` : iso).getTime();

/** Frase de la última historia revelada (sin nombrar el evento antes del reencuentro). */
export function currentPhrase(now = nowMs()) {
  const said = RETURNING.filter((w) => w.phrase && isPast(w.date, now));
  return said.at(-1)?.phrase ?? "The time is coming";
}

export function Gate({ w, open }: { w: Warrior; open: boolean }) {
  const style = { "--x": w.x, "--xm": w.xm, "--g": w.g, "--gm": w.gm, "--h": w.h, zIndex: Math.round(w.g) } as React.CSSProperties;
  const inner = (
    <>
      <span className="gate-light">
        {/* eslint-disable-next-line @next/next/no-img-element -- recorte de la historia dentro del portal */}
        {open && w.photo && <img src={w.photo} alt="" className="size-full object-cover" />}
      </span>
    </>
  );
  const cls = `gate-door ${open ? "is-open" : ""}`;
  return open && w.ig ? (
    <a href={`https://www.instagram.com/${w.ig}/`} target="_blank" rel="noopener noreferrer" aria-label={`${w.name ?? w.ig} en Instagram`} className={cls} style={style}>
      {inner}
    </a>
  ) : (
    <span aria-hidden={!open} className={cls} style={style}>
      {inner}
    </span>
  );
}

/** `now`/`teaserId` solo los fuerza la vista previa (/swp-2027/preview/suspense?fecha=…). */
export async function Teaser({ now, teaser = TEASER }: { now?: number; teaser?: string | null }) {
  const t = now ?? nowMs();
  const reunited = isPast(REUNION, t);
  const warriors = await withDrivePhotos();
  // Un portal se abre cuando tiene foto (subida al Drive); la vista previa con ?fecha= abre también por fecha.
  const isOpen = (w: Warrior) => !!w.photo || (now !== undefined && isPast(w.date, t));
  const opened = warriors.filter(isOpen).length;

  return (
    <main className="relative h-svh overflow-hidden bg-[#1a1626] text-white">
      <h1 className="sr-only">{reunited ? "Shuffle Warriors Perú 2027" : currentPhrase(t)}</h1>
      <div className="scene">
        <picture>
          <source media="(orientation: portrait)" srcSet={SCENE_MOVIL} />
          <img src={SCENE_PC} alt="" className="absolute inset-0 size-full" fetchPriority="high" />
        </picture>
        {warriors.map((w) => (
          <Gate key={w.x} w={w} open={isOpen(w)} />
        ))}
        <CenterPortal reunited={reunited} reunion={REUNION} teaser={reunited ? teaser : null} launchLabel={LAUNCH_LABEL} />
      </div>

      <p className="absolute inset-x-0 top-[9svh] z-[90] px-5 text-center text-[clamp(1.2rem,2.6vw,2rem)] font-medium italic tracking-wide text-white/95 [text-shadow:0_2px_20px_rgb(0_0_0/0.5)]">
        <GlitchPhrase finalPhrase={FINAL_PHRASE} start={FINAL_START} end={REUNION} />
      </p>

      <div className="absolute inset-x-0 bottom-[3svh] z-[90] flex flex-col items-center gap-2 px-5 text-center">
        <p className="font-[family-name:var(--font-display)] text-sm font-black uppercase tracking-[0.3em] text-[#eecf8f] [text-shadow:0_1px_12px_rgb(0_0_0/0.7)]">
          {opened}/{warriors.length} portales abiertos
        </p>
        <a
          href="https://www.instagram.com/csl.united/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs uppercase tracking-[0.3em] text-white/75 [text-shadow:0_1px_8px_rgb(0_0_0/0.7)] hover:text-white"
        >
          Sigue la historia · @csl.united
        </a>
        <a
          href="https://www.instagram.com/tefoh__/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] tracking-[0.2em] text-white/40 hover:text-white/80"
        >
          hecho por HaroldATdev
        </a>
      </div>
    </main>
  );
}
