"use client";

import { ArrowUpRight, AtSign, Mail } from "lucide-react";
import { useRef } from "react";

const IG = "https://www.instagram.com/tefoh__/";
const MAIL = "haroldalvaradotineo@gmail.com";
const NAME = "HaroldATdev";

/**
 * Firma del desarrollador: un foco sigue al cursor y revela el nombre en color bajo el contorno;
 * las letras saltan al pasar y los botones se dejan atraer por el puntero.
 */
export function DevCredit() {
  const ref = useRef<HTMLElement>(null);

  const onMove = (e: React.PointerEvent) => {
    const box = ref.current;
    if (!box || e.pointerType === "touch") return;
    const r = box.getBoundingClientRect();
    box.style.setProperty("--mx", `${e.clientX - r.left}px`);
    box.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const magnet = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType === "touch") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.25}px ${(e.clientY - r.top - r.height / 2) * 0.35}px`;
  };
  const release = (e: React.PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.translate = "";
  };

  return (
    <section ref={ref} onPointerMove={onMove} aria-labelledby="dev-credit" className="dev-credit relative isolate overflow-hidden border-t border-white/10 px-5 py-20 text-center sm:py-28">
      <p className="text-xs font-bold uppercase tracking-[0.4em] text-[#eecf8f]">Diseño y desarrollo web</p>
      <h2 id="dev-credit" className="dev-name mt-5 font-[family-name:var(--font-display)] text-[clamp(2.6rem,11vw,9rem)] font-black leading-none tracking-tight">
        <span className="sr-only">Hecho por {NAME}</span>
        <span aria-hidden className="dev-name-letters">
          {[...NAME].map((c, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties}>
              {c}
            </span>
          ))}
        </span>
      </h2>
      <p className="mx-auto mt-6 max-w-md text-white/70">¿Quieres una web así para tu evento o tu comunidad? Escríbeme.</p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <a
          href={IG}
          target="_blank"
          rel="noopener noreferrer"
          onPointerMove={magnet}
          onPointerLeave={release}
          className="dev-btn inline-flex items-center gap-2 rounded-full bg-[#fd0331] px-7 py-3 font-bold text-white shadow-[0_10px_30px_-8px_rgb(253_3_49/0.8)]"
        >
          <AtSign aria-hidden className="size-4" /> tefoh__ <ArrowUpRight aria-hidden className="size-4" />
        </a>
        <a
          href={`mailto:${MAIL}`}
          onPointerMove={magnet}
          onPointerLeave={release}
          className="dev-btn inline-flex items-center gap-2 rounded-full border border-[#eecf8f]/60 px-7 py-3 font-bold text-[#eecf8f] hover:bg-[#eecf8f] hover:text-[#3b0a12]"
        >
          <Mail aria-hidden className="size-4" /> {MAIL}
        </a>
      </div>
    </section>
  );
}
