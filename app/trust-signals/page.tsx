import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FeaturePageHero from "@/components/platform/FeaturePageHero";
import TrustSignals from "@/components/platform/TrustSignals";
import CTABanner from "@/components/sections/CTABanner";
import { BRAND_IMAGES } from "@/lib/brand-images";

export const metadata: Metadata = {
  title: "Trust Signals | Packways India Pvt. Ltd.",
  description:
    "Certifications, client testimonials, and quality guarantees from Packways India.",
};

export default function TrustSignalsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <FeaturePageHero
          eyebrow="Trust Signals"
          title="Why Brands"
          highlight="Trust Packways"
          description="ISO certifications, sustainable materials, verified reviews, and a track record of 10,000+ delivered projects."
          image={BRAND_IMAGES.portLogistics}
          imageAlt="Global logistics network"
        />
        <section className="pb-20 sm:pb-28">
          <div className="mx-auto px-4 sm:px-6 lg:px-8">
            <TrustSignals />
          </div>
        </section>
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
