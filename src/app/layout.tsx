import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PokeTCG Explorer | Descubre tu próxima carta",
    template: "%s | PokeTCG Explorer",
  },
  description:
    "Explora cartas de Pokémon TCG, descubre nuevas ilustraciones y guarda tus favoritas en tu colección.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>
        <SiteHeader />
        <main className="site-main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
