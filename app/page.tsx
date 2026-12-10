import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Categories";
import Featured from "@/components/home/Featured";
import NewArrivals from "@/components/home/NewArrivals";
import Steps from "@/components/home/Steps";
import Framing from "@/components/home/Framing";
import Newsletter from "@/components/home/Newsletter";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="flex flex-col gap-[72px] md:gap-[120px]">
      <Hero />
      <Categories />
      <Featured />
      <NewArrivals />
      <Steps />
      <Framing />
      <Newsletter />
    </div>
  );
}
