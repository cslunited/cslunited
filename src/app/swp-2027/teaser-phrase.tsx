"use client";

import { useEffect, useRef, useState } from "react";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#/<>*";
const glyph = () => GLYPHS[(Math.random() * GLYPHS.length) | 0];
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Cuántas letras de la frase final ya se ven: van apareciendo parejas entre `start` y `end`. */
export function revealedCount(len: number, now: number, start: number, end: number) {
  if (now < start) return -1; // aún no empieza: se ve la frase del día
  if (now >= end) return len;
  return Math.floor((len * (now - start)) / (end - start));
}

/**
 * Título del portal con letras que se glitchean. Hasta `start` muestra la frase del día; desde `start` hasta `end`
 * (el mediodía del reencuentro) arma la frase final letra a letra y el resto sigue cambiando de signo.
 */
export function GlitchPhrase({ phrase, finalPhrase, start, end, className = "" }: { phrase: string; finalPhrase: string; start: string; end: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const s = Date.parse(start);
    const e = Date.parse(end);
    let burst = 0; // ticks de glitch que quedan sobre la frase del día
    const tick = () => {
      const n = revealedCount(finalPhrase.length, Date.now(), s, e);
      if (n < 0) {
        if (!reduced() && burst === 0 && Math.random() < 0.04) burst = 4;
        el.textContent = burst > 0 ? [...phrase].map((c) => (c !== " " && Math.random() < 0.3 ? glyph() : c)).join("") : phrase;
        if (burst > 0) burst--;
      } else {
        el.textContent = [...finalPhrase].map((c, i) => (c === " " || i < n ? c : reduced() ? "·" : glyph())).join("");
      }
    };
    tick();
    const id = window.setInterval(tick, reduced() ? 60_000 : 90);
    return () => clearInterval(id);
  }, [phrase, finalPhrase, start, end]);

  return (
    <span ref={ref} aria-hidden className={`glitch ${className}`}>
      {phrase}
    </span>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Cuenta atrás hasta `to` (DD:HH:MM:SS). Antes de hidratar muestra `fallback`. */
export function ReunionCountdown({ to, fallback }: { to: string; fallback: string }) {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    const target = Date.parse(to);
    const tick = () => setLeft(Math.max(0, target - Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [to]);

  if (left === null) return <>{fallback}</>;
  const s = Math.floor(left / 1000);
  const d = Math.floor(s / 86400);
  return (
    <span className="tabular-nums" aria-label={`Faltan ${d} días`}>
      {d > 0 && `${pad(d)}:`}
      {pad(Math.floor(s / 3600) % 24)}:{pad(Math.floor(s / 60) % 60)}:{pad(s % 60)}
    </span>
  );
}
