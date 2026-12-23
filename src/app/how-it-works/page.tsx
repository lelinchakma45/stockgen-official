import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Review from "@/components/sections/Review";
import HowHero from "@/components/how-it-works/HowHero";
import HowSteps from "@/components/how-it-works/HowSteps";
import HowFeatures from "@/components/how-it-works/HowFeatures";
import HowStats from "@/components/how-it-works/HowStats";
import HowFaq from "@/components/how-it-works/HowFaq";

export const metadata: Metadata = {
  title: "How It Works — Stockogen",
};

export default function HowItWorksPage() {
  return (
    <>
      <Header currentPath="/how-it-works" />
      <main>
        <HowHero />
        <HowSteps />
        <HowFeatures />
        <HowStats />
        <HowFaq />
        <Review />
      </main>
      <Footer />
    </>
  );
}
