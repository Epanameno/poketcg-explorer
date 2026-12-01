import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <Link aria-label="PokeTCG Explorer, inicio" className="brand" href="/">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <path
                d="M3.3 9.5a9 9 0 0 1 17.4 0H3.3Z"
                fill="#FF765E"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M3.3 14.5a9 9 0 0 0 17.4 0H3.3Z"
                fill="white"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinejoin="round"
              />
              <path
                d="M3 12h18"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <circle
                cx="12"
                cy="12"
                r="3"
                fill="white"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <circle cx="12" cy="12" r="1" fill="#4263EB" />
            </svg>
          </span>
          <span>
            PokeTCG <span>Explorer</span>
          </span>
        </Link>

        <nav aria-label="Navegación principal" className="main-nav">
          <Link href="/">Inicio</Link>
          <Link href="/cards">Explorar</Link>
          <Link href="/favorites">Favoritos</Link>
          <Link href="/about">Acerca de</Link>
        </nav>

        <Link className="header-cta" href="/cards">
          Ver colección <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
