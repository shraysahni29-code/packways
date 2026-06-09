import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FeaturePageHero from "@/components/platform/FeaturePageHero";
import QuoteCalculator from "@/components/platform/QuoteCalculator";
import CTABanner from "@/components/sections/CTABanner";
import { BRAND_IMAGES } from "@/lib/brand-images";

export const metadata: Metadata = {
  title: "Quote Calculator | Packways India Pvt. Ltd.",
  description:
    "Get instant packaging and printing cost estimates with the Packways quote calculator.",
};

export default function QuoteCalculatorPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <FeaturePageHero
          eyebrow="Quote Calculator"
          title="Instant"
          highlight="Cost Estimates"
          description="Configure your project specifications and receive a ballpark quote in seconds. Request a formal quote for exact pricing."
          image={BRAND_IMAGES.packaging}
          imageAlt="Packways packaging materials"
        />
        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <QuoteCalculator />
          </div>
        </section>
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
