import { Hero } from "../Hero";
import heroImage from "@assets/generated_images/Historical_town_main_street_0a7bc711.png";

export default function HeroExample() {
  return (
    <Hero
      title="Preserving Our Heritage"
      subtitle="Discover the rich history of our community through photographs, documents, and personal stories spanning generations"
      imageUrl={heroImage}
      ctaText="Explore Archives"
      onCtaClick={() => console.log("CTA clicked")}
    />
  );
}
