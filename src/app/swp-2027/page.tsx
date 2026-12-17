import type { Metadata } from "next";
import { ArrowUpRight, Plus, Zap } from "lucide-react";
import { Countdown } from "./countdown";

export const metadata: Metadata = {
  title: "Shuffle Warriors Perú 2027 · CSL United",
  description: "Shuffle Warriors Perú 2027: meet up, rave, workshops y torneo de Shuffle y Open Style en Lima. Organiza CSL United.",
};

// Cambia esto por la fecha real (ej. "2027-10-09T16:00:00-05:00") y aparecerá la cuenta atrás.
const EVENT_DATE: string | null = null;
const INSTAGRAM = "https://www.instagram.com/csl.united/";
const LINKTREE = "https://linktr.ee/CSL_UNITED";
// Mientras no haya pasarela, las entradas se piden por Instagram.
const TICKETS_URL = INSTAGRAM;

const display = "font-[family-name:var(--font-display)] font-black uppercase tracking-tight";
const lit = "[text-shadow:0_4px_28px_rgb(253_3_49/0.45)]";

const program = [
  { title: "Meet Up", text: "Arrancamos juntos: inscripciones, cyphers y la comunidad entera bailando para calentar el fin de semana." },
  { title: "Rave", text: "Noche de sets con nuestros DJs y artistas invitados. Pista llena hasta el cierre." },
  { title: "Workshops", text: "Los jueces invitados comparten técnica, musicalidad y creatividad. Abierto a todos los niveles." },
  { title: "Torneo", text: "Batallas con jueces nacionales e internacionales: filtros, semifinales y finales." },
];

const categories = [
  { name: "Shuffle 1vs1", text: "Velocidad, control y creatividad, uno contra uno." },
  { name: "Shuffle 2vs2", text: "Coordinación y química de equipo, frente a frente." },
  { name: "Open Style 1vs1", text: "Cualquier estilo, una sola pista. Gana quien mejor se adueñe de la música." },
];

const tickets = [
  { name: "Torneo", note: "Una categoría a elegir", perks: ["Inscripción a Shuffle 1vs1, 2vs2 u Open Style"] },
  { name: "Full Pass", note: "Todo el evento", perks: ["Inscripción al torneo", "Workshops", "Rave"], featured: true },
  { name: "Workshops", note: "Todos los niveles", perks: ["Acceso a los workshops"] },
];

const history = [
  { year: "2023", text: "Las previas de la SWP reúnen por primera vez a las comunidades del país." },
  { year: "2024", text: "Primera edición con jurado internacional: Colombia, Argentina y Chile." },
  { year: "2025", text: "Meet up, rave, workshops y torneo, con jueces de Brasil, Colombia y EE. UU." },
  { year: "2027", text: "Volvemos. Más grande, en Lima." },
];

const faqs = [
  { q: "¿Cuánto cuesta?", a: "Los precios del Full Pass, las inscripciones al torneo y los workshops se anunciarán en nuestro Instagram." },
  { q: "¿Cuánto dura el evento?", a: "La SWP reúne en varios días el meet up, la rave, los workshops y el torneo. Publicaremos el cronograma completo con las fechas." },
  { q: "Vengo de otra ciudad o país, ¿dónde me quedo?", a: "Escríbenos por DM a @csl.united y te ayudamos a coordinar alojamiento y viaje con otros asistentes." },
  { q: "¿Cómo me inscribo?", a: "Las inscripciones se abrirán por nuestras redes. Síguenos en Instagram para enterarte primero." },
];

function Title({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`${display} ${lit} text-4xl text-balance sm:text-6xl ${className}`}>{children}</h2>;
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

/** Hueco de foto: cámbialo por <Image src="/sites/cslunited/..."> cuando haya fotos del evento. */
function PhotoSlot({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`grain relative overflow-hidden rounded-2xl bg-[linear-gradient(140deg,#fd8a31_0%,#fd0331_45%,#5a0814_100%)] shadow-[0_18px_40px_-18px_rgb(253_3_49/0.6)] ${className}`}
    />
  );
}

function Ticker() {
  const items = Array.from({ length: 16 }, (_, i) => i);
  return (
    <div className="overflow-hidden bg-[#eecf8f] py-2.5 text-[#3b0a12]" aria-hidden>
      <div className="ticker-track flex w-max gap-6 text-sm font-extrabold whitespace-nowrap">
        {items.map((i) => (
          <span key={i} className="flex items-center gap-6">
            #CSL UNITED <Zap className="size-4 fill-current" />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Swp2027() {
  return (
    <main className="overflow-x-clip">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#140306]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Principal">
          <a href="#inicio" className={`${display} text-xl`}>
            CSL <span className="text-[#fd0331]">United</span>
          </a>
          <div className="hidden gap-7 text-sm font-medium md:flex">
            {[
              ["#evento", "El evento"],
              ["#categorias", "Categorías"],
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

        <h1 className="relative">
          <span className="sr-only">Shuffle Warriors Perú 2027</span>
          <span aria-hidden className={`${display} ignite block text-[clamp(4.5rem,19vw,10rem)] leading-[0.82] text-white`}>
            SWP
            <br />
            2027
          </span>
          <span aria-hidden className="streak pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent mix-blend-overlay" />
        </h1>
        <p className="rise max-w-md text-base font-semibold text-white sm:text-lg" style={{ "--d": "700ms" } as React.CSSProperties}>
          Shuffle Warriors Perú · Lima. El torneo de Shuffle y Open Style de CSL United.
        </p>
        <div className="rise" style={{ "--d": "850ms" } as React.CSSProperties}>
          <Countdown target={EVENT_DATE} />
        </div>
        <div className="rise flex flex-wrap justify-center gap-3" style={{ "--d": "1000ms" } as React.CSSProperties}>
          <CtaButton href={TICKETS_URL} solid>Reservar entrada</CtaButton>
          <CtaButton href="#categorias">Ver categorías</CtaButton>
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
          <PhotoSlot label="Foto: la comunidad en el meet up" className="col-span-4 row-span-2" />
          <PhotoSlot label="Foto: batalla del torneo" className="col-span-2" />
          <PhotoSlot label="Foto: podio" className="col-span-2" />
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
        <ul className="mx-auto mt-14 grid max-w-5xl gap-10 sm:grid-cols-3">
          {categories.map((c) => (
            <li key={c.name}>
              <h3 className={`${display} text-2xl text-[#eecf8f]`}>{c.name}</h3>
              <p className="mx-auto mt-2 max-w-60 text-sm text-white/80">{c.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Jueces */}
      <section id="jueces" className="mx-auto max-w-6xl px-5 py-24">
        <Title>Jueces</Title>
        <p className="mt-3 max-w-prose text-white/75">Jurado nacional e internacional. Los revelamos uno a uno en nuestro Instagram.</p>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="group relative last:col-span-2 sm:last:col-span-1">
              <PhotoSlot label={`Juez ${n}, por anunciar`} className="aspect-[3/4] w-full" />
              <p className={`${display} absolute inset-x-0 bottom-5 text-center text-base text-white sm:text-2xl lg:text-3xl`}>Por anunciar</p>
            </div>
          ))}
        </div>
      </section>

      {/* Entradas */}
      <section id="entradas" className="mx-auto max-w-6xl px-5 py-24 text-center">
        <Title>Entradas</Title>
        <p className="mx-auto mt-4 max-w-xl text-white/75">Precios y preventa muy pronto. Escríbenos por Instagram para reservar tu lugar.</p>
        <div className="mt-14 grid items-center gap-6 md:grid-cols-3">
          {tickets.map((t) => (
            <div
              key={t.name}
              className={`relative flex flex-col items-center gap-4 rounded-3xl p-8 ${
                t.featured
                  ? "bg-[linear-gradient(160deg,#fd8a31,#fd0331_55%,#8f0a1f)] py-12 shadow-[0_24px_60px_-20px_rgb(253_3_49/0.8)] md:order-none"
                  : "border border-white/15 bg-white/[0.03]"
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 rounded-full bg-[#eecf8f] px-3 py-1 text-xs font-extrabold uppercase text-[#3b0a12]">
                  Recomendado
                </span>
              )}
              <h3 className={`${display} text-3xl text-white`}>{t.name}</h3>
              <p className={`text-sm font-semibold ${t.featured ? "text-white" : "text-[#eecf8f]"}`}>{t.note}</p>
              <ul className="space-y-1 text-sm">
                {t.perks.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <p className={`${display} text-xl`}>Precio próximamente</p>
              <CtaButton href={TICKETS_URL} solid={!t.featured}>Reservar</CtaButton>
            </div>
          ))}
        </div>
      </section>

      {/* Historia */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <Title>Nuestra historia</Title>
        <ol className="mt-12 grid gap-8 sm:grid-cols-4">
          {history.map((h, i) => (
            <li key={h.year} className="relative border-t-2 border-[#fd0331] pt-5">
              <span aria-hidden className="absolute -top-[7px] left-0 size-3 rounded-full bg-[#fd0331]" />
              <p className={`${display} text-4xl ${i === history.length - 1 ? "text-[#eecf8f]" : "text-white"}`}>{h.year}</p>
              <p className="mt-2 text-sm text-white/75">{h.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-5 py-24">
        <Title className="text-center">Preguntas frecuentes</Title>
        <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
          {faqs.map((f) => (
            <details key={f.q} className="faq group">
              <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-lg font-semibold transition-colors hover:text-[#eecf8f] [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus aria-hidden className="ml-auto size-5 shrink-0 text-[#fd8a31] transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="pb-5 text-white/75">{f.a}</p>
            </details>
          ))}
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

      <footer className="mx-auto grid max-w-6xl gap-8 px-5 py-14 text-sm sm:grid-cols-3">
        <div>
          <p className={`${display} text-2xl`}>
            CSL <span className="text-[#fd0331]">United</span>
          </p>
          <p className="mt-2 text-white/60">Comunidad Cutting Shapes / Shuffle · Lima, Perú</p>
        </div>
        <ul className="space-y-1">
          <li><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-[#eecf8f] hover:underline">Instagram</a></li>
          <li><a href={LINKTREE} target="_blank" rel="noopener noreferrer" className="hover:text-[#eecf8f] hover:underline">Linktree</a></li>
        </ul>
        <p className="text-white/50 sm:text-right">© 2027 CSL United</p>
      </footer>
    </main>
  );
}
