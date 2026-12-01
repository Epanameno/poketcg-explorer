import type { Metadata } from "next";
import CardCatalog from "@/components/card-catalog";

export const metadata: Metadata = {
  title: "Explorar cartas",
  description: "Busca cartas Pokémon TCG por nombre y tipo.",
};

export default function CardsPage() {
  return (
    <section aria-labelledby="catalog-title" className="page-container">
      <div className="page-intro">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            El universo Pokémon TCG
          </div>
          <h1 className="page-title" id="catalog-title">
            Explora las cartas
          </h1>
          <p>
            Encuentra a tu Pokémon favorito entre cartas de diferentes
            expansiones e ilustradores.
          </p>
        </div>
        <span className="collection-meta">Actualizado desde Pokémon TCG API</span>
      </div>
      <CardCatalog />
    </section>
  );
}
