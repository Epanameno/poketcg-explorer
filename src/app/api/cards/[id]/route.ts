import { NextResponse } from "next/server";
import { getPokemonCard, PokemonApiError } from "@/lib/pokemon";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  if (!id || id.length > 80 || !/^[a-zA-Z0-9.%!?'-]+$/.test(id)) {
    return NextResponse.json(
      { error: "El identificador de carta no es válido." },
      { status: 400 },
    );
  }

  try {
    const card = await getPokemonCard(id);
    return NextResponse.json(card);
  } catch (error) {
    if (error instanceof PokemonApiError) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status },
      );
    }

    console.error("Error al consultar una carta de Pokémon TCG:", error);
    return NextResponse.json(
      { error: "Ocurrió un error inesperado al cargar la carta." },
      { status: 500 },
    );
  }
}
