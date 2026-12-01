import type { Metadata } from "next";
import FavoritesCollection from "@/components/favorites-collection";

export const metadata: Metadata = {
  title: "Mis favoritos",
  description: "Tu colección personal de cartas Pokémon TCG favoritas.",
};

export default function FavoritesPage() {
  return (
    <section aria-labelledby="favorites-title" className="page-container">
      <div className="page-intro">
        <div>
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Tu espacio personal
          </div>
          <h1 className="page-title" id="favorites-title">
            Mis favoritos
          </h1>
          <p>Las cartas que te gustan, reunidas en un mismo lugar.</p>
        </div>
      </div>
      <div className="favorites-content">
        <FavoritesCollection />
      </div>
    </section>
  );
}
