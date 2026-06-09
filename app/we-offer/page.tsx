import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import Services from "@/components/sections/Services";
import Industries from "@/components/sections/Industries";
import CTABanner from "@/components/sections/CTABanner";
import { BRAND_IMAGES } from "@/lib/brand-images";

export const metadata: Metadata = {
  title: "We Offer | Packways India Pvt. Ltd.",
  description:
    "Explore Packways packaging, printing, and logistics services — air freight, ocean freight, road transport, warehousing, and more.",
};

export default function WeOfferPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <PageHero
          eyebrow="We Offer"
          title="What We"
          highlight="Offer"
          description="End-to-end packaging, printing, and logistics solutions tailored to move your business forward across every mode of transport."
          image={BRAND_IMAGES.portLogistics}
          imageAlt="Global logistics and freight services"
        />
        <Services />
        <Industries />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
