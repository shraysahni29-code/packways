import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FeaturePageHero from "@/components/platform/FeaturePageHero";
import BookingSystem from "@/components/platform/BookingSystem";
import CTABanner from "@/components/sections/CTABanner";
import { BRAND_IMAGES } from "@/lib/brand-images";

export const metadata: Metadata = {
  title: "Booking System | Packways India Pvt. Ltd.",
  description:
    "Schedule consultations, site visits, and production slots with the Packways booking system.",
};

export default function BookingSystemPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <FeaturePageHero
          eyebrow="Booking System"
          title="Schedule a"
          highlight="Consultation"
          description="Book a call with our design or production team, or reserve a site visit at your convenience."
          image={BRAND_IMAGES.printing}
          imageAlt="Packways production facility"
        />
        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <BookingSystem />
          </div>
        </section>
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
