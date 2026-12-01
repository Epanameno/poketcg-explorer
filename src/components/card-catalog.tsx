"use client";

import { useEffect, useState, type FormEvent } from "react";
import CardGrid from "@/components/card-grid";
import CardSkeletons from "@/components/card-skeletons";
import type { PokemonCard } from "@/lib/pokemon";

type CardsResponse = {
  cards: PokemonCard[];
  hasNextPage: boolean;
};

const TYPES = [
  "Colorless",
  "Darkness",
  "Dragon",
  "Fairy",
  "Fighting",
  "Fire",
  "Grass",
  "Lightning",
  "Metal",
  "Psychic",
  "Water",
];

export default function CardCatalog() {
  const [cards, setCards] = useState<PokemonCard[]>([]);
  const [hasNextPage, setHasNextPage] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [page, setPage] = useState(1);
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCards() {
      try {
        setIsLoading(true);
        setError("");
        const params = new URLSearchParams({ page: String(page) });
        if (search) params.set("name", search);
        if (type) params.set("type", type);

        const response = await fetch(`/api/cards?${params.toString()}`, {
          signal: controller.signal,
        });
        const result = (await response.json()) as
          | CardsResponse
          | { error: string };

        if ("error" in result) throw new Error(result.error);
        if (!response.ok) throw new Error("No se pudieron cargar las cartas.");

        setCards(result.cards);
        setHasNextPage(result.hasNextPage);
      } catch (loadError) {
        if (loadError instanceof Error && loadError.name === "AbortError") return;
        setError(
          loadError instanceof Error
            ? loadError.message
            : "No se pudieron cargar las cartas.",
        );
        setCards([]);
        setHasNextPage(false);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    void loadCards();
    return () => controller.abort();
  }, [attempt, page, search, type]);

  function applyFilters(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  }

  function changeType(nextType: string) {
    setType(nextType);
    setPage(1);
  }

  return (
    <>
      <div className="catalog-controls">
        <form className="search-form" onSubmit={applyFilters} role="search">
          <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
            <circle
              cx="8.8"
              cy="8.8"
              r="5.8"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="m13 13 4 4"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="1.6"
            />
          </svg>
          <input
            aria-label="Buscar cartas por nombre"
            maxLength={60}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Busca un Pokémon..."
            value={searchInput}
          />
          <button aria-label="Buscar" type="submit">
            <svg aria-hidden="true" fill="none" viewBox="0 0 20 20">
              <path
                d="M4 10h12m-5-5 5 5-5 5"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
              />
            </svg>
          </button>
        </form>

        <label className="sr-only" htmlFor="type-filter">
          Filtrar por tipo
        </label>
        <select
          className="filter-select"
          id="type-filter"
          onChange={(event) => changeType(event.target.value)}
          value={type}
        >
          <option value="">Todos los tipos</option>
          {TYPES.map((pokemonType) => (
            <option key={pokemonType} value={pokemonType}>
              {pokemonType}
            </option>
          ))}
        </select>

        {(search || type) && (
          <button
            className="button-secondary"
            onClick={() => {
              setSearchInput("");
              setSearch("");
              changeType("");
            }}
            type="button"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      <div aria-live="polite" className="catalog-status">
        {!isLoading && !error && (
          <>
            {cards.length} cartas en esta página
            {search ? ` para “${search}”` : ""}
          </>
        )}
      </div>

      {isLoading ? (
        <CardSkeletons />
      ) : error ? (
        <div className="error-state" role="alert">
          <div>
            <div aria-hidden="true" className="error-state-icon">
              ◌
            </div>
            <h3>No pudimos cargar las cartas</h3>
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
      ) : cards.length ? (
        <>
          <CardGrid cards={cards} />
          <nav aria-label="Paginación" className="pagination">
            <button
              disabled={page === 1}
              onClick={() => setPage((current) => current - 1)}
              type="button"
            >
              ← Anterior
            </button>
            <span>Página {page}</span>
            <button
              disabled={!hasNextPage}
              onClick={() => setPage((current) => current + 1)}
              type="button"
            >
              Siguiente →
            </button>
          </nav>
        </>
      ) : (
        <div className="empty-state">
          <div>
            <div aria-hidden="true" className="empty-state-icon">
              🔎
            </div>
            <h3>No encontramos cartas</h3>
            <p>Prueba otro nombre o cambia los filtros de búsqueda.</p>
          </div>
        </div>
      )}
    </>
  );
}
