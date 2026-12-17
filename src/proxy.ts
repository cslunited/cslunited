import { NextResponse, type NextRequest } from "next/server";

// Hasta el reencuentro el suspense no nombra el evento: vive en /portal. Desde entonces la dirección es /swp-2027.
// Misma fecha que REUNION en src/app/swp-2027/teaser.tsx (el proxy no debe importar módulos de la app).
const REUNION = Date.parse("2026-12-27T00:00:00-05:00");

export function proxy(request: NextRequest) {
  const home = Date.now() >= REUNION ? "/swp-2027" : "/portal";
  if (request.nextUrl.pathname === home) return NextResponse.next();
  return NextResponse.redirect(new URL(home, request.url));
}

export const config = { matcher: ["/", "/portal", "/swp-2027"] };
