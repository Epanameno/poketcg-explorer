import Image from "next/image";
import Link from "next/link";
import type { PokemonCard } from "@/lib/pokemon";

type Props = {
  card: PokemonCard;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
};

export default function PokemonCardTile({
  card,
  isFavorite,
  onToggleFavorite,
}: Props) {
  return (
    <article className="pokemon-card">
      <div className="card-visual">
        <Link
          aria-label={`Ver detalles de ${card.name}`}
          className="card-art-link"
          href={`/cards/${encodeURIComponent(card.id)}`}
        >
          <Image
            alt={`Carta de Pokémon ${card.name}: ${card.set.name}`}
            height={342}
            src={card.images.small}
            unoptimized
            width={245}
          />
        </Link>
        <button
          aria-label={
            isFavorite
              ? `Quitar ${card.name} de favoritos`
              : `Añadir ${card.name} a favoritos`
          }
          aria-pressed={isFavorite}
          className={`favorite-button${isFavorite ? " is-favorite" : ""}`}
          onClick={() => onToggleFavorite(card.id)}
          type="button"
        >
          <svg
            aria-hidden="true"
            fill={isFavorite ? "currentColor" : "none"}
            viewBox="0 0 24 24"
          >
            <path
              d="M20.8 8.7c0 5.1-8.8 11-8.8 11s-8.8-5.9-8.8-11a4.7 4.7 0 0 1 8.8-2.2 4.7 4.7 0 0 1 8.8 2.2Z"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.8"
            />
          </svg>
        </button>
      </div>
      <div className="card-info">
        <div className="card-topline">
          <Link className="card-name" href={`/cards/${encodeURIComponent(card.id)}`}>
            {card.name}
          </Link>
          {card.hp ? <span className="card-hp">{card.hp} PS</span> : null}
        </div>
        <p className="card-set">
          {card.set.name === "Pokémon TCG"
            ? `${card.set.id.toUpperCase()} · Carta #${card.number ?? "—"}`
            : card.set.name}
        </p>
        <div className="card-tags">
          {card.types?.slice(0, 2).map((type) => (
            <span className="type-tag" key={type}>
              {type}
            </span>
          ))}
          {card.rarity ? <span className="rarity-tag">{card.rarity}</span> : null}
        </div>
      </div>
    </article>
  );
}
