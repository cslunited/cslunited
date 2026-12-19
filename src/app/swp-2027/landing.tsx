import { ArrowUpRight, Globe2, Play, Plus, Trophy, Users, Zap } from "lucide-react";
import { Countdown } from "./countdown";
import { DistortImage } from "./distort-image";
import { ImageTrail } from "./image-trail";
import { Scramble } from "./scramble";
import { Ticker } from "./ticker";
import { VenueMap } from "./venue-map";
import { BackgroundVideos, type Clip, REEL, VideoButton, VideoDialog, YouTubeFacade } from "./video";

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

// Fotos de la SWP 2025 (Instagram @csl.united), recortadas a 400x556.
const DANCER_PHOTOS = [
  "Bailarín en la rave de la SWP 2025",
  "Bailarina en la pista de la SWP 2025",
  "Campeón de Open Style con su cuadro",
  "Batalla en el torneo de la SWP 2025",
  "Bailarín posando en el set de fotos",
  "Competidor de espaldas antes de su ronda",
  "Campeones de Shuffle 2vs2",
].map((alt, i) => ({ src: `/sites/cslunited/bailarines/${i + 1}.jpg`, alt }));

// Rastro del cursor en la portada: las fotos de bailarines y 33 más de la SWP 2024-2025 (Drive y IG de CSL), a 320x427.
const TRAIL_PHOTOS = [...DANCER_PHOTOS.map((p) => p.src), ...Array.from({ length: 33 }, (_, i) => `/sites/cslunited/rastro/${i + 1}.jpg`)];

// Rellena name/country/photo cuando se revele cada juez.
type Judge = { category: string; name: string | null; country: string | null; photo: string | null };
const judges: Judge[] = [
  { category: "CS / Shuffle 1vs1", name: null, country: null, photo: null },
  { category: "CS / Shuffle 2vs2", name: null, country: null, photo: null },
  { category: "Open Style 1vs1", name: null, country: null, photo: null },
  { category: "Fem 1vs1", name: null, country: null, photo: null },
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

const categories = [
  { name: "Cutting Shapes / Shuffle 1vs1", text: "Velocidad, control y creatividad, uno contra uno." },
  { name: "Cutting Shapes / Shuffle 2vs2", text: "Coordinación y química de equipo, frente a frente." },
  { name: "Open Style 1vs1", text: "Cualquier estilo, una sola pista. Gana quien mejor se adueñe de la música." },
  { name: "Fem 1vs1", text: "La categoría femenina: batallas uno contra uno entre bailarinas." },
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

/**
 * Juez sin revelar: silueta encapuchada delante de las letras SWP que se mueve al ritmo (cabeza y hombros),
 * con un "?" que parpadea. Cada póster tiene su pose y su desfase para que no se muevan igual.
 */
function Incognito({ variant }: { variant: number }) {
  return (
    <svg
      viewBox="0 0 100 120"
      aria-hidden
      className={`incognito absolute inset-x-0 bottom-0 -z-10 mx-auto h-[78%] ${variant % 2 ? "-scale-x-100" : ""}`}
      style={{ "--delay": `${variant * -0.37}s` } as React.CSSProperties}
    >
      <defs>
        <linearGradient id={`rim-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd0d8" />
          <stop offset="1" stopColor="#fd0331" />
        </linearGradient>
      </defs>
      <g className="incognito-body">
        <path
          d="M4 120 L6 98 C8 84 18 76 32 73 L68 73 C82 76 92 84 94 98 L96 120 Z"
          fill="#2a050c"
          stroke={`url(#rim-${variant})`}
          strokeWidth="1.2"
        />
        <g className="incognito-head">
          <path d="M28 52 C26 26 74 26 72 52 C72 64 64 74 50 75 C36 74 28 64 28 52 Z" fill="#2a050c" stroke={`url(#rim-${variant})`} strokeWidth="1.2" />
          <ellipse cx="50" cy="55" rx="14" ry="15" fill="#140306" />
          {variant === 1 && <rect x="35" y="27" width="30" height="7" rx="3" fill="#3b0a12" />}
          <text x="50" y="62" textAnchor="middle" className="incognito-q" fill="#eecf8f" fontSize="20" fontWeight="900">?</text>
        </g>
      </g>
    </svg>
  );
}

/** Póster de juez al estilo SWP 2025: cinta crema arriba y nombre gigante detrás. */
function JudgePoster({ category, name, country, photo, variant = 0 }: Judge & { variant?: number }) {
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
      {!photo && <Incognito variant={variant} />}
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

/** Landing completa de la SWP 2027 (pública desde el lanzamiento; antes, solo en /swp-2027/preview). */
export function Landing() {
  return (
    <main className="overflow-x-clip">

      {/* Intro: la fecha gigante sobre negro deja ver la portada (vídeo de batallas) a través de las cifras;
          luego se amplía y se abre a la portada. Solo CSS: también funciona sin JS y no deja hacer scroll mientras dura. */}
      <div aria-hidden className="landing-flash" />
      <div aria-hidden className="date-intro fixed inset-0 z-[100] grid place-items-center bg-black mix-blend-multiply">
        <p className={`${display} date-intro-text text-[clamp(4rem,17vw,15rem)] leading-none text-white`}>28.07.27</p>
      </div>
      <p aria-hidden className="date-intro-caption fixed inset-x-0 bottom-[14svh] z-[101] text-center text-xs font-bold uppercase tracking-[0.35em] text-[#eecf8f] sm:text-sm">
        Shuffle Warriors Perú · Lima
      </p>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#140306]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Principal">
          <a href="#inicio" className={`${display} flex items-center gap-2 text-xl`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- logo PNG pequeño */}
            <img src="/sites/cslunited/logos/csl-s-blanco.png" alt="" width={99} height={200} className="h-7 w-auto" />
            CSL <span className="text-[#fd0331]">United</span>
          </a>
          <div className="hidden gap-7 text-sm font-medium md:flex">
            {[
              ["#evento", "El evento"],
              ["#categorias", "Categorías"],
              ["#videos", "Videos"],
              ["#jueces", "Jueces"],
              ["#faq", "FAQ"],
            ].map(([href, label]) => (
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

      {/* Portada */}
      <section
        id="inicio"
        className="grain relative isolate flex min-h-svh flex-col items-center justify-center gap-7 overflow-hidden px-5 pt-20 pb-16 text-center bg-[radial-gradient(ellipse_at_50%_40%,#ff8a3d_0%,#fd0331_28%,#8f0a1f_55%,#140306_85%)]"
      >
        {/* Cintas de luz de los pósters */}
        <div aria-hidden className="absolute -left-1/4 top-[18%] -z-10 h-40 w-[150%] -rotate-12 rounded-full bg-[#ffb347]/40 blur-3xl" />
        <div aria-hidden className="absolute -left-1/4 bottom-[14%] -z-10 h-28 w-[150%] rotate-6 rounded-full bg-[#ff4159]/45 blur-3xl" />
        {/* Foto de respaldo: se ve si el vídeo no carga (bloqueadores, ahorro de datos, reducir movimiento). */}
        {/* eslint-disable-next-line @next/next/no-img-element -- fondo decorativo */}
        <img src="/sites/cslunited/portada.jpg" alt="" className="hero-poster absolute inset-0 -z-20 size-full object-cover object-[50%_30%] opacity-60 mix-blend-luminosity" />
        <BackgroundVideos clips={HERO_CLIPS} className="-z-20 opacity-60 mix-blend-luminosity" />
        <ImageTrail images={TRAIL_PHOTOS} gap={70} />

        <h1 className="relative">
          <span className="sr-only">Shuffle Warriors Perú 2027</span>
          <span aria-hidden className={`${display} ignite block text-[clamp(4.5rem,19vw,10rem)] leading-[0.82] text-white`}>
            {/* Logo SWP 2025 hasta que llegue el de 2027. */}
            {/* eslint-disable-next-line @next/next/no-img-element -- logo PNG con transparencia */}
            <img
              src="/sites/cslunited/logos/swp-2025-blanco.png"
              alt=""
              width={1000}
              height={694}
              fetchPriority="high"
              className="mx-auto mb-3 w-[clamp(15rem,62vw,25rem)] drop-shadow-[0_6px_30px_rgb(253_3_49/0.6)]"
            />
            2027
          </span>
          <span aria-hidden className="streak pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent mix-blend-overlay" />
        </h1>
        <p className="rise max-w-md text-base font-semibold text-white [text-shadow:0_2px_14px_rgb(20_3_6/0.85)] sm:text-lg" style={{ "--d": "700ms" } as React.CSSProperties}>
          <span className={`${display} block text-2xl tracking-[0.12em] text-[#eecf8f] sm:text-3xl`}>Welcome to the future</span>
          <span className="mt-2 block">Shuffle Warriors Perú · Lima. El torneo de Cutting Shapes y Shuffle de CSL United.</span>
        </p>
        <div className="rise" style={{ "--d": "850ms" } as React.CSSProperties}>
          <Countdown target={EVENT_DATE} />
        </div>
        <div className="rise flex flex-wrap justify-center gap-3" style={{ "--d": "1000ms" } as React.CSSProperties}>
          <CtaButton href={TICKETS_URL} solid>Reservar entrada</CtaButton>
          <VideoButton
            id={REEL}
            title="Lo mejor de la SWP 2025"
            className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/40 px-7 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors duration-200 hover:border-[#eecf8f] hover:text-[#eecf8f]"
          >
            <Play aria-hidden className="size-4 fill-current transition-transform duration-200 group-hover:scale-110" />
            Revive la SWP 2025
          </VideoButton>
        </div>
      </section>

      <Ticker />

      {/* Qué es */}
      <section id="evento" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-[1fr_1.1fr]">
        <div className="space-y-5">
          <Title>¿Qué es la SWP?</Title>
          <p className="max-w-prose text-white/80">
            Shuffle Warriors Perú es el evento grande de CSL United, la comunidad de Cutting Shapes y Shuffle de Lima. Desde las
            previas de 2023, cada edición reúne a bailarines de todo el país y de fuera.
          </p>
          <p className="max-w-prose text-white/80">
            En 2027 volvemos con jueces invitados, los DJs de la comunidad y varios días de batallas, aprendizaje y pista llena.
          </p>
          <p className="font-semibold text-[#eecf8f]">Comunidad, respeto y ganas de bailar.</p>
        </div>
        <div className="grid grid-cols-6 grid-rows-[repeat(2,minmax(0,9rem))] gap-3 sm:grid-rows-[repeat(2,minmax(0,12rem))]">
          {[
            ["torneo.jpg", "Batalla durante el torneo de la SWP 2025", "col-span-4 row-span-2"],
            ["campeones.jpg", "Campeones de la SWP 2025 con la bandera de Colombia", "col-span-2"],
            ["podio.jpg", "Podio de la SWP 2025", "col-span-2"],
          ].map(([file, alt, span]) => (
            <DistortImage key={file} src={`/sites/cslunited/${file}`} alt={alt} className={span} />
          ))}
        </div>
      </section>

      {/* Programa */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Title>Programa</Title>
        <ol className="mt-10 grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
          {program.map((p) => (
            <li key={p.title} className="border-b border-white/15 py-6 sm:pr-6 lg:border-b-0 lg:border-r lg:pl-6 lg:first:pl-0 lg:last:border-r-0">
              <h3 className={`${display} text-2xl text-[#fd8a31]`}>{p.title}</h3>
              <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#eecf8f]">Fecha por anunciar</p>
              <p className="mt-3 text-sm text-white/75">{p.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Categorías */}
      <section
        id="categorias"
        className="grain relative isolate overflow-hidden px-5 py-28 text-center bg-[radial-gradient(ellipse_at_center,#c8102e_0%,#5a0814_45%,#140306_80%)]"
      >
        <Title className="text-5xl sm:text-8xl">Nos vemos en la pista</Title>
        {/* Tarjetas numeradas sobre fotos del torneo 2025 (idea de welldone.ikin-discipline.com). */}
        <ul className="mx-auto mt-14 grid max-w-6xl gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <li key={c.name} className="cat-card group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl p-5">
              {/* eslint-disable-next-line @next/next/no-img-element -- fondo de la tarjeta */}
              <img src={`/sites/cslunited/categorias/${i + 1}.jpg`} alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" />
              <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(20_3_6/0.2),rgb(20_3_6/0.92)_80%)]" />
              <span aria-hidden className={`${display} absolute top-3 right-4 text-7xl leading-none text-transparent [-webkit-text-stroke:1.5px_#eecf8f]`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className={`${display} text-2xl leading-none text-white`}>{c.name}</h3>
              <p className="mt-2 text-sm text-white/80">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Videos de la edición pasada */}
      <section id="videos" className="mx-auto max-w-6xl px-5 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Title>Revive la SWP 2025</Title>
          <a
            href={YOUTUBE}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#eecf8f] hover:underline"
          >
            Todas las batallas en YouTube <ArrowUpRight aria-hidden className="size-4" />
          </a>
        </div>
        <YouTubeFacade id={REEL} thumbId={AFTERMOVIE.id} title="Lo mejor de la SWP 2025" large className="mt-10" />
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
            <li key={b.id}>
              <YouTubeFacade id={b.id} title={b.title} />
            </li>
          ))}
        </ul>
      </section>

      {/* Jueces: pósters como los de la SWP 2025 */}
      <section id="jueces" className="mx-auto max-w-6xl px-5 py-24">
        <Title>Jueces</Title>
        <p className="mt-3 max-w-prose text-white/75">Jurado nacional e internacional. Los revelamos uno a uno en nuestro Instagram.</p>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {judges.map((j, i) => (
            <JudgePoster key={j.category} {...j} variant={i} />
          ))}
        </div>
      </section>

      {/* Entradas */}
      <section id="entradas" className="mx-auto max-w-6xl px-5 py-24 text-center">
        <Title>Tu pase al futuro</Title>
        <p className="mx-auto mt-4 max-w-xl text-white/75">Preventa por tramos: cuanto antes compras, menos pagas. Pago con Yape o Plin desde Perú y Western Union desde el extranjero.</p>
        <div className="mt-14 grid items-center gap-8 md:grid-cols-3">
          {tickets.map((tk) => (
            <div key={tk.name} className={`ticket ${tk.featured ? "is-featured" : ""}`}>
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
          ))}
        </div>
      </section>

      {/* Cifras sobre foto de la comunidad */}
      <section className="relative isolate overflow-hidden px-5 py-28 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element -- fondo decorativo */}
        <img src="/sites/cslunited/quedada-2025.jpg" alt="" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover object-[50%_80%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#140306_0%,rgb(20_3_6/0.78)_30%,rgb(20_3_6/0.78)_70%,#140306_100%)]" />
        <Title>Construyendo la escena</Title>
        <p className="mx-auto mt-4 max-w-xl text-white/80">
          La SWP reúne a quienes vienen a competir y a quienes la siguen desde casa por redes.
        </p>
        <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-3" aria-label="Países que llegaron a la SWP 2025">
          {COUNTRIES_2025.map(([code, name]) => (
            <li key={code} className="flag">
              {/* eslint-disable-next-line @next/next/no-img-element -- bandera pequeña */}
              <img src={`/sites/cslunited/banderas/${code}.png`} alt={name} title={name} width={40} height={27} loading="lazy" className="h-7 w-auto rounded-[3px]" />
            </li>
          ))}
        </ul>
        <ol className="mx-auto mt-14 grid max-w-6xl gap-8 text-left sm:grid-cols-4">
          {history.map((h, i) => (
            <li key={h.year} className="relative border-t-2 border-[#fd0331] pt-5">
              <span aria-hidden className="absolute -top-[7px] left-0 size-3 rounded-full bg-[#fd0331]" />
              <p className={`${display} text-4xl ${i === history.length - 1 ? "text-[#eecf8f]" : "text-white"}`}>{h.year}</p>
              <p className="mt-2 text-sm text-white/75">{h.text}</p>
            </li>
          ))}
        </ol>
        <ul className="mx-auto mt-20 grid max-w-5xl gap-12 sm:grid-cols-3">
          {stats.map(({ icon: Icon, value, label, text }) => (
            <li key={label}>
              <Icon aria-hidden className="mx-auto size-9 text-[#fd8a31]" strokeWidth={1.75} />
              <p className={`${display} mt-4 text-4xl text-white`}>{value}</p>
              <p className={`${display} text-lg text-[#eecf8f]`}>{label}</p>
              <p className="mx-auto mt-2 max-w-64 text-sm text-white/75">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ: preguntas a los lados del logo luminoso */}
      <section id="faq" className="mx-auto max-w-6xl px-5 py-24">
        <Title className="text-center">Preguntas frecuentes</Title>
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_auto_1fr]">
          <FaqList items={faqs.slice(0, 2)} />
          <GlowLogo className="order-first mx-auto h-56 lg:order-none lg:h-80" />
          <FaqList items={faqs.slice(2)} />
        </div>
      </section>

      {/* Cierre */}
      <section className="grain relative isolate overflow-hidden bg-[linear-gradient(120deg,#c8102e,#e01030_50%,#d9481f)] px-5 py-24 text-center">
        <p className="text-lg font-semibold">Entrena con los mejores</p>
        <p className={`${display} mx-auto mt-3 max-w-4xl text-4xl text-balance sm:text-6xl`}>Rétate. Llévalo al siguiente nivel.</p>
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-9 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 font-extrabold uppercase tracking-wider text-[#8f0a1f] transition-colors hover:bg-[#eecf8f]"
        >
          Síguenos @csl.united <ArrowUpRight aria-hidden className="size-4" />
        </a>
      </section>

      <Ticker />

      {/* Eslogan de la SWP a todo el ancho, como cierre antes del pie. */}
      <section aria-label="Eslogan" className="future-mark overflow-hidden px-3 pt-16 pb-6 text-center">
        <p className={`${display} text-[clamp(2.8rem,12.5vw,13rem)] leading-[0.82] text-[#eecf8f]`}>
          <Scramble text="Welcome" />
          <br />
          <span className="text-[0.62em] tracking-[0.08em] text-white">
            <Scramble text="to the future" />
          </span>
        </p>
      </section>

      <footer className="mx-auto grid max-w-6xl gap-10 px-5 py-16 text-sm sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.6fr]">
        <div>
          <p className={`${display} flex items-center gap-3 text-2xl`}>
            {/* eslint-disable-next-line @next/next/no-img-element -- logo PNG pequeño */}
            <img src="/sites/cslunited/logos/csl-s-blanco.png" alt="" width={99} height={200} className="h-10 w-auto" />
            CSL <span className="text-[#fd0331]">United</span>
          </p>
          <p className="mt-2 max-w-60 text-white/60">Comunidad Cutting Shapes / Shuffle de Lima, Perú.</p>
          <p className="mt-6 text-white/40">© 2027 CSL United</p>
          <p className="mt-1 text-xs text-white/30">
            Web por{" "}
            <a href="https://www.instagram.com/tefoh__/" target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-[#eecf8f] hover:underline">
              HaroldATdev
            </a>
          </p>
        </div>
        <nav aria-label="Secciones">
          <p className={`${display} text-[#eecf8f]`}>Páginas</p>
          <ul className="mt-3 space-y-2">
            {[
              ["#inicio", "Inicio"],
              ["#evento", "El evento"],
              ["#categorias", "Categorías"],
              ["#videos", "Videos"],
              ["#jueces", "Jueces"],
              ["#entradas", "Entradas"],
              ["#faq", "Preguntas frecuentes"],
            ].map(([href, label]) => (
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
      <VideoDialog reel={HERO_CLIPS} />
    </main>
  );
}
