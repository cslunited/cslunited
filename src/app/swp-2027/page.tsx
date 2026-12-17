import type { Metadata } from "next";
import { Countdown } from "./countdown";

export const metadata: Metadata = {
  title: "SWP 2027 · CSL United",
  description: "SWP 2027: quedada, torneo 1vs1 de Cutting Shapes y Shuffle y masterclasses en Lima, Perú. Organiza CSL United.",
};

// Cambia esto por la fecha real (ej. "2027-10-09T16:00:00-05:00") y aparecerá la cuenta atrás.
const EVENT_DATE: string | null = null;
const INSTAGRAM = "https://www.instagram.com/csl.united/";
const LINKTREE = "https://linktr.ee/CSL_UNITED";
// Mientras no haya pasarela, las entradas se piden por Instagram.
const TICKETS_URL = INSTAGRAM;

const display = "font-[family-name:var(--font-display)] uppercase tracking-wide";
const glow = "text-violet-300 drop-shadow-[0_0_18px_rgba(167,139,250,0.75)]";

const schedule = [
  { title: "Quedada", text: "Arrancamos juntos: sets de nuestros DJs, cyphers y la comunidad entera bailando para calentar el fin de semana." },
  { title: "Torneo", text: "La atracción principal: batallas 1vs1 de Cutting Shapes y de Shuffle, con jueces invitados y premios para el top 3." },
  { title: "Masterclasses", text: "Los jueces y el equipo de CSL United comparten técnica, musicalidad y creatividad. Abierto a todos los niveles." },
  { title: "Conversatorio", text: "Un espacio para hablar de la escena, compartir experiencias y seguir creciendo como comunidad." },
];

const faqs = [
  { q: "¿Cuánto cuesta?", a: "La quedada suele ser gratis. Lo que se paga es la inscripción al torneo y las masterclasses. Los precios se anunciarán en nuestro Instagram." },
  { q: "¿Cuánto dura el evento?", a: "La SWP reúne en un mismo fin de semana la quedada, el torneo y las masterclasses. Publicaremos el cronograma completo con las fechas." },
  { q: "Vengo de otra ciudad o país, ¿dónde me quedo?", a: "Escríbenos por DM a @csl.united y te ayudamos a coordinar alojamiento y viaje con otros asistentes." },
  { q: "¿Cómo me inscribo?", a: "Las inscripciones se abrirán por nuestras redes. Síguenos en Instagram para enterarte primero." },
];

const tickets = [
  { name: "Full Pass SWP 2027", note: "Acceso completo", perks: ["Inscripción a una categoría 1vs1", "Masterclasses", "Quedada"], popular: true },
  { name: "Torneo 1vs1", note: "Cutting Shapes o Shuffle", perks: ["Inscripción a una categoría"] },
  { name: "Masterclasses", note: "Todos los niveles", perks: ["Acceso a las masterclasses"] },
];

const stats = [
  { value: "+1.3K", label: "Comunidad", text: "Bailarines y fans que nos siguen en Instagram." },
  { value: "2023", label: "Desde", text: "Quedadas, torneos y previas que hacen crecer la escena." },
  { value: "Lima", label: "Perú 🇵🇪", text: "La casa de Cutting Shapes y Shuffle en Perú." },
];

function Title({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <h2 className={`${display} ${glow} text-4xl sm:text-6xl ${className}`}>{children}</h2>;
}

function CtaButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block rounded-full border border-violet-400 px-7 py-3 text-sm font-semibold uppercase tracking-wider text-white shadow-[0_0_20px_rgba(139,92,246,0.5)] transition hover:bg-violet-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-300"
    >
      {children}
    </a>
  );
}

/** Hueco de foto: cámbialo por <Image src="/sites/cslunited/..."> cuando haya fotos. */
function PhotoSlot({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`rounded-2xl bg-[radial-gradient(circle_at_70%_30%,rgba(196,181,253,0.55),rgba(109,40,217,0.5)_35%,#0b0820_75%)] shadow-[0_0_30px_rgba(139,92,246,0.3)] ${className}`}
    />
  );
}

export default function Swp2027() {
  return (
    <main className="overflow-x-hidden">
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#07051a]/80 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#inicio" className={`${display} text-xl`}>
            CSL <span className="text-violet-400">United</span>
          </a>
          <div className="hidden gap-6 text-sm sm:flex">
            <a href="#evento" className="hover:text-violet-300">El evento</a>
            <a href="#faq" className="hover:text-violet-300">FAQ</a>
            <a href="#jueces" className="hover:text-violet-300">Jueces</a>
          </div>
          <a href="#entradas" className="rounded-full bg-lime-300 px-4 py-2 text-xs font-bold uppercase text-[#07051a] hover:bg-lime-200">
            Entradas
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section
        id="inicio"
        className="relative flex min-h-svh flex-col items-center justify-center gap-6 px-5 pt-20 text-center bg-[radial-gradient(ellipse_at_60%_35%,rgba(196,181,253,0.45),rgba(109,40,217,0.55)_30%,#1a0b4d_55%,#07051a_80%)]"
      >
        <p className={`${display} text-2xl sm:text-4xl`}>CSL United presenta</p>
        <h1
          className={`${display} bg-gradient-to-b from-white via-violet-200 to-violet-500 bg-clip-text text-[26vw] leading-[0.85] text-transparent drop-shadow-[0_0_40px_rgba(139,92,246,0.6)] sm:text-[11rem]`}
        >
          SWP 2027
        </h1>
        <p className="text-sm uppercase tracking-[0.3em] text-violet-200">Cutting Shapes · Shuffle · Lima 🇵🇪</p>
        <Countdown target={EVENT_DATE} />
      </section>

      {/* Agenda */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:grid-cols-2 lg:grid-cols-4">
        {schedule.map((s) => (
          <div key={s.title}>
            <p className={`${display} text-lime-300`}>Fecha por anunciar</p>
            <h3 className={`${display} mt-1 text-2xl`}>{s.title}</h3>
            <p className="mt-2 text-sm text-white/75">{s.text}</p>
          </div>
        ))}
      </section>

      {/* Qué es */}
      <section id="evento" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <div className="space-y-5">
          <Title>¿Qué es la SWP 2027?</Title>
          <CtaButton href={TICKETS_URL}>Quiero ir</CtaButton>
          <p className="text-white/80">
            La SWP es el evento grande de CSL United, la comunidad de Cutting Shapes y Shuffle de Lima. Después de las ediciones
            de 2024 y 2025, en 2027 volvemos más fuertes.
          </p>
          <p className="text-white/80">
            Reunimos a bailarines de todo el país y de fuera, jueces invitados y a los DJs de la comunidad para un fin de semana
            de batallas, aprendizaje y pista llena.
          </p>
          <p className="font-semibold text-lime-300">Comunidad, respeto y ganas de bailar 💜</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {["Quedada", "Batalla", "Público", "Podio"].map((l) => (
            <PhotoSlot key={l} label={`Foto: ${l}`} className="aspect-[4/3]" />
          ))}
        </div>
      </section>

      {/* Sobre el evento */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
        <PhotoSlot label="Foto grupal de la comunidad CSL United" className="aspect-[4/3] md:order-none" />
        <div className="space-y-4 text-white/80">
          <Title>Sobre el evento</Title>
          <p>La SWP 2027 es más que una competencia: es el punto de encuentro de toda la escena.</p>
          <p>
            <strong className="text-white">La quedada</strong> abre el evento con sets de nuestros DJs y la comunidad bailando junta.
          </p>
          <p>
            <strong className="text-white">El torneo</strong> trae batallas 1vs1 de Cutting Shapes y de Shuffle: filtros, semifinales
            y una final donde la técnica, la musicalidad y la actitud deciden.
          </p>
          <p>
            <strong className="text-white">Las masterclasses</strong> y el conversatorio cierran con un espacio para aprender y
            compartir, abierto a todos los niveles.
          </p>
        </div>
      </section>

      {/* Pista */}
      <section className="relative overflow-hidden py-28 text-center bg-[radial-gradient(ellipse_at_center,rgba(124,58,237,0.6),#07051a_70%)]">
        <p className="text-xl">Nos vemos en la</p>
        <p className={`${display} ${glow} text-6xl sm:text-8xl`}>¡Pista!</p>
        <div className="mx-auto mt-12 grid max-w-4xl gap-8 px-5 sm:grid-cols-2">
          <div>
            <h3 className={`${display} text-2xl text-lime-300`}>Cutting Shapes 1vs1</h3>
            <p className="mt-2 text-sm text-white/75">Batallas uno contra uno con la música de nuestros DJs. Gana quien mejor domine el estilo.</p>
          </div>
          <div>
            <h3 className={`${display} text-2xl text-lime-300`}>Shuffle 1vs1</h3>
            <p className="mt-2 text-sm text-white/75">Velocidad, control y creatividad. La categoría más rápida del evento.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-5 py-20">
        <Title className="text-center">Preguntas frecuentes</Title>
        <div className="mt-10 space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} className="group rounded-xl border border-violet-400/30 bg-white/[0.03] p-5 open:border-violet-400">
              <summary className="flex cursor-pointer list-none items-center gap-3 font-semibold">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-lime-300 text-sm text-[#07051a]">{i + 1}</span>
                {f.q}
                <span className="ml-auto transition group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 pl-10 text-sm text-white/75">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Jueces */}
      <section id="jueces" className="mx-auto max-w-6xl px-5 py-20">
        <Title>Jueces</Title>
        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="relative">
              <PhotoSlot label={`Juez ${n} por anunciar`} className="aspect-[3/4]" />
              <p className={`${display} absolute inset-x-0 bottom-6 text-center text-3xl`}>Por anunciar</p>
            </div>
          ))}
        </div>
      </section>

      {/* Entradas */}
      <section id="entradas" className="mx-auto max-w-6xl px-5 py-20 text-center">
        <Title>Entradas SWP 2027</Title>
        <p className="mx-auto mt-4 max-w-xl text-white/75">Precios y preventa muy pronto. Escríbenos por Instagram para reservar tu lugar.</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {tickets.map((t) => (
            <div
              key={t.name}
              className={`relative flex flex-col items-center gap-4 rounded-3xl border-2 p-8 ${
                t.popular ? "border-lime-300 shadow-[0_0_40px_rgba(190,242,100,0.35)] md:-translate-y-4" : "border-violet-400/70"
              }`}
            >
              {t.popular && (
                <span className="absolute -top-3 rounded-full bg-lime-300 px-3 py-1 text-xs font-bold uppercase text-[#07051a]">Popular</span>
              )}
              <h3 className={`${display} ${glow} text-3xl`}>{t.name}</h3>
              <p className="text-sm text-lime-300">{t.note}</p>
              <ul className="space-y-1 text-sm">
                {t.perks.map((p) => <li key={p}>{p}</li>)}
              </ul>
              <p className={`${display} text-2xl`}>Próximamente</p>
              <CtaButton href={TICKETS_URL}>Reservar</CtaButton>
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="px-5 py-20 text-center bg-[radial-gradient(ellipse_at_center,rgba(76,29,149,0.6),#07051a_75%)]">
        <Title>Construyendo la escena</Title>
        <div className="mx-auto mt-12 grid max-w-5xl gap-10 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label}>
              <p className={`${display} text-5xl text-lime-300`}>{s.value}</p>
              <p className={`${display} mt-1 text-xl`}>{s.label}</p>
              <p className="mt-2 text-sm text-white/75">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-violet-600 px-5 py-24 text-center">
        <p className="text-lg">Entrena con los mejores</p>
        <p className={`${display} mt-3 text-4xl sm:text-6xl`}>
          Rétate. <br /> Llévalo al siguiente nivel.
        </p>
        <a
          href={INSTAGRAM}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full border-2 border-white px-8 py-3 font-semibold uppercase tracking-wider hover:bg-white hover:text-violet-700"
        >
          @csl.united
        </a>
      </section>

      {/* Footer */}
      <footer className="mx-auto grid max-w-6xl gap-8 px-5 py-14 text-sm sm:grid-cols-3">
        <div>
          <p className={`${display} text-2xl`}>
            CSL <span className="text-violet-400">United</span>
          </p>
          <p className="mt-2 text-white/60">Comunidad Cutting Shapes / Shuffle · Lima 🇵🇪</p>
        </div>
        <div>
          <p className={`${display} text-violet-300`}>Redes</p>
          <ul className="mt-2 space-y-1">
            <li><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-violet-300">Instagram</a></li>
            <li><a href={LINKTREE} target="_blank" rel="noopener noreferrer" className="hover:text-violet-300">Linktree</a></li>
          </ul>
        </div>
        <p className="text-white/50 sm:text-right">© 2027 CSL United</p>
      </footer>
    </main>
  );
}
