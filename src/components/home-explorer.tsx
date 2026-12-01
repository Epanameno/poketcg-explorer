"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import CardGrid from "@/components/card-grid";
import CardSkeletons from "@/components/card-skeletons";
import type { PokemonCard } from "@/lib/pokemon";

type CardsResponse = {
  cards: PokemonCard[];
  hasNextPage: boolean;
};

const FEATURED_IDS = ["basep-1", "base4-1", "pl4-1", "bw1-1"];

export default function HomeExplorer() {
  const [cards, setCards] = useState<PokemonCard[]>([]);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCards() {
      try {
        setIsLoading(true);
        setError("");
        const response = await fetch(
          `/api/cards?ids=${FEATURED_IDS.join(",")}`,
          {
          signal: controller.signal,
          },
        );
        const result = (await response.json()) as
          | CardsResponse
          | { error: string };

        if ("error" in result) throw new Error(result.error);
        if (!response.ok) throw new Error("No se pudieron cargar las cartas.");

        const featured = new Map(
          result.cards.map((card) => [card.id, card] as const),
        );
        const ordered = FEATURED_IDS.map((id) => featured.get(id)).filter(
          (card): card is PokemonCard => card !== undefined,
        );
        const remaining = result.cards.filter(
          (card) => !FEATURED_IDS.includes(card.id),
        );
        setCards([...ordered, ...remaining].slice(0, 4));
      } catch (loadError) {
        if (loadError instanceof Error && loadError.name === "AbortError") return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "No se pudieron cargar las cartas.",
        );
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    void loadCards();
    return () => controller.abort();
  }, []);

  return (
    <div className="home-page">
      <section aria-labelledby="hero-title" className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            Tu próxima carta favorita te espera
          </div>
          <h1 id="hero-title">
            Descubre el mundo de <span>Pokémon TCG</span>
          </h1>
          <p>
            Explora miles de cartas, encuentra ilustraciones increíbles y arma
            una colección que se sienta muy tuya.
          </p>
          <div className="hero-actions">
            <Link className="button-primary" href="/cards">
              Explorar cartas <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button-secondary" href="/favorites">
              Ver favoritos <span aria-hidden="true">♡</span>
            </Link>
          </div>
          <div className="hero-note">
            <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
              <path
                d="m5 10 3.2 3.2L15.5 6"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
              />
              <circle
                cx="10"
                cy="10"
                r="8"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            Cartas de todas las expansiones en un solo lugar
          </div>
        </div>

        <div aria-hidden="true" className="hero-art">
          <div className="hero-glow" />
          <div className="hero-card hero-card-left">
            <Image
              alt=""
              height={342}
              src="https://assets.tcgdex.net/en/base/base4/1/low.png"
              unoptimized
              width={245}
            />
          </div>
          <div className="hero-card hero-card-main">
            <Image
              alt=""
              height={342}
              src="https://assets.tcgdex.net/en/base/basep/1/low.png"
              unoptimized
              width={245}
            />
          </div>
          <div className="hero-card hero-card-right">
            <Image
              alt=""
              height={342}
              src="https://assets.tcgdex.net/en/pl/pl4/1/low.png"
              unoptimized
              width={245}
            />
          </div>
          <div className="float-label float-label-top">
            <span className="float-icon">✨</span>
            <span>
              Ilustraciones <strong>únicas</strong>
            </span>
          </div>
          <div className="float-label float-label-bottom">
            <span className="float-icon">💛</span>
            <span>
              Tu colección, <strong>a tu manera</strong>
            </span>
          </div>
        </div>
      </section>

      <section aria-labelledby="featured-title">
        <div className="section-heading">
          <div>
            <h2 id="featured-title">Un vistazo a la colección</h2>
            <p>Cartas para descubrir, recordar y guardar.</p>
          </div>
          <Link className="text-link" href="/cards">
            Ver todas <span aria-hidden="true">→</span>
          </Link>
        </div>

        {isLoading ? (
          <CardSkeletons count={4} />
        ) : error ? (
          <div className="error-state" role="alert">
            <div>
              <div aria-hidden="true" className="error-state-icon">
                ◌
              </div>
              <h3>No pudimos cargar las cartas</h3>
              <p>{error}</p>
              <Link className="button-secondary" href="/cards">
                Ir al explorador
              </Link>
            </div>
          </div>
        ) : cards.length ? (
          <CardGrid cards={cards} />
        ) : (
          <div className="empty-state">
            <div>
              <h3>No hay cartas para mostrar</h3>
              <p>Prueba el explorador para descubrir otras cartas.</p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
