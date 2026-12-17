import { ArrowUpRight } from "lucide-react";
import { Countdown } from "./countdown";

/*
 * Página de suspense (hasta el lanzamiento de la web). Storytelling del CEO de CSL United:
 * él "desapareció" para que cada uno siguiera su camino; 10 personas cruzan un portal, una al día,
 * hasta el reencuentro del 27 de diciembre, cuando sale el teaser. Rojos de siempre, con aire futurista y nostálgico.
 */

const INSTAGRAM = "https://www.instagram.com/csl.united/";
const SPOTIFY_TRACK = "4l8xoLKkJXhqqfbWdXcs93"; // "destroyer of worlds", la canción del teaser
const REUNION = "2026-12-27T00:00:00-05:00"; // el reencuentro: sale el teaser
const TEASER_YOUTUBE_ID: string | null = null; // pon aquí el ID del teaser cuando se publique

// Los 10 que cruzan el portal, en el orden en que aparecen en las historias. Añade foto cuando llegue al Drive.
const RETURNING: { name: string | null; photo: string | null }[] = [
  { name: "Rodro", photo: null },
  { name: "Chaki", photo: null },
  ...Array.from({ length: 8 }, () => ({ name: null, photo: null })),
];

// Las frases de la canción (versión de la SWP) con su recuerdo de fondo.
const LINES: { en: string; es: string; photo: string | null }[] = [
  { en: "We knew that one day we would return", es: "Sabíamos que un día volveríamos", photo: null },
  { en: "We grew up", es: "Crecimos", photo: "/sites/cslunited/comunidad.jpg" },
  { en: "We learned", es: "Aprendimos", photo: "/sites/cslunited/torneo.jpg" },
  { en: "Some people left us", es: "Algunos se fueron", photo: null },
  { en: "But we remained strong and united", es: "Pero seguimos fuertes y unidos", photo: "/sites/cslunited/campeones.jpg" },
];

const display = "font-[family-name:var(--font-display)] font-black uppercase tracking-tight";

const teaserReleased = () => Date.now() >= new Date(REUNION).getTime();

function Portal({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`portal ${className}`}>
      <span className="portal-ring" />
      <span className="portal-core" />
    </div>
  );
}

export function Teaser() {
  const teaserOut = TEASER_YOUTUBE_ID && teaserReleased();

  return (
    <main className="teaser grain relative isolate overflow-x-clip bg-black text-white">
      {/* El tiempo se acerca */}
      <section className="relative grid min-h-svh place-items-center px-5 text-center">
        <Portal className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="relative">
          <h1 className={`${display} glitch teaser-rise text-[clamp(2.8rem,10vw,8rem)] leading-[0.9]`} style={{ "--d": "300ms" } as React.CSSProperties}>
            The time
            <br />
            is coming
          </h1>
        </div>
        <p className="teaser-hint absolute bottom-8 text-xs uppercase tracking-[0.4em] text-white/50">Desliza</p>
      </section>

      {/* Las frases, cada una con un recuerdo */}
      {LINES.map((l) => (
        <section key={l.en} className="relative isolate grid min-h-svh place-items-center overflow-hidden px-5 text-center">
          {l.photo && (
            // eslint-disable-next-line @next/next/no-img-element -- recuerdo decorativo con tratamiento de color
            <img src={l.photo} alt="" loading="lazy" className="memory absolute inset-0 -z-10 size-full object-cover" />
          )}
          <div className="line">
            <h2 className={`${display} text-[clamp(2.2rem,7vw,6rem)] leading-[0.95] text-balance`}>{l.en}</h2>
            <p className="mt-4 text-sm tracking-[0.3em] text-[#eecf8f] uppercase">{l.es}</p>
          </div>
        </section>
      ))}

      {/* "And now we are here once again, before the eyes of the world": unos ojos se abren y aparece la fecha */}
      <section className="eyes relative h-[200svh]">
        <div className="sticky top-0 grid h-svh place-items-center overflow-hidden px-5 text-center">
          <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_50%,#fd0331_0%,#8f0a1f_35%,#140306_70%)]" />
          <div>
            <p className={`${display} text-[clamp(1.4rem,4vw,3rem)] leading-tight text-balance`}>
              And now we are here once again,
              <br />
              before the eyes of the world
            </p>
            {/* eslint-disable-next-line @next/next/no-img-element -- logo PNG con transparencia */}
            <img src="/sites/cslunited/logos/swp-2025-blanco.png" alt="Shuffle Warriors Perú" width={1000} height={694} className="mx-auto mt-10 w-[clamp(11rem,40vw,20rem)] drop-shadow-[0_6px_30px_rgb(253_3_49/0.7)]" />
            <p className={`${display} mt-6 text-[clamp(2.5rem,9vw,6rem)] leading-none`}>28.07.27</p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.35em] text-[#eecf8f]">Lima · Perú</p>
          </div>
          <span aria-hidden className="eyelid eyelid-top" />
          <span aria-hidden className="eyelid eyelid-bottom" />
        </div>
      </section>

      {/* Los que vuelven */}
      <section className="mx-auto max-w-6xl px-5 py-28 text-center">
        <h2 className={`${display} text-[clamp(2rem,6vw,4rem)]`}>Los que vuelven</h2>
        <p className="mx-auto mt-4 max-w-xl text-white/70">
          Diez guerreros cruzan el portal, uno cada día, hasta el reencuentro. Síguelos en las historias de @csl.united.
        </p>
        <ol className="mt-14 grid grid-cols-2 gap-5 sm:grid-cols-5">
          {RETURNING.map((p, i) => (
            <li key={i} className="flex flex-col items-center gap-3">
              <div className={`gate ${p.name ? "gate-open" : ""}`}>
                {p.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element -- foto de la historia
                  <img src={p.photo} alt={p.name ?? ""} loading="lazy" className="memory size-full object-cover" />
                ) : (
                  <span className={`${display} text-3xl text-white/25`}>{p.name ? "" : "?"}</span>
                )}
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.25em]">
                <span className="text-white/40">{String(i + 1).padStart(2, "0")}</span>{" "}
                <span className={p.name ? "text-[#eecf8f]" : "text-white/30"}>{p.name ?? "Próximamente"}</span>
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* El reencuentro */}
      <section className="relative grid place-items-center px-5 pt-10 pb-28 text-center">
        {teaserOut ? (
          <div className="aspect-video w-full max-w-4xl overflow-hidden rounded-2xl">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${TEASER_YOUTUBE_ID}?rel=0`}
              title="Teaser Shuffle Warriors Perú 2027"
              allow="encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="size-full"
            />
          </div>
        ) : (
          <>
            <h2 className={`${display} text-[clamp(1.8rem,5vw,3.5rem)]`}>El reencuentro</h2>
            <p className="mt-3 mb-8 text-white/70">27 de diciembre. Sale el teaser.</p>
            <Countdown target={REUNION} />
          </>
        )}
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-12 inline-flex items-center gap-2 rounded-full bg-[#fd0331] px-7 py-3 text-sm font-bold uppercase tracking-wider shadow-[0_8px_24px_-6px_rgb(253_3_49/0.7)] hover:bg-[#ff2a4f]"
        >
          Sigue la historia en Instagram <ArrowUpRight aria-hidden className="size-4" />
        </a>
        <iframe
          src={`https://open.spotify.com/embed/track/${SPOTIFY_TRACK}?utm_source=generator&theme=0`}
          title="Canción del teaser en Spotify"
          loading="lazy"
          allow="encrypted-media"
          className="mt-12 h-[80px] w-full max-w-md rounded-xl"
        />
      </section>

      <footer className="pb-10 text-center text-xs text-white/40">© 2027 CSL United · Shuffle Warriors Perú</footer>
    </main>
  );
}
