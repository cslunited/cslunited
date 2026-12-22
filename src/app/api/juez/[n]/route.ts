import sharp from "sharp";
import { driveJudges } from "@/app/swp-2027/judges";

export const revalidate = 300;

/**
 * Silueta negra del póster de un juez aún sin revelar: de la imagen del Drive solo se queda la forma (el canal alfa),
 * así la foto real no llega al navegador antes de su fecha. Sin PNG recortado (sin transparencia) usa la genérica.
 */
export async function GET(request: Request, ctx: { params: Promise<{ n: string }> }) {
  const n = Number((await ctx.params).n);
  const generic = new URL(`/sites/cslunited/jueces/incognito-${n}.png`, request.url);
  if (!(n >= 1 && n <= 4)) return new Response(null, { status: 404 });

  const d = (await driveJudges()).get(n - 1);
  if (!d) return Response.redirect(generic, 307);
  try {
    // El archivo original (lh3 puede convertirlo a JPG y perder la transparencia).
    const res = await fetch(`https://drive.google.com/uc?export=download&id=${d.id}`, { next: { revalidate: 3600 } });
    if (!res.ok) return Response.redirect(generic, 307);
    const img = sharp(Buffer.from(await res.arrayBuffer()));
    const { hasAlpha } = await img.metadata();
    if (!hasAlpha) return Response.redirect(generic, 307);
    const { data, info } = await img.extractChannel("alpha").raw().toBuffer({ resolveWithObject: true });
    const png = await sharp({ create: { width: info.width, height: info.height, channels: 3, background: "#000" } })
      .joinChannel(data, { raw: { width: info.width, height: info.height, channels: 1 } })
      .trim()
      .png()
      .toBuffer();
    return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png", "Cache-Control": "public, max-age=300" } });
  } catch {
    return Response.redirect(generic, 307);
  }
}
