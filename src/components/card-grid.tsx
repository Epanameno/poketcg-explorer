"use client";

import type { PokemonCard } from "@/lib/pokemon";
import PokemonCardTile from "@/components/pokemon-card-tile";
import { useFavorites } from "@/lib/use-favorites";

export default function CardGrid({ cards }: { cards: PokemonCard[] }) {
  const { favoriteIds, toggleFavorite } = useFavorites();

  return (
    <div className="card-grid">
      {cards.map((card) => (
        <PokemonCardTile
          card={card}
          isFavorite={favoriteIds.includes(card.id)}
          key={card.id}
          onToggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
}
