import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>Hecho para fans y coleccionistas de Pokémon TCG.</span>
        <nav aria-label="Enlaces del pie de página" className="footer-links">
          <Link href="/cards">Explorar cartas</Link>
          <Link href="/favorites">Mis favoritos</Link>
          <Link href="/about">Acerca del proyecto</Link>
        </nav>
      </div>
    </footer>
  );
}
