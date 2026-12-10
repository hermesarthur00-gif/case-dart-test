import type { Metadata } from "next";
import Confirmation from "@/components/selection/Confirmation";

export const metadata: Metadata = {
  title: "Demande envoyée",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <Confirmation />;
}
