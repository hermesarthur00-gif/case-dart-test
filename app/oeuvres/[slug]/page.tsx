import type { Metadata } from "next";
import { notFound } from "next/navigation";
import WorkView from "@/components/work/WorkView";
import { ARTWORKS, SITE_URL, catLabel, getArtwork } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ARTWORKS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const w = getArtwork(slug);
  if (!w) return {};
  const title = `${w.title.fr} — ${catLabel(w.category, "fr")}, ${w.medium.fr}`;
  const description = `${w.short.fr} ${w.dimensions}, ${w.year}. Pièce unique à l'authenticité garantie, à acquérir sur demande auprès de Case d'art.`;
  return {
    title,
    description,
    alternates: { canonical: `/oeuvres/${w.slug}` },
    openGraph: { type: "article", title: `${w.title.fr} — Case d'art`, description, url: `/oeuvres/${w.slug}` },
    twitter: { card: "summary_large_image", title: `${w.title.fr} — Case d'art`, description },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const w = getArtwork(slug);
  if (!w) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": ["VisualArtwork", "Product"],
    name: w.title.fr,
    description: w.short.fr,
    image: `${SITE_URL}${w.image}`,
    url: `${SITE_URL}/oeuvres/${w.slug}`,
    sku: w.ref,
    artMedium: w.medium.fr,
    artform: catLabel(w.category, "fr"),
    dateCreated: String(w.year),
    brand: { "@type": "Brand", name: "Case d'art" },
    offers: {
      "@type": "Offer",
      price: w.price,
      priceCurrency: "EUR",
      availability: w.available ? "https://schema.org/InStock" : "https://schema.org/SoldOut",
      url: `${SITE_URL}/oeuvres/${w.slug}`,
      seller: { "@type": "Organization", name: "Case d'art" },
    },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <WorkView key={w.slug} slug={w.slug} />
    </>
  );
}
