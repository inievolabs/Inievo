import { HeroSection } from "@/components/home/HeroSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      {/* Post-hero — only visible after scrolling past the first viewport */}
      <section className="bg-inievo-section px-6 py-24 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="font-body text-sm text-inievo-muted">
            Additional homepage sections will appear here on scroll.
          </p>
        </div>
      </section>
    </>
  );
}
