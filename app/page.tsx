import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Tracking from "@/components/sections/Tracking";
import GlobalNetwork from "@/components/sections/GlobalNetwork";
import PlatformFeatures from "@/components/sections/PlatformFeatures";
import ProductRange from "@/components/sections/ProductRange";
import CTABanner from "@/components/sections/CTABanner";
import HappyCustomers from "@/components/sections/HappyCustomers";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Tracking />
        <GlobalNetwork />
        <PlatformFeatures />
        <ProductRange />
        <CTABanner />
        <HappyCustomers />
      </main>
      <Footer />
    </>
  );
}
