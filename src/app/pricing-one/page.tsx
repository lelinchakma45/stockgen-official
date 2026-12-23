import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PricingEmpowering from "@/components/pricing/PricingEmpowering";
import PricingTable from "@/components/pricing/PricingTable";

export const metadata: Metadata = {
  title: "Pricing — Stockogen",
};

export default function PricingOnePage() {
  return (
    <>
      <Header currentPath="/pricing-one" />
      <main>
        <PricingEmpowering />
        <PricingTable />
      </main>
      <Footer />
    </>
  );
}
