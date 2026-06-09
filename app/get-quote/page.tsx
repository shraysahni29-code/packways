import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHero from "@/components/ui/PageHero";
import QuoteForm from "@/components/quote/QuoteForm";
import { BRAND_IMAGES } from "@/lib/brand-images";

export const metadata: Metadata = {
  title: "Get a Quote | Packways India Pvt. Ltd.",
  description:
    "Request a customized logistics quote from Packways. Fast response within 24 hours for air, ocean, road, warehousing, and more.",
};

export default function GetQuotePage() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <PageHero
          eyebrow="Get a Quote"
          title="Request Your"
          highlight="Custom Quote"
          description="Share your shipment details and our team will provide competitive pricing tailored to your packaging and logistics needs."
          image={BRAND_IMAGES.deliveryFleet}
          imageAlt="Packways delivery fleet"
        />
        <section className="pb-20 sm:pb-28">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <QuoteForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
