import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FeaturePageHero from "@/components/platform/FeaturePageHero";
import ResourceCentre from "@/components/platform/ResourceCentre";
import CTABanner from "@/components/sections/CTABanner";
import { BRAND_IMAGES } from "@/lib/brand-images";

export const metadata: Metadata = {
  title: "Resource Centre | Packways India Pvt. Ltd.",
  description:
    "Guides, templates, and articles to help you plan better packaging and print projects.",
};

export default function ResourceCentrePage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <FeaturePageHero
          eyebrow="Resource Centre"
          title="Guides &"
          highlight="Templates"
          description="Download dieline templates, sizing guides, and best-practice articles for packaging and print projects."
          image={BRAND_IMAGES.packaging}
          imageAlt="Packaging design resources"
        />
        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ResourceCentre />
          </div>
        </section>
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
