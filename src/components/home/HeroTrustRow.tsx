"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { HERO_TRUST_SIGNALS } from "@/constants/hero-trust";

type HeroTrustRowProps = {
  activeIndex: number;
  slideIntervalMs: number;
  reduceMotion: boolean;
  onIconSelect: (index: number) => void;
};

export function HeroTrustRow({
  activeIndex,
  slideIntervalMs,
  reduceMotion,
  onIconSelect,
}: HeroTrustRowProps) {
  const [isVisible, setIsVisible] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const activeSignal = HERO_TRUST_SIGNALS[activeIndex];

  useEffect(() => {
    const element = rootRef.current;
    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={rootRef}
      className={isVisible ? "hero-trust hero-trust-visible w-full" : "hero-trust w-full"}
    >
      <div className="hero-trust-panel">
        <div className="hero-trust-items-zone">
          <ul className="hero-trust-grid" role="list">
            {HERO_TRUST_SIGNALS.map(
              ({ stat, label, detail, accent, accentSoft, accentBorder, Icon }, index) => {
                const isActive = activeIndex === index;
                const itemStyle = {
                  "--trust-accent": accent,
                  "--trust-accent-soft": accentSoft,
                  "--trust-accent-border": accentBorder,
                } as CSSProperties;

                return (
                  <li
                    key={label}
                    className={[
                      "hero-trust-item",
                      isActive ? "is-active" : "",
                    ].join(" ")}
                    style={itemStyle}
                  >
                    <button
                      type="button"
                      className={[
                        "hero-trust-icon-btn",
                        isActive ? "is-active" : "",
                      ].join(" ")}
                      aria-label={`${stat} ${label}. ${detail}`}
                      aria-pressed={isActive}
                      aria-current={isActive ? "true" : undefined}
                      onClick={() => onIconSelect(index)}
                    >
                      <span className="hero-trust-icon" aria-hidden>
                        <Icon className="hero-trust-icon-svg" />
                        <span className="hero-trust-icon-glow" aria-hidden />
                        {isActive && (
                          <span
                            key={`trust-ring-${activeIndex}`}
                            className="hero-trust-icon-ring"
                            style={
                              !reduceMotion
                                ? ({
                                    animationDuration: `${slideIntervalMs}ms`,
                                  } as CSSProperties)
                                : undefined
                            }
                          />
                        )}
                      </span>
                    </button>

                    <span className="hero-trust-copy">
                      <span className="hero-trust-stat font-display">{stat}</span>
                      <span className="hero-trust-label font-body">{label}</span>
                    </span>
                  </li>
                );
              },
            )}
          </ul>
        </div>

        <div className="hero-trust-fixed-zone">
          <div className="hero-trust-detail-bar" aria-live="polite">
            <p key={activeIndex} className="hero-trust-detail font-body">
              {activeSignal.detail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
