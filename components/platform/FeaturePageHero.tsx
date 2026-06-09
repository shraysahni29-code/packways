import PageHero from "@/components/ui/PageHero";

interface FeaturePageHeroProps {
  eyebrow: string;
  title: string;
  highlight?: string;
  description: string;
  image?: string;
  imageAlt?: string;
}

export default function FeaturePageHero(props: FeaturePageHeroProps) {
  return <PageHero {...props} />;
}
