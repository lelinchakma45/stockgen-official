import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Review from "@/components/sections/Review";
import AboutHero from "@/components/about/AboutHero";
import BrandLogo from "@/components/about/BrandLogo";
import OurPlatform from "@/components/about/OurPlatform";
import MakePayment from "@/components/about/MakePayment";
import AboutExperience from "@/components/about/AboutExperience";

export const metadata: Metadata = {
  title: "About Us — Stockogen",
};

export default function AboutPage() {
  return (
    <>
      <Header currentPath="/about" />
      <main>
        <AboutHero />
        <BrandLogo />
        <OurPlatform />
        <MakePayment />
        <AboutExperience />
        <Review paddingBottom />
      </main>
      <Footer variant="about" />
    </>
  );
}
