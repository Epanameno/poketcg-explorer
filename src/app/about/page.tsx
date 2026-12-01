import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Acerca del proyecto",
  description:
    "Conoce PokeTCG Explorer, una aplicación desarrollada como actividad de Vibe Coding con Next.js.",
};

const FEATURES = [
  {
    icon: "🃏",
    title: "Explora miles de cartas",
    description:
      "Consulta información e imágenes de cartas de distintas expansiones usando la API pública de Pokémon TCG.",
  },
  {
    icon: "🔎",
    title: "Encuentra lo que buscas",
    description:
      "Filtra las cartas por nombre o tipo, y avanza por los resultados con una navegación paginada.",
  },
  {
    icon: "💛",
    title: "Guarda tu colección",
    description:
      "Marca tus cartas favoritas y consérvalas en este dispositivo para volver a verlas cuando quieras.",
  },
];

export default function AboutPage() {
  return (
    <section aria-labelledby="about-title" className="page-container">
      <div className="eyebrow">
        <span className="eyebrow-dot" />
        Un proyecto hecho con curiosidad
      </div>
      <div className="about-hero">
        <h1 id="about-title">Coleccionar empieza con descubrir.</h1>
        <p>
          PokeTCG Explorer es una aplicación web para buscar y guardar cartas
          del Pokémon Trading Card Game. Fue creada como actividad de Vibe
          Coding: una colaboración guiada entre desarrollo e inteligencia
          artificial, donde cada decisión se revisa, prueba e itera.
        </p>
        <div className="hero-actions">
          <Link className="button-primary" href="/cards">
            Empezar a explorar <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      <div className="feature-grid">
        {FEATURES.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <div aria-hidden="true" className="feature-icon">
              {feature.icon}
            </div>
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </div>

      <p className="prose-copy">
        Los nombres, imágenes y contenido de Pokémon pertenecen a sus
        respectivos titulares. Esta aplicación es un proyecto educativo y no
        está afiliada ni respaldada por Nintendo, The Pokémon Company o Creatures
        Inc.
      </p>
    </section>
  );
}
