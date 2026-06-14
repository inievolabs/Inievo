import { GoogleWordmark } from "@/components/home/GoogleWordmark";
import type { HeroSlide } from "@/constants/hero";

const HEADLINE_CLASS =
  "hero-headline font-display font-bold text-inievo-hero";

export function HeroHeadline({ slide }: { slide: HeroSlide }) {
  if (slide.headlineVariant === "google-wordmark") {
    return (
      <h1
        className={HEADLINE_CLASS}
        aria-label="The World Googles You Before They Trust You. Be Ready."
      >
        The World <GoogleWordmark />s You Before They Trust You. Be Ready.
      </h1>
    );
  }

  return <h1 className={HEADLINE_CLASS}>{slide.headline}</h1>;
}
