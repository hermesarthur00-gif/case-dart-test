import type { Metadata } from "next";
import { Suspense } from "react";
import SelectionView from "@/components/selection/SelectionView";

export const metadata: Metadata = {
  title: "Ma sélection",
  description: "Votre sélection d'œuvres Case d'art et votre demande d'acquisition, sans paiement en ligne.",
  alternates: { canonical: "/selection" },
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <Suspense>
      <SelectionView />
    </Suspense>
  );
}
