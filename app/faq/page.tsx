import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FeaturePageHero from "@/components/platform/FeaturePageHero";
import FAQSection from "@/components/platform/FAQSection";
import CTABanner from "@/components/sections/CTABanner";
import { BRAND_IMAGES } from "@/lib/brand-images";

export const metadata: Metadata = {
  title: "FAQ | Packways India Pvt. Ltd.",
  description:
    "Frequently asked questions about ordering, production, artwork, and delivery at Packways.",
};

export default function FAQPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <FeaturePageHero
          eyebrow="FAQ"
          title="Frequently Asked"
          highlight="Questions"
          description="Quick answers on lead times, minimum orders, file formats, samples, and order tracking."
          image={BRAND_IMAGES.logisticsTruck}
          imageAlt="Packways logistics support"
        />
        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <FAQSection />
          </div>
        </section>
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
