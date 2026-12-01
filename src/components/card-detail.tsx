"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useFavorites } from "@/lib/use-favorites";
import type { PokemonCard } from "@/lib/pokemon";

export default function CardDetail({ id }: { id: string }) {
  const [card, setCard] = useState<PokemonCard | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [attempt, setAttempt] = useState(0);
  const { favoriteIds, isReady, toggleFavorite } = useFavorites();
  const isFavorite = favoriteIds.includes(id);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCard() {
      try {
        setIsLoading(true);
        setError("");
        const response = await fetch(`/api/cards/${encodeURIComponent(id)}`, {
          signal: controller.signal,
        });
        const result = (await response.json()) as
          | PokemonCard
          | { error: string };

        if ("error" in result) throw new Error(result.error);
        if (!response.ok) throw new Error("No se pudo cargar esta carta.");

        setCard(result);
      } catch (loadError) {
        if (loadError instanceof Error && loadError.name === "AbortError") return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "No se pudo cargar esta carta.",
        );
        setCard(null);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    void loadCard();
    return () => controller.abort();
  }, [attempt, id]);

  if (isLoading) {
    return (
      <div className="loading-page" role="status">
        <div>
          <div className="spinner" />
          Cargando carta...
        </div>
      </div>
    );
  }

  if (error || !card) {
    return (
      <div className="error-state" role="alert">
        <div>
          <div aria-hidden="true" className="error-state-icon">
            ◌
          </div>
          <h3>No pudimos abrir esta carta</h3>
          <p>{error || "No encontramos esa carta en la colección."}</p>
          <div className="hero-actions" style={{ justifyContent: "center" }}>
            <button
              className="button-secondary"
              onClick={() => setAttempt((current) => current + 1)}
              type="button"
            >
              Intentar de nuevo
            </button>
            <Link className="button-primary" href="/cards">
              Volver al catálogo
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <Link className="back-link" href="/cards">
        <span aria-hidden="true">←</span> Volver a explorar
      </Link>
      <div className="detail-layout">
        <div className="detail-art">
          <Image
            alt={`Carta de Pokémon ${card.name}: ${card.set.name}`}
            height={478}
            priority
            src={card.images.large}
            unoptimized
            width={342}
          />
        </div>

        <div className="detail-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            {card.set.name}
          </div>
          <h1>{card.name}</h1>
          <p>
            {[card.supertype, card.subtypes?.join(" · ")]
              .filter(Boolean)
              .join(" · ") || "Carta Pokémon"}
            {card.number ? ` · ${card.number}` : ""}
          </p>

          <div className="detail-stats">
            <div className="detail-stat">
              <span>Expansión</span>
              <strong>{card.set.name}</strong>
            </div>
            <div className="detail-stat">
              <span>Puntos de salud</span>
              <strong>{card.hp ? `${card.hp} PS` : "—"}</strong>
            </div>
            <div className="detail-stat">
              <span>Tipo</span>
              <strong>{card.types?.join(", ") || "—"}</strong>
            </div>
            <div className="detail-stat">
              <span>Rareza</span>
              <strong>{card.rarity || "No especificada"}</strong>
            </div>
          </div>

          <button
            aria-pressed={isFavorite}
            className={isFavorite ? "button-secondary" : "button-primary"}
            disabled={!isReady}
            onClick={() => toggleFavorite(card.id)}
            type="button"
          >
            <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
            {isFavorite ? "Guardada en favoritos" : "Añadir a favoritos"}
          </button>

          {card.attacks?.length ? (
            <>
              <h2 className="detail-section-title">Ataques</h2>
              <div className="attack-list">
                {card.attacks.map((attack, index) => (
                  <article
                    className="attack-item"
                    key={`${attack.name}-${index}`}
                  >
                    <div className="attack-heading">
                      <span>{attack.name}</span>
                      <span className="attack-cost">
                        {attack.cost.join(" · ")}
                        {attack.damage ? ` · ${attack.damage}` : ""}
                      </span>
                    </div>
                    {attack.text ? (
                      <p className="attack-text">{attack.text}</p>
                    ) : null}
                  </article>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </div>
    </>
  );
}
