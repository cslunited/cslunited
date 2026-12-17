import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-display", weight: ["800", "900"], subsets: ["latin"] });
const poppins = Poppins({ variable: "--font-body", weight: ["400", "500", "600", "700"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "CSL United",
  description: "Comunidad Cutting Shapes / Shuffle de Lima, Perú.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${montserrat.variable} ${poppins.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#140306] font-[family-name:var(--font-body)] text-white">
        {children}
      </body>
    </html>
  );
}
