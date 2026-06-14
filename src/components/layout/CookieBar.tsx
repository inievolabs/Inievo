"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { COOKIE_COPY, COOKIE_STORAGE_KEY } from "@/constants/cookie";

type CookiePhase = "idle" | "banner" | "minimized";

const ENTER_DELAY_MS = 900;

export function CookieBar() {
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState<CookiePhase>("idle");
  const barRef = useRef<HTMLDivElement>(null);

  const syncBarHeight = useCallback(() => {
    const root = document.documentElement;

    if (phase === "idle") {
      root.style.removeProperty("--cookie-bar-height");
      delete root.dataset.cookiePhase;
      return;
    }

    root.dataset.cookiePhase = phase;

    if (phase === "minimized") {
      root.style.setProperty("--cookie-bar-height", "2.75rem");
      return;
    }

    const height = barRef.current?.getBoundingClientRect().height ?? 0;
    root.style.setProperty(
      "--cookie-bar-height",
      height > 0 ? `${Math.ceil(height)}px` : "5.5rem",
    );
  }, [phase]);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem(COOKIE_STORAGE_KEY);

    if (stored === "accepted") {
      setPhase("minimized");
      return;
    }

    const timer = window.setTimeout(() => setPhase("banner"), ENTER_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!mounted) {
      return;
    }

    syncBarHeight();
    window.addEventListener("resize", syncBarHeight);

    return () => {
      window.removeEventListener("resize", syncBarHeight);
      document.documentElement.style.removeProperty("--cookie-bar-height");
      delete document.documentElement.dataset.cookiePhase;
    };
  }, [mounted, phase, syncBarHeight]);

  useEffect(() => {
    if (!barRef.current || phase !== "banner") {
      return;
    }

    const observer = new ResizeObserver(syncBarHeight);
    observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [phase, syncBarHeight]);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_STORAGE_KEY, "accepted");
    setPhase("minimized");
  };

  if (!mounted || phase === "idle") {
    return null;
  }

  if (phase === "minimized") {
    return (
      <button
        type="button"
        onClick={() => setPhase("banner")}
        className="cookie-bar-minimized fixed bottom-3 left-3 z-50 max-w-[calc(100vw-1.5rem)] rounded-md bg-inievo-footer px-3 py-1.5 text-left font-body text-[0.625rem] font-medium leading-none tracking-[0.02em] text-white shadow-lg transition-colors hover:bg-inievo-prestige sm:bottom-4 sm:left-4 sm:max-w-[15rem] sm:px-3.5"
        aria-label="Open privacy and cookies policy"
      >
        {COOKIE_COPY.minimizedLabel}
      </button>
    );
  }

  return (
    <div
      ref={barRef}
      role="dialog"
      aria-labelledby="cookie-bar-title"
      aria-describedby="cookie-bar-desc"
      className="cookie-bar fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-inievo-footer/98 shadow-[0_-8px_32px_rgba(0,24,53,0.18)] backdrop-blur-sm"
    >
      <div className="cookie-bar-inner mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-6 sm:py-4 lg:px-8">
        <div className="min-w-0 flex-1">
          <p id="cookie-bar-title" className="sr-only">
            Cookie consent
          </p>
          <p
            id="cookie-bar-desc"
            className="font-body text-[0.75rem] leading-[1.65] text-white/90 sm:text-[0.8125rem]"
          >
            {COOKIE_COPY.message}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
          <Link
            href={COOKIE_COPY.settingsHref}
            className="inline-flex min-h-9 items-center px-3 font-body text-[0.75rem] font-semibold text-inievo-brand transition-colors hover:text-white sm:text-[0.8125rem]"
          >
            {COOKIE_COPY.settingsLabel}
          </Link>

          <button
            type="button"
            onClick={handleAccept}
            className="btn-cta btn-cta-brand btn-cta-sm inline-flex min-w-[6.5rem] font-body uppercase tracking-[0.04em]"
          >
            {COOKIE_COPY.acceptLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
