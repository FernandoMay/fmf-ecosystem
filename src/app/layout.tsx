import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FMF Ecosystem",
  description: "447 proyectos — Fernando May",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="bg-zinc-950 text-zinc-100 min-h-screen">{children}</body>
    </html>
  );
}
