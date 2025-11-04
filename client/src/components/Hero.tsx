import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaText?: string;
  ctaLink?: string;
  onCtaClick?: () => void;
}

export function Hero({
  title,
  subtitle,
  imageUrl,
  ctaText = "Explore Archives",
  onCtaClick,
}: HeroProps) {
  return (
    <div className="relative h-[75vh] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      <div className="relative flex h-full items-center justify-center px-4">
        <div className="max-w-4xl text-center">
          <h1
            className="mb-6 font-serif text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl"
            data-testid="text-hero-title"
          >
            {title}
          </h1>
          <p
            className="mb-8 text-lg text-white/90 md:text-xl"
            data-testid="text-hero-subtitle"
          >
            {subtitle}
          </p>
          {ctaText && (
            <Button
              size="lg"
              variant="outline"
              className="backdrop-blur-md bg-white/20 border-white/30 text-white hover:bg-white/30"
              onClick={onCtaClick}
              data-testid="button-hero-cta"
            >
              {ctaText}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
