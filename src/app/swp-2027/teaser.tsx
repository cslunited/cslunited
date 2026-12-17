import { CenterPortal } from "./teaser-portal";
import { Walker } from "./walker";

/*
 * Página de suspense hasta el lanzamiento de la web. Storytelling de CSL United:
 * diez guerreros cruzan un portal, uno al día, hasta el reencuentro (27 de diciembre), cuando el portal
 * central se abre con el teaser. Escena inspirada en la primera historia (Rodro): cañón al atardecer,
 * portal de luz blanca y reflejo en el agua. Los portales se abren solos según la fecha.
 */

const REUNION = "2026-12-27T00:00:00-05:00";
const TEASER_YOUTUBE_ID: string | null = null; // ID del teaser en YouTube cuando se publique
const LAUNCH_LABEL = "26.02"; // fecha de apertura de la web que se anuncia tras el teaser

// Los que vuelven, en orden de aparición. `photo` (de las historias, en el Drive) se muestra dentro de su portal.
// La posición es la del portal en el paisaje: x en %, suelo en % de alto, alto en svh (más alto = más cerca).
const RETURNING: { name: string | null; date: string; photo: string | null; x: number; ground: number; h: number }[] = [
  { name: "Rodro", date: "2026-12-17", photo: null, x: 34, ground: 74, h: 17 },
  { name: "Chaki", date: "2026-12-18", photo: null, x: 66, ground: 74, h: 17 },
  { name: null, date: "2026-12-19", photo: null, x: 20, ground: 70, h: 12 },
  { name: null, date: "2026-12-20", photo: null, x: 80, ground: 70, h: 12 },
  { name: null, date: "2026-12-21", photo: null, x: 9, ground: 77, h: 15 },
  { name: null, date: "2026-12-22", photo: null, x: 91, ground: 77, h: 15 },
  { name: null, date: "2026-12-23", photo: null, x: 27, ground: 64, h: 8 },
  { name: null, date: "2026-12-24", photo: null, x: 73, ground: 64, h: 8 },
  { name: null, date: "2026-12-25", photo: null, x: 42, ground: 62.5, h: 6 },
  { name: null, date: "2026-12-26", photo: null, x: 58, ground: 62.5, h: 6 },
];

const display = "font-[family-name:var(--font-display)] font-black uppercase tracking-tight";
const isPast = (iso: string) => Date.now() >= new Date(iso.length === 10 ? `${iso}T00:00:00-05:00` : iso).getTime();

/** Cañón en capas (SVG): cordillera lejana, media y acantilados cercanos a los lados. */
function Mountains() {
  return (
    <svg aria-hidden viewBox="0 0 1600 400" preserveAspectRatio="none" className="absolute inset-x-0 top-[28%] h-[34%] w-full">
      <path fill="#86607a" d="M0 230 L70 170 L150 200 L230 110 L300 160 L380 130 L470 190 L560 150 L640 205 L720 175 L800 215 L880 180 L960 210 L1050 140 L1120 185 L1210 120 L1290 170 L1380 105 L1460 160 L1540 135 L1600 160 L1600 400 L0 400Z" />
      <path fill="#a65f63" d="M0 290 L110 220 L180 250 L250 190 L340 255 L440 235 L540 280 L660 265 L800 300 L940 280 L1060 290 L1150 245 L1240 262 L1320 205 L1400 245 L1490 215 L1600 265 L1600 400 L0 400Z" />
      <path fill="#6a2c33" d="M0 40 L60 55 L120 50 L170 120 L210 140 L260 240 L330 300 L420 345 L600 360 L800 365 L1000 360 L1180 345 L1270 300 L1340 240 L1390 140 L1430 120 L1480 50 L1540 55 L1600 40 L1600 400 L0 400Z" />
    </svg>
  );
}

function Portal({ open, name, photo, x, ground, h }: { open: boolean; name: string | null; photo: string | null; x: number; ground: number; h: number }) {
  return (
    <div
      className={`gate-door ${open ? "is-open" : ""}`}
      style={{ "--x": x, "--ground": `${ground}%`, "--h": h, zIndex: Math.round(h) } as React.CSSProperties}
    >
      <div className="gate-light">
        {open &&
          (photo ? (
            // eslint-disable-next-line @next/next/no-img-element -- foto de la historia dentro del portal
            <img src={photo} alt={name ?? ""} className="size-full object-cover" />
          ) : (
            <Walker />
          ))}
      </div>
      {open && name && <span className="gate-name">{name}</span>}
    </div>
  );
}

export function Teaser() {
  const reunited = isPast(REUNION);
  const opened = RETURNING.filter((p) => isPast(p.date)).length;

  return (
    <main className="dusk relative h-svh overflow-hidden text-white">
      <h1 className="sr-only">Shuffle Warriors Perú 2027. Próximamente.</h1>
      <div aria-hidden className="dusk-stars absolute inset-0" />
      <Mountains />
      <div aria-hidden className="dusk-ground absolute inset-x-0 top-[60%] bottom-0" />
      <div aria-hidden className="dusk-water absolute inset-x-0 bottom-0 h-[20%]" />

      <p className="absolute inset-x-0 top-[9svh] z-30 px-5 text-center text-[clamp(1.1rem,2.6vw,2rem)] font-medium italic tracking-wide text-white/90 [text-shadow:0_2px_20px_rgb(0_0_0/0.5)]">
        The moment has arrived
      </p>

      {RETURNING.map((p) => (
        <Portal key={p.date} open={isPast(p.date)} {...p} />
      ))}

      <CenterPortal reunited={reunited} teaserId={reunited ? TEASER_YOUTUBE_ID : null} launchLabel={LAUNCH_LABEL} />

      <div className="absolute inset-x-0 bottom-[3svh] z-30 flex flex-col items-center gap-2 px-5 text-center">
        <p className={`${display} text-sm tracking-[0.3em] text-[#eecf8f] [text-shadow:0_1px_12px_rgb(0_0_0/0.6)]`}>
          {opened}/10 portales abiertos
        </p>
        <a
          href="https://www.instagram.com/csl.united/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs uppercase tracking-[0.3em] text-white/70 hover:text-white"
        >
          Sigue la historia · @csl.united
        </a>
      </div>
    </main>
  );
}
