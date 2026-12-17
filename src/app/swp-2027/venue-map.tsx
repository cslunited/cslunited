"use client";

import { useEffect, useRef } from "react";
import "maplibre-gl/dist/maplibre-gl.css";

// Estilo oscuro gratuito, sin API key. Lo reteñimos con la paleta SWP al cargar.
const STYLE = "https://tiles.openfreemap.org/styles/dark";

const TINT: Record<string, Record<string, string>> = {
  background: { "background-color": "#140306" },
  water: { "fill-color": "#0a0103" },
  building: { "fill-color": "#24070c" },
  highway_minor: { "line-color": "#3b0a12" },
  highway_major_inner: { "line-color": "#8f0a1f" },
  highway_major_casing: { "line-color": "#2a0509" },
  highway_motorway_inner: { "line-color": "#fd0331" },
  highway_motorway_casing: { "line-color": "#5a0814" },
};

export function VenueMap({ lng, lat, label }: { lng: number; lat: number; label: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let map: import("maplibre-gl").Map | undefined;
    let cancelled = false;

    // El mapa (≈250 KB) solo se descarga cuando el pie entra en pantalla.
    const io = new IntersectionObserver(async ([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const { Map, Marker } = await import("maplibre-gl");
      if (cancelled) return;
      map = new Map({
        container: el,
        style: STYLE,
        center: [lng, lat],
        zoom: 11.5,
        attributionControl: { compact: true },
        cooperativeGestures: true,
      });
      map.on("style.load", () => {
        for (const [layer, paint] of Object.entries(TINT)) {
          if (!map?.getLayer(layer)) continue;
          for (const [prop, value] of Object.entries(paint)) map.setPaintProperty(layer, prop as never, value);
        }
      });
      const pin = document.createElement("div");
      pin.className = "map-pin";
      pin.setAttribute("aria-label", label);
      new Marker({ element: pin }).setLngLat([lng, lat]).addTo(map);
    }, { rootMargin: "200px" });
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      map?.remove();
    };
  }, [lng, lat, label]);

  return <div ref={ref} role="region" aria-label={`Mapa: ${label}`} className="h-56 w-full overflow-hidden rounded-xl border border-white/15 bg-[#140306]" />;
}
