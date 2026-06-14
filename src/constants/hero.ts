export type HeroSlide = {  eyebrow: string;
  headline: string;
  subhead: string;
  headlineVariant?: "google-wordmark";
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    eyebrow: "Professional Presence · Brand · Digital Marketing",
    headline: "The World Googles You Before They Trust You. Be Ready.",
    headlineVariant: "google-wordmark",
    subhead:
      "We build professional web presence, brand identity, and marketing for businesses and distinguished professionals who refuse generic templates and inconsistent delivery.",
  },
  {
    eyebrow: "Enterprise Software · AI-Augmented Delivery · Inievo Labs",
    headline: "We Engineer Digital Systems Built to Earn Trust and Scale",
    subhead:
      "Inievo Technologies partners with enterprises, SMEs, and distinguished professionals across Bangladesh and Malaysia — designing and shipping software with AI-augmented speed and engineering discipline.",
  },
  {
    eyebrow: "Custom Software · Web & Mobile · E-Commerce",
    headline: "Custom Software That Fits How You Actually Work",
    subhead:
      "Platforms architected around your operations — owned, scalable, and maintainable. From discovery to deployment, we engineer systems your team can run for years.",
  },
];

export const HERO_CTA = {
  primary: "Book a Demo",
  primaryHref: "/contact",
  secondary: "Explore more",
  secondaryHref: "/services",
} as const;

/** Visible time per slide before advancing (ms). */
export const HERO_SLIDE_INTERVAL_MS = 6500;

/** Crossfade duration between slides (ms). */
export const HERO_SLIDE_TRANSITION_MS = 550;
