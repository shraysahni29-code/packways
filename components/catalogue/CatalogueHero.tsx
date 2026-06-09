import PageHero from "@/components/ui/PageHero";
import { BRAND_IMAGES } from "@/lib/brand-images";

export default function CatalogueHero() {
  return (
    <PageHero
      eyebrow="Catalogue"
      title="Our"
      highlight="Catalogue"
      description="Explore our comprehensive range of packaging, shipping, and logistics solutions designed for every industry."
      image={BRAND_IMAGES.packaging}
      imageAlt="Packways product catalogue"
    />
  );
}
