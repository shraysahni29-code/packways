import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CatalogueHero from "@/components/catalogue/CatalogueHero";
import CatalogueGrid from "@/components/catalogue/CatalogueGrid";

export const metadata: Metadata = {
  title: "Catalogue | Packways India Pvt. Ltd.",
  description:
    "Browse Packways packaging and logistics solutions — shipping boxes, food containers, protective materials, and sustainable packaging.",
};

export default function CataloguePage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <CatalogueHero />
        <CatalogueGrid />
      </main>
      <Footer />
    </>
  );
}
