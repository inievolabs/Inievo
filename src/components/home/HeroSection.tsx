"use client";

import { HeroBackground } from "@/components/home/HeroBackground";
import { HeroHeadline } from "@/components/home/HeroHeadline";
import { HeroTrustRow } from "@/components/home/HeroTrustRow";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type TouchEvent } from "react";
import {
  HERO_CTA,
  HERO_SLIDE_INTERVAL_MS,
  HERO_SLIDE_TRANSITION_MS,
  HERO_SLIDES,
} from "@/constants/hero";

const SWIPE_THRESHOLD_PX = 48;

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [slideAreaMinHeight, setSlideAreaMinHeight] = useState<number>();
  const slideGridRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const goToSlide = useCallback((index: number) => {
    setActiveIndex((index + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const goNext = useCallback(() => {
    setActiveIndex((current) => (current + 1) % HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex(
      (current) => (current - 1 + HERO_SLIDES.length) % HERO_SLIDES.length,
    );
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      return;
    }

    const timer = window.setInterval(goNext, HERO_SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, goNext, reduceMotion]);

  const handleTouchStart = useCallback((event: TouchEvent) => {
    const touch = event.touches[0];
    if (!touch) {
      return;
    }

    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
    };
  }, []);

  const handleTouchEnd = useCallback(
    (event: TouchEvent) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;

      if (!start) {
        return;
      }

      const touch = event.changedTouches[0];
      if (!touch) {
        return;
      }

      const deltaX = touch.clientX - start.x;
      const deltaY = touch.clientY - start.y;

      if (
        Math.abs(deltaX) < SWIPE_THRESHOLD_PX ||
        Math.abs(deltaX) <= Math.abs(deltaY)
      ) {
        return;
      }

      if (deltaX < 0) {
        goNext();
        return;
      }

      goPrev();
    },
    [goNext, goPrev],
  );

  useLayoutEffect(() => {
    const grid = slideGridRef.current;
    if (!grid) {
      return;
    }

    const measureSlideContentHeight = (slide: HTMLElement) => {
      const slideTop = slide.getBoundingClientRect().top;
      let contentBottom = slideTop;

      for (const child of slide.children) {
        contentBottom = Math.max(
          contentBottom,
          child.getBoundingClientRect().bottom,
        );
      }

      return Math.ceil(contentBottom - slideTop);
    };

    const measureSlideArea = () => {
      const slides = Array.from(
        grid.querySelectorAll<HTMLElement>(".hero-slide"),
      );
      if (slides.length === 0) {
        return;
      }

      grid.style.setProperty("--hero-slide-area-min-height", "auto");

      let maxHeight = 0;

      slides.forEach((slide) => {
        const inlineStyles = slides.map((candidate) => ({
          display: candidate.style.display,
          position: candidate.style.position,
          visibility: candidate.style.visibility,
          opacity: candidate.style.opacity,
          transform: candidate.style.transform,
          pointerEvents: candidate.style.pointerEvents,
        }));

        slides.forEach((candidate, index) => {
          if (candidate !== slide) {
            candidate.style.display = "none";
            return;
          }

          candidate.style.position = "relative";
          candidate.style.visibility = "visible";
          candidate.style.opacity = "1";
          candidate.style.transform = "none";
          candidate.style.pointerEvents = "none";
        });

        maxHeight = Math.max(
          maxHeight,
          measureSlideContentHeight(slide),
          Math.ceil(slide.getBoundingClientRect().height),
          Math.ceil(slide.scrollHeight),
        );

        slides.forEach((candidate, index) => {
          const saved = inlineStyles[index];
          candidate.style.display = saved.display;
          candidate.style.position = saved.position;
          candidate.style.visibility = saved.visibility;
          candidate.style.opacity = saved.opacity;
          candidate.style.transform = saved.transform;
          candidate.style.pointerEvents = saved.pointerEvents;
        });
      });

      const buffer = Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--hero-slide-measure-buffer",
        ),
      );

      if (maxHeight > 0) {
        const safeBuffer = Number.isFinite(buffer) ? buffer : 0;
        setSlideAreaMinHeight(maxHeight + safeBuffer + 4);
      }

      grid.style.removeProperty("--hero-slide-area-min-height");
    };

    measureSlideArea();

    const slides = Array.from(
      grid.querySelectorAll<HTMLElement>(".hero-slide"),
    );
    const resizeObserver = new ResizeObserver(measureSlideArea);
    resizeObserver.observe(grid);
    slides.forEach((slide) => resizeObserver.observe(slide));
    window.addEventListener("resize", measureSlideArea);

    if (document.fonts?.ready) {
      document.fonts.ready.then(measureSlideArea).catch(() => undefined);
    }

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", measureSlideArea);
    };
  }, []);

  return (
    <section
      aria-label="Hero"
      aria-roledescription="carousel"
      className="relative -mt-[var(--header-height)] h-[var(--viewport-hero)] min-h-0 overflow-hidden touch-pan-y"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <HeroBackground />

      <div className="hero-shell relative z-10 flex h-full min-h-0 flex-col lg:px-8">
        <div className="hero-main mx-auto flex w-full min-h-0 max-w-7xl flex-1 flex-col">
          <div className="hero-content flex w-full flex-col">
          <div
            ref={slideGridRef}
            className="hero-slide-grid grid w-full [grid-template-areas:'slide']"
            aria-live={reduceMotion ? "off" : "polite"}
            style={
              slideAreaMinHeight
                ? ({ "--hero-slide-area-min-height": `${slideAreaMinHeight}px` } as CSSProperties)
                : undefined
            }
          >
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;

              return (
                <div
                  key={slide.headline}
                  className={[
                    "hero-slide [grid-area:slide] flex w-full flex-col transition-[opacity,transform] ease-out motion-reduce:transition-none",
                    isActive
                      ? "hero-slide-active z-10 opacity-100"
                      : "hero-slide-inactive z-0 opacity-0",
                  ].join(" ")}
                  style={{
                    transitionDuration: reduceMotion
                      ? "0ms"
                      : `${HERO_SLIDE_TRANSITION_MS}ms`,
                  }}
                  aria-hidden={!isActive}
                >
                  <p className="hero-eyebrow font-body font-semibold uppercase text-inievo-brand">
                    {slide.eyebrow}
                  </p>

                  <HeroHeadline slide={slide} />

                  <p className="hero-subhead">
                    {slide.subhead}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="hero-bottom-stack">
            <HeroTrustRow
            activeIndex={activeIndex}
            slideIntervalMs={HERO_SLIDE_INTERVAL_MS}
            reduceMotion={reduceMotion}
            onIconSelect={goToSlide}
          />

          <div className="hero-actions">
            <div className="hero-actions-row">
              <Link
                href={HERO_CTA.primaryHref}
                className="btn-cta btn-cta-hero btn-cta-orange inline-flex font-display"
              >
                {HERO_CTA.primary}
              </Link>

              <Link
                href={HERO_CTA.secondaryHref}
                className="btn-ghost hero-secondary-link inline-flex font-body"
              >
                {HERO_CTA.secondary}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div
            className="hero-slide-indicators"
            role="tablist"
            aria-label="Hero slides"
          >
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={slide.headline}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`${slide.headline} — slide ${index + 1} of ${HERO_SLIDES.length}`}
                  onClick={() => goToSlide(index)}
                  className="inline-flex min-h-6 min-w-6 items-center justify-center rounded-full outline-none transition-opacity duration-200 focus-visible:ring-1 focus-visible:ring-inievo-brand/30"
                >
                  <span
                    className={[
                      "relative block overflow-hidden rounded-full transition-all duration-300 ease-out",
                      isActive
                        ? "h-1 w-7 bg-inievo-brand/20"
                        : "h-1.5 w-1.5 bg-inievo-brand/25 hover:bg-inievo-brand/45",
                    ].join(" ")}
                  >
                    {isActive &&
                      (reduceMotion ? (
                        <span className="absolute inset-y-0 left-0 w-full rounded-full bg-inievo-brand" />
                      ) : (
                        <span
                          key={`progress-${activeIndex}`}
                          className="hero-dot-progress absolute inset-y-0 left-0 rounded-full bg-inievo-brand"
                          style={{
                            animationDuration: `${HERO_SLIDE_INTERVAL_MS}ms`,
                          }}
                        />
                      ))}
                  </span>
                </button>
              );
            })}
          </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
