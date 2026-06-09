import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FeaturePageHero from "@/components/platform/FeaturePageHero";
import ClientPortal from "@/components/platform/ClientPortal";
import CTABanner from "@/components/sections/CTABanner";
import { BRAND_IMAGES } from "@/lib/brand-images";

export const metadata: Metadata = {
  title: "Client Portal | Packways India Pvt. Ltd.",
  description:
    "Log in to the Packways client portal to track orders, approve proofs, and manage your account.",
};

export default function ClientPortalPage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <FeaturePageHero
          eyebrow="Client Portal"
          title="Your"
          highlight="Project Dashboard"
          description="Track orders, download documents, and collaborate with your account team — all in one secure portal."
          image={BRAND_IMAGES.warehouse}
          imageAlt="Packways operations dashboard"
        />
        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ClientPortal />
          </div>
        </section>
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
