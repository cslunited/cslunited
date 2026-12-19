import { ArrowUpRight, Globe2, Play, Plus, Trophy, Users, Zap } from "lucide-react";
import { Countdown } from "../countdown";
import { DevCredit } from "../dev-credit";
import { LightTrail } from "./light-trail";
import { Scramble } from "../scramble";
import { Gate, RETURNING, SCENE_MOVIL, SCENE_PC, isPast, nowMs } from "../teaser";
import { Ticker } from "../ticker";
import { VenueMap } from "../venue-map";
import { BackgroundVideos, type Clip, REEL, VideoButton, VideoDialog, YouTubeFacade } from "../video";

// Inicio de la SWP 2027 (hora de Lima). Con null se muestra "Fecha por anunciar".
const EVENT_DATE: string | null = "2027-07-28T00:00:00-05:00";
const INSTAGRAM = "https://www.instagram.com/csl.united/";
const LINKTREE = "https://linktr.ee/CSL_UNITED";
const YOUTUBE = "https://www.youtube.com/@csl.united";

// Vídeos de la SWP 2025 en el canal de CSL United.
// El aftermovie no se puede incrustar: su música (LatinAutor - UMPG) bloquea la reproducción fuera de YouTube.
// En la web se muestra el montaje "Lo mejor de la SWP 2025" (cortes de batallas) y se enlaza el aftermovie en YouTube.
// Si CSL quita la reclamación en YouTube Studio, se puede volver a usar AFTERMOVIE en la tarjeta grande.
const AFTERMOVIE = { id: "Q98QmpiydDY", title: "Aftermovie Shuffle Warriors Perú 2025" };
// Cortes de baile de las batallas 2025 (segundos), sin intros, pausas ni votaciones. Elegidos con los fotogramas de muestra de YouTube.
const HERO_CLIPS: Clip[] = [
  { id: "4EEGwbHnV4g", start: 30, end: 42 }, // Final 1vs1
  { id: "ZDCgo_dMIgw", start: 14, end: 26 }, // Final 2vs2
  { id: "ivIotM5i5mI", start: 72, end: 84 },
  { id: "rSd0g02x_JE", start: 24, end: 34 },
  { id: "hSiBjOMPD98", start: 28, end: 38 },
  { id: "DZDoABMMDyw", start: 96, end: 106 },
  { id: "4EEGwbHnV4g", start: 108, end: 118 },
  { id: "ivIotM5i5mI", start: 96, end: 108 },
  { id: "ZDCgo_dMIgw", start: 100, end: 112 },
  { id: "rSd0g02x_JE", start: 84, end: 96 },
  { id: "hSiBjOMPD98", start: 80, end: 92 },
  { id: "DZDoABMMDyw", start: 144, end: 154 },
  { id: "ivIotM5i5mI", start: 162, end: 172 },
  { id: "rSd0g02x_JE", start: 186, end: 196 },
  { id: "hSiBjOMPD98", start: 170, end: 182 },
  { id: "4EEGwbHnV4g", start: 220, end: 232 },
];
const BATTLES = [
  { id: "4EEGwbHnV4g", title: "Final 1vs1 · Rodro vs Gabozz" },
  { id: "ZDCgo_dMIgw", title: "Final 2vs2 · Fam vs Mojarros" },
  { id: "rSd0g02x_JE", title: "Semifinal 1vs1 · Rodro vs Javito" },
  { id: "ivIotM5i5mI", title: "Semifinal 1vs1 · Dasaraven vs Gabozz" },
  { id: "hSiBjOMPD98", title: "Semifinal 2vs2 · Mojarros vs Rodano" },
  { id: "jT6LPOkowzE", title: "Tercer puesto 1vs1 · Dasaraven vs Javito" },
];
// Mientras no haya pasarela, las entradas se piden por Instagram.
const TICKETS_URL = INSTAGRAM;

const display = "font-[family-name:var(--font-display)] font-black uppercase tracking-tight";
const lit = "[text-shadow:0_4px_28px_rgb(253_3_49/0.45)]";

// Sede: cámbiala cuando se confirme; el mapa del pie usa `query`.
const VENUE = { name: "Lima, Perú · Sede por anunciar", lng: -77.0428, lat: -12.0464 };

// Rellena name/country/photo cuando se revele cada juez.
// Un juez por categoría; `text` describe la categoría bajo su póster.
type Judge = { category: string; text: string; name: string | null; country: string | null; photo: string | null };
const judges: Judge[] = [
  { category: "CS / Shuffle 1vs1", text: "Velocidad, control y creatividad, uno contra uno.", name: null, country: null, photo: null },
  { category: "CS / Shuffle 2vs2", text: "Coordinación y química de equipo, frente a frente.", name: null, country: null, photo: null },
  { category: "Open Style 1vs1", text: "Cualquier estilo, una sola pista. Gana quien mejor se adueñe de la música.", name: null, country: null, photo: null },
  { category: "Fem 1vs1", text: "La categoría femenina: batallas uno contra uno entre bailarinas.", name: null, country: null, photo: null },
];

const stats = [
  { icon: Users, value: "+1.3K", label: "Comunidad", text: "Bailarines y fans que siguen a CSL United en Instagram." },
  { icon: Globe2, value: "12 países", label: "En la SWP 2025", text: "Llegaron a Lima a competir y juecear." },
  { icon: Trophy, value: "4", label: "Categorías", text: "Cutting Shapes / Shuffle 1vs1 y 2vs2, Open Style 1vs1 y Fem 1vs1." },
];

// Países en la SWP 2025 (post de la quedada en @csl.united). Banderas en /banderas/<código>.png (flagcdn).
const COUNTRIES_2025 = [
  ["pe", "Perú"], ["co", "Colombia"], ["cl", "Chile"], ["ar", "Argentina"], ["es", "España"], ["bo", "Bolivia"],
  ["br", "Brasil"], ["mx", "México"], ["ve", "Venezuela"], ["ec", "Ecuador"], ["us", "Estados Unidos"], ["ca", "Canadá"],
];


const program = [
  { title: "Meet Up", text: "La quedada para compartir con la comunidad: bailar, cyphers y showcases." },
  { title: "Masterclasses", text: "Clases con los jueces invitados para aprender del estilo y de la cultura. Cupos de 30 alumnos por clase." },
  { title: "Rave", text: "La noche para vivir la cultura raver de la que nacen el Shuffle y el Cutting Shapes." },
  { title: "Torneo", text: "Un día entero de batallas, de la mañana a la noche, con jueces nacionales e internacionales." },
];

const tickets = [
  { name: "1 categoría + workshops", note: "Para competir", perks: ["Inscripción a una categoría", "Acceso a los workshops"] },
  { name: "Battle Pass", note: "Todo el evento", perks: ["Inscripción al torneo", "Workshops", "Rave"], featured: true },
  { name: "Pack espectador", note: "Para vivirlo sin competir", perks: ["Entrada de espectador al torneo", "Workshops", "Rave"] },
];

const history = [
  { year: "2023", text: "Las previas de la SWP reúnen por primera vez a las comunidades del país." },
  { year: "2024", text: "Primera edición: tres días en Lima con comunidades y jurado de Colombia, Chile y Argentina." },
  { year: "2025", text: "Cinco días, del 31 de julio al 4 de agosto: meet up en la Plaza La Bandera, rave en Miraflores, workshops y torneo en Ojo Studio Lab y masterclasses con profesores de España y Brasil. 12 países." },
  { year: "2027", text: "Volvemos. Más grande, en Lima." },
];

const faqs = [
  { q: "¿Cuánto cuesta?", a: "Los precios de 2027 se anunciarán en Instagram. Como referencia, en 2025 el Battle Pass costó de S/ 140 a S/ 180 según el tramo de preventa, y había entradas sueltas desde S/ 25." },
  { q: "¿Cuánto dura el evento?", a: "La edición 2025 duró cinco días: meet up, rave, workshops, un día entero de torneo y masterclasses post evento. Publicaremos el cronograma 2027 con las fechas." },
  { q: "Vengo de otra ciudad o país, ¿dónde me quedo?", a: "Escríbenos por DM a @csl.united y te ayudamos a coordinar alojamiento y viaje con otros asistentes." },
  { q: "¿Cómo me inscribo?", a: "Las inscripciones se abrirán por nuestras redes. Síguenos en Instagram para enterarte primero." },
];

function Title({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`${display} ${lit} text-4xl text-balance sm:text-6xl ${className}`}>
      {typeof children === "string" ? <Scramble text={children} /> : children}
    </h2>
  );
}

function CtaButton({ href, children, solid = false }: { href: string; children: React.ReactNode; solid?: boolean }) {
  return (
    <a
      href={href}
      target={href.startsWith("#") ? undefined : "_blank"}
      rel={href.startsWith("#") ? undefined : "noopener noreferrer"}
      className={`group inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold uppercase tracking-wider transition-colors duration-200 ${
        solid
          ? "bg-[#fd0331] text-white shadow-[0_8px_24px_-6px_rgb(253_3_49/0.7)] hover:bg-[#ff2a4f]"
          : "border border-white/40 text-white hover:border-[#eecf8f] hover:text-[#eecf8f]"
      }`}
    >
      {children}
      <ArrowUpRight aria-hidden className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

/** Póster de juez al estilo SWP 2025: cinta crema arriba y nombre gigante detrás. */
function JudgePoster({ category, name, country, photo }: Omit<Judge, "text">) {
  const shown = name ?? "Por anunciar";
  return (
    <article className="grain relative isolate flex aspect-[3/4] flex-col overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_50%_35%,#ffb347_0%,#fd0331_45%,#8f0a1f_100%)] shadow-[0_24px_50px_-24px_rgb(253_3_49/0.7)]">
      <p className="relative z-10 flex items-center justify-center gap-2 bg-[#eecf8f] py-1.5 text-xs font-extrabold uppercase text-[#3b0a12]">
        Juez <Zap aria-hidden className="size-3 fill-current" /> {category}
      </p>
      <p
        aria-hidden
        className={`${display} absolute inset-x-0 top-[18%] -z-10 text-center text-[5.5rem] lg:text-[4.5rem] leading-[0.8] text-transparent opacity-60 [-webkit-text-stroke:2px_#ffd0d8]`}
      >
        SWP<br />SWP<br />SWP
      </p>
      {photo && (
        // eslint-disable-next-line @next/next/no-img-element -- recorte del póster
        <img src={photo} alt={shown} className="absolute inset-x-0 bottom-0 -z-10 h-[85%] w-full object-cover object-top" />
      )}
      <div className="mt-auto p-5 text-center">
        {country && <p className="text-sm font-semibold text-white">{country}</p>}
        <h3 className={`${display} text-3xl leading-none text-[#3b0a12] [-webkit-text-stroke:1px_#ff4159] [paint-order:stroke_fill] sm:text-4xl lg:text-3xl`}>
          {shown}
        </h3>
      </div>
    </article>
  );
}

/** Logo de CSL (la "S" de dos barras en rayo) como tubo de neón: se enciende al verse y suelta chispas al pasar el ratón. */
function GlowLogo({ className = "" }: { className?: string }) {
  return (
    <div className={`neon group relative aspect-[3/4] ${className}`}>
      <svg viewBox="0 0 120 160" aria-hidden className="size-full overflow-visible">
        <circle cx="60" cy="80" r="62" fill="none" stroke="#fd0331" strokeWidth="2.5" className="neon-ring" />
        <g
          transform="translate(60 80) scale(0.78) translate(-60 -80)"
          fill="rgb(253 138 49 / 0.14)"
          stroke="#ffe1b8"
          strokeWidth="5"
          strokeLinejoin="round"
          className="neon-tube"
        >
          <path d="M30 52 Q30 44 36 39 L78 8 Q86 3 91 11 Q95 18 88 24 L52 54 L52 80 Q52 88 45 84 L30 76 Z" />
          <path d="M90 108 Q90 116 84 121 L42 152 Q34 157 29 149 Q25 142 32 136 L68 106 L68 80 Q68 72 75 76 L90 84 Z" />
        </g>
      </svg>
      {Array.from({ length: 8 }, (_, i) => (
        <span key={i} aria-hidden className="spark" style={{ "--a": `${i * 45 + 20}deg` } as React.CSSProperties} />
      ))}
    </div>
  );
}

function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-white/15 border-y border-white/15">
      {items.map((f) => (
        <details key={f.q} className="faq group">
          <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-lg font-semibold transition-colors hover:text-[#eecf8f] [&::-webkit-details-marker]:hidden">
            {f.q}
            <Plus aria-hidden className="ml-auto size-5 shrink-0 text-[#fd8a31] transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="pb-5 text-white/75">{f.a}</p>
        </details>
      ))}
    </div>
  );
}


/**
 * Capítulo de la historia del reencuentro. La frase es la de la historia de IG del mismo número
 * (capítulo 1 = primera persona que cruzó el portal), así se llenan solas a medida que llegan.
 */
function Chapter({
  n,
  title,
  id,
  className = "",
  center = false,
  children,
}: {
  n: number;
  title: string;
  id?: string;
  className?: string;
  center?: boolean;
  children: React.ReactNode;
}) {
  const phrase = RETURNING[n - 1]?.phrase;
  return (
    <section id={id} className={`mx-auto max-w-6xl px-5 py-24 ${className}`}>
      <header className={`reveal ${center ? "text-center" : ""}`}>
        <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#fd8a31]">
          Capítulo {String(n).padStart(2, "0")}
        </p>
        {phrase && <p className="mt-3 text-lg font-medium italic text-white/70 sm:text-xl">“{phrase}”</p>}
        <Title className="mt-2">{title}</Title>
      </header>
      {children}
    </section>
  );
}

/** Portal de la galería: abierto, la foto de su historia, su frase y su IG; cerrado, una rendija con la fecha en que se abre. */
function ReturnCard({ w, open, day }: { w: (typeof RETURNING)[number]; open: boolean; day: number }) {
  if (!open || !w.photo) {
    return (
      <div className="return-card is-sealed">
        <span aria-hidden className="return-slit" />
        <p className="absolute inset-x-0 bottom-3 text-center text-[10px] font-bold uppercase tracking-[0.3em] text-white/50">
          Por revelar
        </p>
        <span className="sr-only">Portal {day}: por revelar</span>
      </div>
    );
  }
  const body = (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- recorte de la historia */}
      <img src={w.photo} alt="" loading="lazy" className="size-full object-cover" />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent px-3 pt-10 pb-3 text-left">
        {w.phrase && <span className="block text-sm font-medium italic leading-tight">“{w.phrase}”</span>}
        {w.ig && <span className="mt-1 block text-[11px] font-bold tracking-wider text-[#eecf8f]">@{w.ig}</span>}
      </span>
    </>
  );
  return w.ig ? (
    <a href={`https://www.instagram.com/${w.ig}/`} target="_blank" rel="noopener noreferrer" aria-label={`Portal ${day}: @${w.ig} en Instagram`} className="return-card">
      {body}
    </a>
  ) : (
    <div className="return-card">{body}</div>
  );
}

/** Landing completa de la SWP 2027 (pública desde el lanzamiento; antes, solo en /swp-2027/preview). */
export function LandingV2() {
  const t = nowMs();
  const nav = [
    ["#evento", "El evento"],
    ["#volvieron", "Los que volvieron"],
    ["#jueces", "Jueces"],
    ["#videos", "Videos"],
    ["#faq", "FAQ"],
  ];
  return (
    <main className="overflow-x-clip">
      {/* Flamas blancas de los bordes del portal: ruido animado que deforma el contorno de luz. */}
      <svg aria-hidden className="absolute size-0">
        <filter id="portal-flame" x="-25%" y="-25%" width="150%" height="150%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.07" numOctaves="2" seed="7" result="noise">
            <animate attributeName="baseFrequency" dur="5s" values="0.018 0.07;0.026 0.09;0.018 0.07" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="26" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      {/* Intro: la fecha gigante sobre negro deja ver la portada a través de las cifras;
          luego se amplía y se abre a la portada. Solo CSS: también funciona sin JS y no deja hacer scroll mientras dura. */}
      <div aria-hidden className="landing-flash" />
      <div aria-hidden className="date-intro fixed inset-0 z-[100] grid place-items-center bg-black mix-blend-multiply">
        <p className={`${display} date-intro-text text-[clamp(4rem,17vw,15rem)] leading-none text-white`}>28.07.27</p>
      </div>
      <p aria-hidden className="date-intro-caption fixed inset-x-0 bottom-[14svh] z-[101] text-center text-xs font-bold uppercase tracking-[0.35em] text-[#eecf8f] sm:text-sm">
        Shuffle Warriors Perú · Lima
      </p>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#140306]/70 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Principal">
          <a href="#inicio" className={`${display} flex items-center gap-2 text-xl`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- logo PNG pequeño */}
            <img src="/sites/cslunited/logos/csl-s-blanco.png" alt="" width={99} height={200} className="h-7 w-auto" />
            CSL <span className="text-[#fd0331]">United</span>
          </a>
          <div className="hidden gap-7 text-sm font-medium md:flex">
            {nav.map(([href, label]) => (
              <a key={href} href={href} className="text-white/80 transition-colors hover:text-[#eecf8f]">
                {label}
              </a>
            ))}
          </div>
          <a
            href="#entradas"
            className="rounded-full bg-[#eecf8f] px-4 py-2 text-xs font-extrabold uppercase text-[#3b0a12] transition-colors hover:bg-white"
          >
            Entradas
          </a>
        </nav>
      </header>

      {/* Portada: la escena del suspense. Dentro del portal central corren las batallas; al hacer scroll se cruza el portal
          y el vídeo llena la pantalla. Sin soporte de animaciones por scroll, queda la escena con el vídeo en el portal. */}
      <section id="inicio" className="portal-hero relative">
        <div className="hero-stage sticky top-0 h-svh overflow-hidden bg-[#1a1626]">
          <div className="hero-scene">
            <picture>
              <source media="(orientation: portrait)" srcSet={SCENE_MOVIL} />
              <img src={SCENE_PC} alt="" fetchPriority="high" className="size-full" />
            </picture>
            {RETURNING.map((w) => (
              <Gate key={w.date + w.x} w={w} open={isPast(w.date, t)} />
            ))}
          </div>
          <div className="hero-window">
            <BackgroundVideos clips={HERO_CLIPS} />
          </div>
          <div aria-hidden className="hero-rim" />
          <LightTrail />

          <div className="hero-copy absolute inset-x-0 top-0 flex flex-col items-center px-5 pt-[max(5.5rem,11svh)] text-center">
            <h1>
              <span className="sr-only">Shuffle Warriors Perú 2027</span>
              <span aria-hidden className="ignite flex items-center gap-3">
                {/* Logo SWP 2025 hasta que llegue el de 2027. */}
                {/* eslint-disable-next-line @next/next/no-img-element -- logo PNG con transparencia */}
                <img
                  src="/sites/cslunited/logos/swp-2025-blanco.png"
                  alt=""
                  width={1000}
                  height={694}
                  className="w-[clamp(8rem,17vw,14rem)] drop-shadow-[0_6px_30px_rgb(253_3_49/0.6)]"
                />
                <span className={`${display} text-[clamp(2.4rem,6vw,5rem)] leading-none text-white ${lit}`}>2027</span>
              </span>
            </h1>
            <p className="rise mt-3 max-w-md text-sm font-semibold text-white/90 [text-shadow:0_2px_14px_rgb(0_0_0/0.7)] sm:text-base" style={{ "--d": "700ms" } as React.CSSProperties}>
              El reencuentro de la comunidad de Cutting Shapes y Shuffle. Lima, Perú.
            </p>
          </div>
          <div className="hero-copy absolute inset-x-0 bottom-0 flex flex-col items-center gap-5 px-5 pb-[max(1.5rem,5svh)]">
            <div className="rise" style={{ "--d": "850ms" } as React.CSSProperties}>
              <Countdown target={EVENT_DATE} />
            </div>
            <div className="rise flex flex-wrap justify-center gap-3" style={{ "--d": "1000ms" } as React.CSSProperties}>
              <CtaButton href={TICKETS_URL} solid>Reservar entrada</CtaButton>
              <VideoButton
                id={REEL}
                title="Lo mejor de la SWP 2025"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/40 bg-black/25 px-7 py-3 text-sm font-bold uppercase tracking-wider text-white backdrop-blur-sm transition-colors duration-200 hover:border-[#eecf8f] hover:text-[#eecf8f]"
              >
                <Play aria-hidden className="size-4 fill-current transition-transform duration-200 group-hover:scale-110" />
                Revive la SWP 2025
              </VideoButton>
            </div>
          </div>
          <p aria-hidden className="hero-hint absolute inset-x-0 bottom-2 text-center text-[10px] font-bold uppercase tracking-[0.4em] text-white/60">
            Cruza el portal ↓
          </p>
          <div className="hero-arrival pointer-events-none absolute inset-0 grid place-items-center bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(20_3_6/0.75))] px-5 text-center">
            <p className={`${display} ${lit} text-[clamp(2.6rem,9vw,7.5rem)] leading-[0.9]`}>
              Bienvenidos
              <br />
              <span className="text-[#eecf8f]">de vuelta</span>
            </p>
          </div>
        </div>
      </section>

      <Ticker />

      <Chapter n={1} id="evento" title="La SWP">
        <div className="mt-10 grid items-center gap-12 md:grid-cols-[1fr_1.1fr]">
          <div className="reveal space-y-5">
            <p className="max-w-prose text-white/80">
              Shuffle Warriors Perú es el evento grande de CSL United, la comunidad de Cutting Shapes y Shuffle de Lima. Desde las
              previas de 2023, cada edición reúne a bailarines de todo el país y de fuera.
            </p>
            <p className="max-w-prose text-white/80">
              Este año cada uno siguió su camino, creció por su cuenta y cruzó el portal de vuelta. En 2027 nos reencontramos con jueces
              invitados, los DJs de la comunidad y varios días de batallas, aprendizaje y pista llena.
            </p>
            <p className="font-semibold text-[#eecf8f]">Comunidad, respeto y ganas de bailar.</p>
          </div>
          <div className="grid grid-cols-6 grid-rows-[repeat(2,minmax(0,9rem))] gap-3 sm:grid-rows-[repeat(2,minmax(0,12rem))]">
            {[
              ["torneo.jpg", "Batalla durante el torneo de la SWP 2025", "col-span-4 row-span-2"],
              ["campeones.jpg", "Campeones de la SWP 2025 con la bandera de Colombia", "col-span-2"],
              ["podio.jpg", "Podio de la SWP 2025", "col-span-2"],
            ].map(([file, alt, span]) => (
              // eslint-disable-next-line @next/next/no-img-element -- fotos de la edición pasada
              <img key={file} src={`/sites/cslunited/${file}`} alt={alt} loading="lazy" className={`photo-portal reveal size-full object-cover ${span}`} />
            ))}
          </div>
        </div>
        <ol className="days mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {program.map((p, i) => (
            <li key={p.title} className="reveal relative pl-8 lg:pl-0 lg:pt-12" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
              <span aria-hidden className="day-portal" />
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/50">Día {i + 1} · fecha por anunciar</p>
              <h3 className={`${display} mt-1 text-2xl text-[#fd8a31]`}>{p.title}</h3>
              <p className="mt-2 text-sm text-white/75">{p.text}</p>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter n={2} id="volvieron" title="Los que volvieron">
        <p className="reveal mt-4 max-w-prose text-white/75">
          Diez de la comunidad cruzaron el portal para el reencuentro. Toca un portal para ver su Instagram.
        </p>
        <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {RETURNING.map((w, i) => (
            <li key={w.date + w.x} className="reveal" style={{ "--d": `${(i % 5) * 70}ms` } as React.CSSProperties}>
              <ReturnCard w={w} open={isPast(w.date, t)} day={i + 1} />
            </li>
          ))}
        </ul>
      </Chapter>

      <div className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#8f0a1f_0%,#3b0a12_40%,transparent_75%)]">
        <Chapter n={3} id="jueces" title="Nos vemos en la pista">
          <p className="reveal mt-4 max-w-prose text-white/75">
            Cuatro categorías y un jurado nacional e internacional. Revelamos a cada juez en nuestro Instagram.
          </p>
          <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {judges.map(({ text, ...j }, i) => (
              <li key={j.category} className="reveal" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                <JudgePoster {...j} />
                <p className="mt-4 text-sm text-white/75">{text}</p>
              </li>
            ))}
          </ul>
        </Chapter>
      </div>

      <Chapter n={4} id="videos" title="Revive la SWP 2025">
        <a
          href={YOUTUBE}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#eecf8f] hover:underline"
        >
          Todas las batallas en YouTube <ArrowUpRight aria-hidden className="size-4" />
        </a>
        <YouTubeFacade id={REEL} thumbId={AFTERMOVIE.id} title="Lo mejor de la SWP 2025" large className="reveal mt-8" />
        <a
          href={`https://www.youtube.com/watch?v=${AFTERMOVIE.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-sm text-white/70 hover:text-[#eecf8f] hover:underline"
        >
          Ver el aftermovie completo en YouTube <ArrowUpRight aria-hidden className="size-4" />
        </a>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BATTLES.map((b) => (
            <li key={b.id} className="reveal">
              <YouTubeFacade id={b.id} title={b.title} />
            </li>
          ))}
        </ul>
      </Chapter>

      <Chapter n={5} id="entradas" title="Tu pase al reencuentro" center>
        <p className="reveal mx-auto mt-4 max-w-xl text-white/75">
          Preventa por tramos: cuanto antes compras, menos pagas. Pago con Yape o Plin desde Perú y Western Union desde el extranjero.
        </p>
        <div className="mt-14 grid items-center gap-8 md:grid-cols-3">
          {tickets.map((tk, i) => (
            <div key={tk.name} className="reveal" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
              <div className={`ticket ${tk.featured ? "is-featured" : ""}`}>
                <div className="px-7 pt-6 pb-7">
                  <p className="flex items-center justify-between text-[10px] font-extrabold uppercase tracking-[0.3em] opacity-70">
                    <span>SWP 2027</span>
                    <span>Admit one</span>
                  </p>
                  {tk.featured && <p className="mt-4 text-xs font-extrabold uppercase tracking-widest">★ Recomendado</p>}
                  <h3 className={`${display} mt-3 text-3xl leading-none`}>{tk.name}</h3>
                  <p className="mt-2 text-sm font-semibold opacity-80">{tk.note}</p>
                  <ul className="mt-5 space-y-1.5 text-sm">
                    {tk.perks.map((p) => (
                      <li key={p} className="flex items-center justify-center gap-2">
                        <Zap aria-hidden className="size-3 fill-current" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="ticket-stub px-7 pt-6 pb-7">
                  <p className={`${display} text-lg`}>Precio próximamente</p>
                  <a
                    href={TICKETS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-current px-6 py-2.5 text-sm font-bold uppercase tracking-wider"
                  >
                    <span className="ticket-cta">Reservar</span>
                    <ArrowUpRight aria-hidden className="ticket-cta size-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Chapter>

      {/* Historia y cifras sobre la foto de la quedada de la SWP 2025 */}
      <div className="relative isolate overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element -- fondo decorativo */}
        <img src="/sites/cslunited/quedada-2025.jpg" alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover object-[50%_80%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#140306_0%,rgb(20_3_6/0.8)_22%,rgb(20_3_6/0.78)_78%,#140306_100%)]" />
        <Chapter n={6} title="Construyendo la escena">
          <ul className="reveal mt-8 flex flex-wrap gap-3" aria-label="Países que llegaron a la SWP 2025">
            {COUNTRIES_2025.map(([code, name], i) => (
              <li key={code} className="flag" style={{ "--i": i } as React.CSSProperties}>
                {/* eslint-disable-next-line @next/next/no-img-element -- bandera pequeña */}
                <img src={`/sites/cslunited/banderas/${code}.png`} alt={name} title={name} width={40} height={27} loading="lazy" className="h-7 w-auto rounded-[3px]" />
              </li>
            ))}
          </ul>
          <ol className="mt-12 grid gap-8 sm:grid-cols-4">
            {history.map((h, i) => (
              <li key={h.year} className="reveal relative border-t-2 border-[#fd0331] pt-5" style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
                <span aria-hidden className="absolute -top-[7px] left-0 size-3 rounded-full bg-[#fd0331]" />
                <p className={`${display} text-4xl ${i === history.length - 1 ? "text-[#eecf8f]" : "text-white"}`}>{h.year}</p>
                <p className="mt-2 text-sm text-white/75">{h.text}</p>
              </li>
            ))}
          </ol>
          <ul className="mt-20 grid gap-12 sm:grid-cols-3">
            {stats.map(({ icon: Icon, value, label, text }) => (
              <li key={label} className="reveal">
                <Icon aria-hidden className="size-8 text-[#fd8a31]" strokeWidth={1.75} />
                <p className={`${display} mt-3 text-4xl text-white`}>{value}</p>
                <p className={`${display} text-lg text-[#eecf8f]`}>{label}</p>
                <p className="mt-2 max-w-64 text-sm text-white/75">{text}</p>
              </li>
            ))}
          </ul>
        </Chapter>
      </div>

      {/* FAQ: preguntas a los lados del logo luminoso */}
      <section id="faq" className="mx-auto max-w-6xl px-5 py-24">
        <Title className="text-center">Preguntas frecuentes</Title>
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
          <FaqList items={faqs.slice(0, 2)} />
          <GlowLogo className="order-first mx-auto h-56 lg:order-none lg:h-80" />
          <FaqList items={faqs.slice(2)} />
        </div>
      </section>

      {/* Cierre: un último portal */}
      <section className="relative isolate overflow-hidden px-5 py-28 text-center">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_55%,rgb(255_180_200/0.35)_0%,#8f0a1f_30%,#140306_70%)]" />
        <div className="cta-portal portal-aura reveal mx-auto grid aspect-[0.62] w-[min(20rem,70vw)] place-items-center px-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#8f0a1f]">28.07.27 · Lima</p>
            <p className={`${display} mt-3 text-4xl leading-[0.9] text-[#3b0a12] sm:text-5xl`}>Cruza el portal</p>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <CtaButton href={TICKETS_URL} solid>Reservar entrada</CtaButton>
          <CtaButton href={INSTAGRAM}>Síguenos @csl.united</CtaButton>
        </div>
      </section>

      <Ticker />

      <footer className="mx-auto grid max-w-6xl gap-10 px-5 py-16 text-sm sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.6fr]">
        <div>
          <p className={`${display} flex items-center gap-3 text-2xl`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- logo PNG pequeño */}
            <img src="/sites/cslunited/logos/csl-s-blanco.png" alt="" width={99} height={200} className="h-10 w-auto" />
            CSL <span className="text-[#fd0331]">United</span>
          </p>
          <p className="mt-2 max-w-60 text-white/60">Comunidad Cutting Shapes / Shuffle de Lima, Perú.</p>
          <p className="mt-6 text-white/40">© 2027 CSL United</p>
        </div>
        <nav aria-label="Secciones">
          <p className={`${display} text-[#eecf8f]`}>Páginas</p>
          <ul className="mt-3 space-y-2">
            {[["#inicio", "Inicio"], ...nav.slice(0, 4), ["#entradas", "Entradas"], ["#faq", "Preguntas frecuentes"]].map(([href, label]) => (
              <li key={href}>
                <a href={href} className="text-white/75 hover:text-[#eecf8f] hover:underline">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className={`${display} text-[#eecf8f]`}>Redes</p>
          <ul className="mt-3 space-y-2">
            <li><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-[#eecf8f] hover:underline">Instagram · @csl.united</a></li>
            <li><a href={YOUTUBE} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-[#eecf8f] hover:underline">YouTube</a></li>
            <li><a href={LINKTREE} target="_blank" rel="noopener noreferrer" className="text-white/75 hover:text-[#eecf8f] hover:underline">Linktree</a></li>
          </ul>
        </div>
        <div>
          <p className={`${display} text-[#eecf8f]`}>Ubicación</p>
          <p className="mt-3 text-white/75">{VENUE.name}</p>
          <div className="mt-3">
            <VenueMap lng={VENUE.lng} lat={VENUE.lat} label={VENUE.name} />
          </div>
        </div>
      </footer>
      <DevCredit />
      <VideoDialog reel={HERO_CLIPS} />
    </main>
  );
}
