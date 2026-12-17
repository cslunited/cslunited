import type { Metadata } from "next";
import { Teaser, currentPhrase } from "../swp-2027/teaser";

// Suspense sin nombrar el evento: aquí vive hasta el reencuentro; luego src/proxy.ts lleva a /swp-2027.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  return { title: `${currentPhrase()}…`, description: "The time is coming." };
}

export default function Portal() {
  return <Teaser />;
}
