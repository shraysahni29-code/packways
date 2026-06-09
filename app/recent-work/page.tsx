import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import RecentWork from "@/components/sections/RecentWork";
import Testimonials from "@/components/sections/Testimonials";
import { BRAND_IMAGES } from "@/lib/brand-images";

export const metadata: Metadata = {
  title: "Recent Work | Packways India Pvt. Ltd.",
  description:
    "Explore Packways packaging, offset printing, creative design, and digital printing solutions — tailored for brands that demand quality.",
};

export default function RecentWorkPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <PageHero
          eyebrow="Portfolio"
          title="Recent"
          highlight="Work"
          description="A showcase of our packaging, printing, and design capabilities — helping brands stand out with quality materials and creative execution."
          image={BRAND_IMAGES.printing}
          imageAlt="Packways recent print and packaging work"
        />
        <RecentWork />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
