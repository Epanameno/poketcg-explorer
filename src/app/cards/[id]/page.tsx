import type { Metadata } from "next";
import CardDetail from "@/components/card-detail";

export const metadata: Metadata = {
  title: "Detalles de la carta",
};

export default async function CardDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <section aria-label="Detalles de carta" className="page-container">
      <CardDetail id={id} />
    </section>
  );
}
