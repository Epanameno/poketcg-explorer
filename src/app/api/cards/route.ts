import { NextResponse } from "next/server";
import { getPokemonCards, PokemonApiError } from "@/lib/pokemon";

const TYPES = new Set([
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
]);

export async function GET(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const rawPage = Number(searchParams.get("page") ?? "1");
  const rawName = searchParams.get("name")?.trim() ?? "";
  const rawType = searchParams.get("type") ?? "";

  if (!Number.isInteger(rawPage) || rawPage < 1 || rawPage > 1000) {
    return NextResponse.json(
      { error: "El número de página no es válido." },
      { status: 400 },
    );
  }

  if (rawName.length > 60) {
    return NextResponse.json(
      { error: "La búsqueda no puede superar los 60 caracteres." },
      { status: 400 },
    );
  }

  const idsParam = searchParams.get("ids");
  const rawIds = idsParam ? idsParam.split(",") : [];
  if (
    (idsParam !== null && !idsParam.trim()) ||
    rawIds.length > 100 ||
    rawIds.some((id) => !/^[a-zA-Z0-9.%!?'-]+$/.test(id))
  ) {
    return NextResponse.json(
      { error: "La lista de cartas favoritas no es válida." },
      { status: 400 },
    );
  }

  if (rawType && !TYPES.has(rawType)) {
    return NextResponse.json(
      { error: "El tipo de carta seleccionado no es válido." },
      { status: 400 },
    );
  }

  try {
    const result = await getPokemonCards({
      name: rawName,
      type: rawType,
      page: rawPage,
      ids: rawIds.filter(Boolean),
    });
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof PokemonApiError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("Error al consultar la API de Pokémon TCG:", error);
    return NextResponse.json(
      { error: "Ocurrió un error inesperado al cargar las cartas." },
      { status: 500 },
    );
  }
}
