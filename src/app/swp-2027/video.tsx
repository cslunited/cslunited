"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Play, X } from "lucide-react";

type Video = { id: string; title: string };

const thumb = (id: string, hi = false) => `https://i.ytimg.com/vi/${id}/${hi ? "maxresdefault" : "hqdefault"}.jpg`;
const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/**
 * Batallas en bucle, mudas y sin controles, de fondo en la portada.
 * No se cargan con "reducir movimiento" ni con ahorro de datos: entonces queda solo el fondo rojo.
 */
export function BackgroundVideos({ ids }: { ids: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (!box || saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [first, ...rest] = ids;
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${first}?autoplay=1&mute=1&loop=1&playlist=${[first, ...rest].join(",")}&controls=0&disablekb=1&modestbranding=1&playsinline=1&rel=0&iv_load_policy=3`;
    f.title = "Batallas de la SWP 2025 (fondo decorativo)";
    f.allow = "autoplay; encrypted-media";
    f.tabIndex = -1;
    // Aparece cuando el vídeo ya arrancó, no con la pantalla negra de carga de YouTube.
    let t = 0;
    f.onload = () => (t = window.setTimeout(() => f.setAttribute("data-ready", ""), 1500));
    box.append(f);
    return () => {
      clearTimeout(t);
      f.remove();
    };
  }, [ids]);

  return <div ref={ref} aria-hidden className="bg-videos absolute inset-0 -z-20 overflow-hidden opacity-60" />;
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
export function YouTubeFacade({ id, title, large = false, className = "" }: Video & { large?: boolean; className?: string }) {
  return (
    <VideoButton id={id} title={title} className={`group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-2xl bg-black text-left ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- miniatura remota de YouTube */}
      <img
        src={thumb(id, large)}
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
export function VideoDialog() {
  const ref = useRef<HTMLDialogElement>(null);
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
      if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin) || typeof e.data !== "string") return;
      try {
        if (JSON.parse(e.data).event === "onError") setBlocked(true);
      } catch {}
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
          {blocked ? (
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
