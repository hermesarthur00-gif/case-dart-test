import type { Metadata } from "next";
import AboutView from "@/components/about/AboutView";

export const metadata: Metadata = {
  title: "La maison — à propos de Case d'art",
  description:
    "Case d'art réunit à Paris des pièces uniques venues d'ateliers du monde entier. Nos engagements : pièces uniques, authenticité garantie, conseiller dédié et atelier d'encadrement.",
  alternates: { canonical: "/a-propos" },
  openGraph: { title: "La maison — Case d'art", url: "/a-propos" },
};

export default function Page() {
  return <AboutView />;
}
