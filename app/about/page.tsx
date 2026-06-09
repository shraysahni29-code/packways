import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AboutHero from "@/components/about/AboutHero";
import AboutStorySection from "@/components/about/AboutStorySection";
import VisionMissionGrid from "@/components/about/VisionMissionGrid";
import CTABanner from "@/components/sections/CTABanner";

export const metadata: Metadata = {
  title: "About Us | Packways Logistics",
  description:
    "Learn about Packways Logistics — our vision, mission, and commitment to sustainable global supply chain solutions.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHero />
        <AboutStorySection />
        <VisionMissionGrid />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
