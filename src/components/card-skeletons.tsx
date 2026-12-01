export default function CardSkeletons({ count = 8 }: { count?: number }) {
  return (
    <div aria-label="Cargando cartas" aria-live="polite" className="card-grid">
      {Array.from({ length: count }, (_, index) => (
        <div className="skeleton-card" key={index}>
          <div className="skeleton-art" />
          <div className="skeleton-line" />
          <div className="skeleton-line skeleton-line-short" />
        </div>
      ))}
    </div>
  );
}
