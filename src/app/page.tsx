import { redirect } from "next/navigation";

// La web completa de CSL United aún no existe; por ahora la raíz lleva al evento.
export default function Home() {
  redirect("/swp-2027");
}
