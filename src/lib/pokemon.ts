export type PokemonCard = {
  id: string;
  name: string;
  supertype?: string;
  subtypes?: string[];
  hp?: string;
  types?: string[];
  rarity?: string;
  number?: string;
  images: {
    small: string;
    large: string;
  };
  set: {
    id: string;
    name: string;
    series?: string;
    releaseDate?: string;
  };
  attacks?: {
    name: string;
    cost: string[];
    damage: string;
    text?: string;
  }[];
};

type CardBrief = {
  id: string;
  localId: string | number;
  name: string;
  image?: string | null;
};

export class PokemonApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "PokemonApiError";
  }
}

function getApiBaseUrl() {
  return (
    process.env.POKEMON_TCG_API_URL?.replace(/\/+$/, "") ??
    "https://api.tcgdex.net/v2/en"
  );
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object");
}

function isCardBrief(value: unknown): value is CardBrief {
  if (!isRecord(value)) return false;
  return (
    typeof value.id === "string" &&
    (typeof value.localId === "string" ||
      typeof value.localId === "number") &&
    typeof value.name === "string" &&
    (typeof value.image === "string" ||
      value.image === null ||
      value.image === undefined)
  );
}

function getCardImageUrls(image: unknown) {
  if (typeof image !== "string" || !image) {
    return {
      small: "/card-placeholder.svg",
      large: "/card-placeholder.svg",
    };
  }

  const imageBase = image.replace(/\/+$/, "");
  return {
    small: `${imageBase}/low.png`,
    large: `${imageBase}/high.png`,
  };
}

function mapBriefToCard(card: CardBrief): PokemonCard {
  const separator = card.id.lastIndexOf("-");
  const setId = separator > 0 ? card.id.slice(0, separator) : card.id;

  return {
    id: card.id,
    name: card.name,
    number: String(card.localId),
    images: getCardImageUrls(card.image),
    set: {
      id: setId,
      name: "Pokémon TCG",
    },
  };
}

async function requestPokemonApi(url: URL): Promise<unknown> {
  const response = await fetch(url, {
    headers: { Accept: "application/json" },
    next: { revalidate: 300 },
  });

  if (!response.ok) {
    if (response.status === 404) {
      throw new PokemonApiError("No encontramos esa carta.", 404);
    }

    if (response.status === 429) {
      throw new PokemonApiError(
        "La API está recibiendo muchas solicitudes. Inténtalo de nuevo en un momento.",
        503,
      );
    }

    throw new PokemonApiError(
      "No se pudieron cargar las cartas desde la API de Pokémon TCG.",
      502,
    );
  }

  return response.json();
}

export async function getPokemonCards({
  name,
  type,
  page,
  ids = [],
}: {
  name: string;
  type: string;
  page: number;
  ids?: string[];
}) {
  const url = new URL(`${getApiBaseUrl()}/cards`);

  if (name) {
    const safeName = name
      .replace(/[^\p{L}\p{M}\d' -]/gu, " ")
      .trim()
      .replace(/\s+/g, " ");
    if (safeName) url.searchParams.set("name", safeName);
  }
  if (type) url.searchParams.set("types", type);
  if (ids.length) url.searchParams.set("id", `eq:${ids.join("|")}`);
  url.searchParams.set("image", "notnull:");

  const pageSize = ids.length ? ids.length : 13;
  url.searchParams.set("pagination:page", String(page));
  url.searchParams.set("pagination:itemsPerPage", String(pageSize));

  const result = await requestPokemonApi(url);

  if (!Array.isArray(result) || !result.every(isCardBrief)) {
    throw new PokemonApiError("La API devolvió datos de cartas inválidos.", 502);
  }

  return {
    cards: result.slice(0, ids.length ? ids.length : 12).map(mapBriefToCard),
    hasNextPage: ids.length ? false : result.length > 12,
  };
}

export async function getPokemonCard(id: string) {
  const url = new URL(`${getApiBaseUrl()}/cards/${encodeURIComponent(id)}`);
  const result = await requestPokemonApi(url);

  if (!isRecord(result)) {
    throw new PokemonApiError("La API devolvió una respuesta inválida.", 502);
  }

  const set = result.set;
  if (
    typeof result.id !== "string" ||
    typeof result.name !== "string" ||
    !isRecord(set) ||
    typeof set.id !== "string" ||
    typeof set.name !== "string"
  ) {
    throw new PokemonApiError("La API devolvió datos de carta inválidos.", 502);
  }

  const attacks = Array.isArray(result.attacks)
    ? result.attacks.flatMap((attack) => {
        if (!isRecord(attack) || typeof attack.name !== "string") return [];
        return [
          {
            name: attack.name,
            cost: Array.isArray(attack.cost)
              ? attack.cost.filter(
                  (cost): cost is string => typeof cost === "string",
                )
              : [],
            damage:
              typeof attack.damage === "string" ||
              typeof attack.damage === "number"
                ? String(attack.damage)
                : "",
            text:
              typeof attack.effect === "string" ? attack.effect : undefined,
          },
        ];
      })
    : [];

  return {
    id: result.id,
    name: result.name,
    number: typeof result.localId === "string" ? result.localId : undefined,
    supertype: typeof result.category === "string" ? result.category : undefined,
    subtypes: typeof result.stage === "string" ? [result.stage] : undefined,
    hp:
      typeof result.hp === "string" || typeof result.hp === "number"
        ? String(result.hp)
        : undefined,
    types: Array.isArray(result.types)
      ? result.types.filter((type): type is string => typeof type === "string")
      : undefined,
    rarity: typeof result.rarity === "string" ? result.rarity : undefined,
    images: getCardImageUrls(result.image),
    set: {
      id: set.id,
      name: set.name,
    },
    attacks,
  } satisfies PokemonCard;
}
