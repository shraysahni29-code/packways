import PageHero from "@/components/ui/PageHero";
import { BRAND_IMAGES } from "@/lib/brand-images";

export default function AboutHero() {
  return (
    <PageHero
      eyebrow="About Us"
      title="Moving Business Forward,"
      highlight="Responsibly"
      description="Discover the people, principles, and purpose behind Packways India — packaging and logistics excellence since 1962."
      image={BRAND_IMAGES.warehouse}
      imageAlt="Packways warehouse operations"
    />
  );
}
