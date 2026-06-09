import PageHero from "@/components/ui/PageHero";
import { BRAND_IMAGES } from "@/lib/brand-images";

export default function ContactHero() {
  return (
    <PageHero
      eyebrow="Contact Us"
      title="Let's Start a"
      highlight="Conversation"
      description="Reach out for quotes, support, or partnership inquiries. Our team is ready to help with your packaging and logistics needs."
      image={BRAND_IMAGES.packaging}
      imageAlt="Packways packaging solutions"
    />
  );
}
