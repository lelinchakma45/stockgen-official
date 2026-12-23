import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import SimplePayment from "@/components/sections/SimplePayment";
import FreeOnline from "@/components/sections/FreeOnline";
import Reward from "@/components/sections/Reward";
import DataSection from "@/components/sections/DataSection";
import BestExperience from "@/components/sections/BestExperience";
import Review from "@/components/sections/Review";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SimplePayment />
        <FreeOnline />
        <Reward />
        <DataSection />
        <BestExperience />
        <Review />
      </main>
      <Footer />
    </>
  );
}
