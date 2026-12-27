"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ReunionCountdown } from "./teaser-phrase";

const VIDEO_PC = "/sites/cslunited/teaser/cruce-pc.mp4";
const VIDEO_MOVIL = "/sites/cslunited/teaser/cruce-movil.mp4";
const PRELOAD_MS = 10 * 60_000; // antes de esto no se gastan datos en el video
const reducedMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Portal central: la persona principal. Late hasta el reencuentro; al llegar a cero con la página abierta se cruza solo
 * (video que termina en blanco) y lleva al teaser. Quien llega después lo cruza tocándolo. Todo se decide con el reloj
 * del cliente, porque el HTML de ISR puede ser viejo. `now`: hora simulada de la vista previa.
 */
export function CenterPortal({ reunion, teaser, launchLabel, now }: { reunion: string; teaser: string; launchLabel: string; now?: number }) {
  const label = useRef<HTMLParagraphElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const cancel = useRef<(() => void) | null>(null); // hay un cruce en marcha
  const armed = useRef(false); // la página se abrió antes de la hora
  const [left, setLeft] = useState<number | null>(null);
  const loading = useRef(false);
  const [src, setSrc] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "video" | "flash" | "white">("idle");
  const [seen, setSeen] = useState(false);
  const past = left === 0;

  const cross = useCallback(() => {
    const scene = label.current?.closest(".scene");
    if (cancel.current || !scene) return;
    scene.closest("main")?.classList.add("is-crossing");
    const v = video.current;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers[timers.push(window.setTimeout(fn, ms)) - 1];
    let over = false; // el video ya no manda: terminó, se cambió al zoom o se canceló
    let stall = 0;
    const stop = () => {
      over = true;
      clearTimeout(stall);
      timers.forEach(clearTimeout);
    };
    cancel.current = () => {
      stop();
      v?.pause();
    };
    const go = () => window.location.assign(teaser);

    if (reducedMotion()) {
      setPhase("flash");
      later(go, 450);
      return;
    }
    // Respaldo: el zoom CSS de la escena.
    const zoom = () => {
      if (over) return;
      stop();
      v?.pause();
      scene.classList.add("is-entering");
      setPhase("flash");
      later(go, 1300);
    };
    if (!v || v.error) return zoom();
    v.onplaying = () => {
      clearTimeout(stall);
      if (!over) setPhase("video");
    };
    v.onwaiting = () => {
      clearTimeout(stall);
      stall = later(zoom, 800);
    };
    v.onended = () => {
      if (over) return;
      stop();
      setPhase("white");
      later(go, 100);
    };
    v.onerror = zoom;
    stall = later(zoom, 800); // si no arranca pronto
    later(zoom, 3600); // tope: con el zoom, la redirección sale antes de 5 s
    v.play().catch(zoom);
  }, [teaser]);

  useEffect(() => {
    const target = Date.parse(reunion);
    const offset = now === undefined ? 0 : now - Date.now();
    const tick = () => {
      const rem = Math.max(0, target - (Date.now() + offset));
      setLeft(rem);
      if (rem < PRELOAD_MS && !loading.current && !reducedMotion()) {
        loading.current = true;
        // Se baja entero: Safari en iPhone ignora preload="auto". Si falla, queda el zoom.
        fetch(matchMedia("(orientation: portrait)").matches ? VIDEO_MOVIL : VIDEO_PC)
          .then((res) => (res.ok ? res.blob() : Promise.reject(res.status)))
          .then((blob) => setSrc(URL.createObjectURL(blob)))
          .catch(() => {});
      }
      if (rem > 0) armed.current = true;
      // Oculta, espera a ser visible.
      else if (armed.current && !document.hidden) {
        armed.current = false;
        cross();
      }
    };
    // Al volver con Atrás desde YouTube la página sale de la caché: limpia y sin dispararse sola.
    const restore = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      cancel.current?.();
      cancel.current = null;
      armed.current = false;
      if (video.current) video.current.currentTime = 0;
      const scene = label.current?.closest(".scene");
      scene?.classList.remove("is-entering");
      scene?.closest("main")?.classList.remove("is-crossing");
      setPhase("idle");
      setSeen(true);
    };
    tick();
    const id = window.setInterval(tick, 250);
    document.addEventListener("visibilitychange", tick);
    window.addEventListener("pageshow", restore);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", tick);
      window.removeEventListener("pageshow", restore);
      cancel.current?.();
      cancel.current = null;
    };
  }, [reunion, now, cross]);

  return (
    <>
      {past ? (
        <button
          type="button"
          onClick={cross}
          disabled={phase !== "idle"}
          aria-label="Cruzar el portal y ver el teaser"
          className="gate-center is-open is-enterable cursor-pointer"
        />
      ) : (
        <div className="gate-center is-sealed" />
      )}

      <p ref={label} className="crossing-fade gate-center-label pointer-events-none font-[family-name:var(--font-display)] text-[clamp(1.4rem,3vw,2.4rem)] font-black uppercase tracking-[0.2em] [text-shadow:0_2px_20px_rgb(0_0_0/0.7)]">
        {seen ? `La web abre el ${launchLabel}` : past ? "Cruza el portal" : left === null ? "27.12" : <ReunionCountdown left={left} />}
      </p>

      {src && (
        <video
          ref={video}
          src={src}
          muted
          playsInline
          preload="auto"
          aria-hidden
          className={`pointer-events-none absolute inset-0 z-[100] size-full object-cover transition-opacity duration-200 ${phase === "video" || phase === "white" ? "opacity-100" : "opacity-0"}`}
        />
      )}

      {phase === "flash" && <div aria-hidden className="enter-flash" />}
      {phase === "white" && <div aria-hidden className="fixed inset-0 z-[200] bg-white" />}
    </>
  );
}
