import type { Metadata } from "next";
import { Suspense } from "react";
import ContactView from "@/components/contact/ContactView";

export const metadata: Metadata = {
  title: "Contact et visite privée",
  description:
    "Contactez Case d'art pour une question sur une œuvre, un encadrement ou réservez une visite privée de la galerie, 12 rue des Ateliers à Paris.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact — Case d'art", url: "/contact" },
};

export default function Page() {
  return (
    <Suspense>
      <ContactView />
    </Suspense>
  );
}
