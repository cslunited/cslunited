"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";

type Video = { id: string; title: string };

const thumb = (id: string, hi = false) => `https://i.ytimg.com/vi/${id}/${hi ? "maxresdefault" : "hqdefault"}.jpg`;
const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export type Clip = { id: string; start: number; end: number };

const send = (f: HTMLIFrameElement, func: string, args: unknown[] = []) =>
  f.contentWindow?.postMessage(JSON.stringify({ event: "command", func, args }), "*");

/** Lee un mensaje del reproductor de YouTube (API de iframe por postMessage); null si no es suyo. */
function ytMessage(e: MessageEvent): { event?: string; info?: unknown } | null {
  if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin) || typeof e.data !== "string") return null;
  try {
    return JSON.parse(e.data);
  } catch {
    return null;
  }
}

/**
 * Encadena cortes de batallas (solo los tramos con baile) en bucle, sin controles.
 * Dos reproductores se turnan: el siguiente corte arranca oculto unos segundos antes de que acabe el actual
 * y solo se muestra cuando ya lleva un momento en marcha, así nunca se ve la carga ni la carátula de YouTube.
 * `sound`: con audio (el montaje de la ventana de vídeo). `lazy`: se crea al acercarse a pantalla.
 * Sin sonido, no se carga con "reducir movimiento" ni con ahorro de datos: queda el fondo de la sección.
 */
export function BackgroundVideos({
  clips,
  lazy = false,
  sound = false,
  className = "",
}: {
  clips: Clip[];
  lazy?: boolean;
  sound?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!box || !clips.length) return;
    if (!sound && (saveData || matchMedia("(prefers-reduced-motion: reduce)").matches)) return;

    const LEAD = 3; // segundos antes del final en que arranca (oculto) el siguiente corte
    const SHOW_AFTER = 2.5; // segundos de reproducción antes de mostrarlo (al arrancar YouTube enseña sus controles un momento)
    const url = (c: Clip, autoplay: boolean) =>
      `https://www.youtube-nocookie.com/embed/${c.id}?autoplay=${autoplay ? 1 : 0}&mute=1&start=${c.start}&end=${c.end}&controls=0&disablekb=1&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3&cc_load_policy=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`;
    const clipOf = [clips[0], clips[1 % clips.length]];
    const players = [0, 1].map((n) => {
      const f = document.createElement("iframe");
      f.src = url(clipOf[n], n === 0);
      f.title = "Batallas de la SWP 2025";
      f.allow = "autoplay; encrypted-media";
      f.tabIndex = -1;
      f.onload = () => f.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: n + 1, channel: "widget" }), "*");
      return f;
    });
    let active = 0; // reproductor visible
    let shown = false; // el activo ya se ve
    let starting = false; // el de reserva ya arrancó
    let next = 2 % clips.length; // próximo corte que se dejará preparado
    let heard = false; // llegó algún mensaje de YouTube (si no, un bloqueador los corta)

    let z = 1;
    const timers: number[] = [];
    const show = (n: number) => {
      const f = players[n];
      f.style.zIndex = String(++z); // el que entra va encima del que sale
      f.setAttribute("data-ready", "");
      // Subtítulos: algunos vídeos los fuerzan aunque cc_load_policy=0; se descarga el módulo.
      send(f, "unloadModule", ["captions"]);
      send(f, "unloadModule", ["cc"]);
      if (sound) send(f, "unMute");
      if (n !== active) {
        // Relevo: el anterior se calla ya, pero solo se oculta cuando el nuevo lo tapa del todo,
        // y prepara el corte siguiente cuando ya no se ve (si no, se vería la carátula de YouTube).
        const old = players[active];
        const c = clips[next];
        send(old, "mute");
        timers.push(
          window.setTimeout(() => old.removeAttribute("data-ready"), 500),
          window.setTimeout(() => send(old, "cueVideoById", [{ videoId: c.id, startSeconds: c.start, endSeconds: c.end }]), 1000),
        );
        clipOf[active] = c;
        next = (next + 1) % clips.length;
        active = n;
        starting = false;
      }
      shown = true;
    };

    const onMessage = (e: MessageEvent) => {
      const n = players.findIndex((f) => f.contentWindow === e.source);
      const m = n < 0 ? null : ytMessage(e);
      if (!m) return;
      heard = true;
      const info = (m.info && typeof m.info === "object" ? m.info : {}) as { playerState?: number; currentTime?: number };
      const state = m.event === "onStateChange" ? m.info : info.playerState;
      const t = info.currentTime;
      const c = clipOf[n];

      if (n === active) {
        if (!shown && t !== undefined && t >= c.start + SHOW_AFTER) show(n);
        if (!shown && state === 2) send(players[n], "playVideo"); // pausado por el navegador antes de verse: que siga
        const ending = state === 0 || m.event === "onError" || (t !== undefined && t >= c.end - LEAD);
        // Sin reproducir (pausado, terminado, sin arrancar o en espera), YouTube pinta su botón de play/pausa encima:
        // se oculta, y si el navegador lo pausó se le pide seguir; vuelve a verse cuando reproduce de nuevo.
        if (shown && (state === -1 || state === 0 || state === 2 || state === 5)) {
          players[n].removeAttribute("data-ready");
          if (state === 2) send(players[n], "playVideo");
        } else if (shown && state === 1 && !players[n].hasAttribute("data-ready")) {
          // Al reanudar, YouTube pinta un ícono grande de play/pausa en el centro que se desvanece: se espera a que acabe.
          const f = players[n];
          timers.push(window.setTimeout(() => f === players[active] && f.setAttribute("data-ready", ""), 1200));
        }
        if (shown && ending && !starting) {
          starting = true;
          send(players[1 - active], "playVideo");
        }
      } else if (starting && t !== undefined && t >= c.start + SHOW_AFTER) {
        show(n);
      }
    };

    // Si un bloqueador (p. ej. el de Opera) corta los mensajes de YouTube, el vídeo nunca avisaría que arrancó:
    // tras unos segundos con el iframe cargado se muestra igual. Si sí hay mensajes, solo se muestra reproduciendo.
    const append = () => {
      box.append(...players);
      players[0].addEventListener("load", () => timers.push(window.setTimeout(() => !shown && !heard && show(0), 5000)), { once: true });
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        append();
      },
      { rootMargin: "100% 0px" },
    );
    window.addEventListener("message", onMessage);
    if (lazy) io.observe(box);
    else append();
    return () => {
      io.disconnect();
      window.removeEventListener("message", onMessage);
      timers.forEach(clearTimeout);
      players.forEach((f) => f.remove());
    };
  }, [clips, lazy, sound]);

  return <div ref={ref} aria-hidden className={`bg-videos absolute inset-0 overflow-hidden ${className}`} />;
}

/** Botón que abre un vídeo en la ventana negra (<VideoDialog />). */
export function VideoButton({ id, title, className, children }: Video & { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" data-video={id} data-title={title} className={className}>
      {children}
    </button>
  );
}

/** Miniatura con play. El reproductor de YouTube solo se carga al abrir la ventana. */
export function YouTubeFacade({
  id,
  title,
  thumbId = id,
  large = false,
  className = "",
}: Video & { thumbId?: string; large?: boolean; className?: string }) {
  return (
    <VideoButton id={id} title={title} className={`group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-2xl bg-black text-left ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- miniatura remota de YouTube */}
      <img
        src={thumb(thumbId, large)}
        alt=""
        loading="lazy"
        className="size-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
      />
      <span aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_40%,rgb(20_3_6/0.9))]" />
      <span
        aria-hidden
        className={`absolute top-1/2 left-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#fd0331] text-white shadow-[0_10px_30px_-8px_rgb(253_3_49/0.9)] transition-transform duration-300 group-hover:scale-110 ${large ? "size-20" : "size-12"}`}
      >
        <Play className={`fill-current ${large ? "size-8" : "size-5"} translate-x-0.5`} />
      </span>
      <span className={`absolute inset-x-0 bottom-0 p-4 font-semibold ${large ? "text-lg sm:text-2xl" : "text-sm"}`}>
        <span className="sr-only">Reproducir: </span>
        {title}
      </span>
    </VideoButton>
  );
}

/**
 * Ventana única para todos los vídeos: fondo negro y el vídeo al centro.
 * Si YouTube no deja incrustarlo (el aftermovie tiene música con derechos), lo dice y enlaza a YouTube.
 */
export const REEL = "reel"; // id del montaje "Lo mejor de la SWP 2025"

export function VideoDialog({ reel }: { reel: Clip[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [video, setVideo] = useState<Video | null>(null);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const b = (e.target as Element).closest<HTMLElement>("[data-video]");
      if (!b?.dataset.video) return;
      setBlocked(false);
      setVideo({ id: b.dataset.video, title: b.dataset.title ?? "" });
      ref.current?.showModal();
    };
    // Errores del reproductor (API de iframe de YouTube): 101/150 = el dueño no permite incrustarlo aquí.
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow) return; // ignora los vídeos de fondo
      if (ytMessage(e)?.event === "onError") setBlocked(true);
    };
    document.addEventListener("click", onClick);
    window.addEventListener("message", onMessage);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("message", onMessage);
    };
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-label={video?.title ?? "Vídeo"}
      onClose={() => setVideo(null)}
      onClick={(e) => e.target === ref.current && close()}
      className="video-dialog m-auto w-[min(92vw,calc(80svh*16/9),1200px)] overflow-visible bg-transparent p-0 text-white backdrop:bg-black"
    >
      {video && (
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-[0_0_120px_-20px_rgb(253_3_49/0.55)]">
          {video.id === REEL ? (
            <BackgroundVideos clips={reel} sound />
          ) : blocked ? (
            <div className="absolute inset-0 grid place-items-center p-6 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element -- miniatura remota de YouTube */}
              <img src={thumb(video.id, true)} alt="" className="absolute inset-0 size-full object-cover opacity-35" />
              <div className="relative max-w-md">
                <p className="text-lg font-bold sm:text-xl">{video.title}</p>
                <p className="mt-2 text-sm text-white/80">Por los derechos de la música, YouTube solo permite verlo en su web.</p>
                <a
                  href={watch(video.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#fd0331] px-7 py-3 text-sm font-bold uppercase tracking-wider hover:bg-[#ff2a4f]"
                >
                  Ver en YouTube <ArrowUpRight aria-hidden className="size-4" />
                </a>
              </div>
            </div>
          ) : (
            <iframe
              ref={frame}
              src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              // Pide a YouTube que avise de sus eventos, incluido el error de "no se puede incrustar".
              onLoad={(e) => e.currentTarget.contentWindow?.postMessage(JSON.stringify({ event: "listening", id: 1, channel: "widget" }), "*")}
              className="absolute inset-0 size-full"
            />
          )}
        </div>
      )}
      <button
        type="button"
        onClick={close}
        aria-label="Cerrar vídeo"
        className="absolute -top-12 right-0 grid size-10 cursor-pointer place-items-center rounded-full bg-white/10 hover:bg-white/20"
      >
        <X aria-hidden className="size-5" />
      </button>
    </dialog>
  );
}

/**
 * Cortes de baile propios (MP4 en /public, sin YouTube: nunca aparecen sus botones ni subtítulos, y los bloqueadores
 * no los cortan). Dos <video> se turnan con un fundido: el siguiente se carga mientras suena el actual.
 * Con "reducir movimiento" o ahorro de datos no se carga: queda la foto de la portada.
 */
export function LocalClips({ srcs, className = "" }: { srcs: string[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!box || !srcs.length || saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const FADE = 0.4; // segundos antes del final en que entra el siguiente
    // Móvil (pantalla estrecha): versión de 1280 px, más ligera para datos; el resto, la HD de 1920 px (en hd/).
    const hd = innerWidth >= 768;
    const srcOf = (k: number) => (hd ? srcs[k].replace(/\/([^/]+)$/, "/hd/$1") : srcs[k]);
    let i = Math.floor(Math.random() * srcs.length); // cada visita empieza en un corte distinto
    const vids = [0, 1].map(() => {
      const v = document.createElement("video");
      v.muted = true;
      v.playsInline = true;
      v.preload = "auto";
      v.setAttribute("aria-hidden", "true");
      return v;
    });
    let cur = 0;
    vids[0].src = srcOf(i);
    vids[1].src = srcOf((i + 1) % srcs.length);

    const start = (n: number) => {
      const v = vids[n];
      v.currentTime = 0;
      v.play().then(
        () => v.setAttribute("data-ready", ""),
        () => {}, // autoplay bloqueado: queda la foto
      );
    };
    const onTime = (n: number) => () => {
      const v = vids[n];
      if (n !== cur || !v.duration || (!v.ended && v.duration - v.currentTime > FADE)) return;
      // Relevo: entra el siguiente encima y el anterior, ya tapado, carga el que va después.
      cur = 1 - n;
      vids[cur].style.zIndex = String(Number(v.style.zIndex || 0) + 1);
      start(cur);
      i = (i + 1) % srcs.length;
      window.setTimeout(() => {
        v.removeAttribute("data-ready");
        v.pause();
        v.src = srcOf((i + 1) % srcs.length);
      }, 600);
    };
    const handlers = vids.map((v, n) => {
      const h = onTime(n);
      v.addEventListener("timeupdate", h);
      v.addEventListener("ended", h); // por si timeupdate no llegó a tiempo
      return h;
    });
    box.append(...vids);
    start(0);
    return () => {
      vids.forEach((v, n) => {
        v.removeEventListener("timeupdate", handlers[n]);
        v.removeEventListener("ended", handlers[n]);
        v.pause();
        v.remove();
      });
    };
  }, [srcs]);

  return <div ref={ref} aria-hidden className={`bg-videos absolute inset-0 overflow-hidden ${className}`} />;
}
