import { CenterPortal } from "./teaser-portal";

/*
 * Página de suspense hasta el lanzamiento de la web. Fondo: la escena de la primera historia (Rodro),
 * ampliada a pantalla completa con el portal central vacío para la persona principal.
 * Diez portales se abren solos, uno al día, hasta el reencuentro (27 dic): ahí el portal central abre el teaser.
 */

export const REUNION = "2026-12-27T00:00:00-05:00"; // si cambia, cámbialo también en src/proxy.ts
// Teaser: código del reel de Instagram (instagram.com/reel/<código>/) o, mejor, el .mp4 en /public (se reproduce solo, sin clic extra).
const TEASER: string | null = null;
const LAUNCH_LABEL = "26.02"; // fecha de apertura de la web que se anuncia tras el teaser
// Fondo: escena de las historias expandida (Higgsfield). PC 2560x1440 y móvil 768x1376; las proporciones están en globals.css (.scene).
export const SCENE_PC = "/sites/cslunited/teaser/escena-pc.jpg";
export const SCENE_MOVIL = "/sites/cslunited/teaser/escena-movil.jpg";

// Los que vuelven, en orden de aparición. `phrase`: la frase de su historia (es el título de la pestaña mientras sea la última). `photo`: recorte de su historia (el portal con la persona); `ig`: usuario sin @.
// Posición sobre la escena, en %: x/xm (PC/móvil, horizontal/vertical), suelo g/gm, alto h (en móvil se usa al 60 %).
export type Warrior = { name: string | null; phrase: string | null; ig: string | null; photo: string | null; date: string; x: number; xm: number; g: number; gm: number; h: number };
export const RETURNING: Warrior[] = [
  { name: "Rodro", phrase: "The moment has arrived", ig: "hwrodro", photo: "/sites/cslunited/teaser/rodro.jpg", date: "2026-12-17", x: 33.5, xm: 24, g: 70, gm: 66, h: 16 },
  { name: "Sheiki", phrase: "We knew that", ig: "sheiki._", photo: "/sites/cslunited/teaser/sheiki.jpg", date: "2026-12-17", x: 66.4, xm: 76, g: 70, gm: 66, h: 16 },
  { name: "Naydelin", phrase: "One Day", ig: "naydemonss", photo: "/sites/cslunited/teaser/naydelin.jpg", date: "2026-12-18", x: 21.9, xm: 14, g: 64.4, gm: 60, h: 10 },
  { name: null, phrase: null, ig: null, photo: null, date: "2026-12-20", x: 78, xm: 86, g: 64.4, gm: 60, h: 10 },
  { name: null, phrase: null, ig: null, photo: null, date: "2026-12-21", x: 39.3, xm: 34, g: 59.7, gm: 56, h: 5 },
  { name: null, phrase: null, ig: null, photo: null, date: "2026-12-22", x: 60.6, xm: 66, g: 59.7, gm: 56, h: 5 },
  { name: null, phrase: null, ig: null, photo: null, date: "2026-12-23", x: 28.7, xm: 22, g: 61.1, gm: 57.5, h: 7 },
  { name: null, phrase: null, ig: null, photo: null, date: "2026-12-24", x: 71.2, xm: 78, g: 61.1, gm: 57.5, h: 7 },
  { name: null, phrase: null, ig: null, photo: null, date: "2026-12-25", x: 13.2, xm: 20, g: 84.1, gm: 86, h: 18 },
  { name: null, phrase: null, ig: null, photo: null, date: "2026-12-26", x: 86.7, xm: 80, g: 84.1, gm: 86, h: 18 },
];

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
export function Teaser({ now, teaser = TEASER }: { now?: number; teaser?: string | null }) {
  const t = now ?? nowMs();
  const reunited = isPast(REUNION, t);
  const opened = RETURNING.filter((w) => isPast(w.date, t)).length;

  return (
    <main className="relative h-svh overflow-hidden bg-[#1a1626] text-white">
      <h1 className="sr-only">{reunited ? "Shuffle Warriors Perú 2027" : currentPhrase(t)}</h1>
      <div className="scene">
        <picture>
          <source media="(orientation: portrait)" srcSet={SCENE_MOVIL} />
          <img src={SCENE_PC} alt="" className="absolute inset-0 size-full" fetchPriority="high" />
        </picture>
        {RETURNING.map((w) => (
          <Gate key={w.date} w={w} open={isPast(w.date, t)} />
        ))}
        <CenterPortal reunited={reunited} teaser={reunited ? teaser : null} launchLabel={LAUNCH_LABEL} />
      </div>

      <p className="absolute inset-x-0 top-[9svh] z-[90] px-5 text-center text-[clamp(1.2rem,2.6vw,2rem)] font-medium italic tracking-wide text-white/95 [text-shadow:0_2px_20px_rgb(0_0_0/0.5)]">
        The moment has arrived
      </p>

      <div className="absolute inset-x-0 bottom-[3svh] z-[90] flex flex-col items-center gap-2 px-5 text-center">
        <p className="font-[family-name:var(--font-display)] text-sm font-black uppercase tracking-[0.3em] text-[#eecf8f] [text-shadow:0_1px_12px_rgb(0_0_0/0.7)]">
          {opened}/10 portales abiertos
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
