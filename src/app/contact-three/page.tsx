import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactHero from "@/components/contact/ContactHero";
import ContactGetIn from "@/components/contact/ContactGetIn";

export const metadata: Metadata = {
  title: "Contact Us — Stockogen",
};

export default function ContactThreePage() {
  return (
    <>
      <Header currentPath="/contact-three" />
      <main>
        <ContactHero />
        <ContactGetIn />
      </main>
      <Footer />
    </>
  );
}
