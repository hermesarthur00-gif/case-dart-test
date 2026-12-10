import type { Metadata } from "next";
import { Suspense } from "react";
import Exposition from "@/components/expo/Exposition";

export const metadata: Metadata = {
  title: "L'exposition — œuvres d'art uniques",
  description:
    "Parcourez l'exposition Case d'art : peintures, sculptures, photographies, art textile, céramiques et estampes. Filtrez par prix, format, couleur et technique.",
  alternates: { canonical: "/exposition" },
  openGraph: { title: "L'exposition — Case d'art", url: "/exposition" },
};

export default function Page() {
  return (
    <Suspense>
      <Exposition />
    </Suspense>
  );
}
