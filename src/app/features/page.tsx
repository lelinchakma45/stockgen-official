import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FeatureHero from "@/components/features/FeatureHero";
import FeatureButterWay from "@/components/features/FeatureButterWay";
import FeatureFuture from "@/components/features/FeatureFuture";

export const metadata: Metadata = {
  title: "Features — Stockogen",
};

export default function FeaturesPage() {
  return (
    <>
      <Header currentPath="/features" />
      <main>
        <FeatureHero />
        <FeatureButterWay />
        <FeatureFuture />
      </main>
      <Footer />
    </>
  );
}
