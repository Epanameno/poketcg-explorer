"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import CardGrid from "@/components/card-grid";
import CardSkeletons from "@/components/card-skeletons";
import { useFavorites } from "@/lib/use-favorites";
import type { PokemonCard } from "@/lib/pokemon";

type CardsResponse = {
  cards: PokemonCard[];
  hasNextPage: boolean;
};

export default function FavoritesCollection() {
  const { favoriteIds, isReady } = useFavorites();
  const [cards, setCards] = useState<PokemonCard[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!isReady) return;
    const controller = new AbortController();

    async function loadFavorites() {
      if (!favoriteIds.length) {
        setCards([]);
        setError("");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError("");
        const ids = favoriteIds.slice(0, 100).join(",");
        const response = await fetch(
          `/api/cards?ids=${encodeURIComponent(ids)}`,
          { signal: controller.signal },
        );
        const result = (await response.json()) as
          | CardsResponse
          | { error: string };

        if ("error" in result) throw new Error(result.error);
        if (!response.ok) throw new Error("No se pudieron cargar tus favoritos.");

        const byId = new Map(result.cards.map((card) => [card.id, card]));
        setCards(
          favoriteIds
            .map((id) => byId.get(id))
            .filter((card): card is PokemonCard => card !== undefined),
        );
      } catch (loadError) {
        if (loadError instanceof Error && loadError.name === "AbortError") return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "No se pudieron cargar tus favoritos.",
        );
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    void loadFavorites();
    return () => controller.abort();
  }, [attempt, favoriteIds, isReady]);

  if (!isReady || isLoading) return <CardSkeletons />;

  if (error) {
    return (
      <div className="error-state" role="alert">
        <div>
          <div aria-hidden="true" className="error-state-icon">
            ◌
          </div>
          <h3>No pudimos cargar tus favoritos</h3>
          <p>{error}</p>
          <button
            className="button-secondary"
            onClick={() => setAttempt((current) => current + 1)}
            type="button"
          >
            Intentar de nuevo
          </button>
        </div>
      </div>
    );
  }

  if (!cards.length) {
    return (
      <div className="empty-state">
        <div>
          <div aria-hidden="true" className="empty-state-icon">
            💛
          </div>
          <h3>Tu colección empieza aquí</h3>
          <p>
            Guarda las cartas que te gusten y las encontrarás aquí cuando
            vuelvas.
          </p>
          <Link className="button-primary" href="/cards">
            Explorar cartas <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    );
  }

  return <CardGrid cards={cards} />;
}
