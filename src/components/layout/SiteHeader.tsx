"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import {
  BRAND_ASSETS,
  CTA,
  HEADER_HEIGHT_PX,
  NAV_ITEMS,
} from "@/constants/brand";

function NavLink({
  href,
  label,
  featured,
  onClick,
  mobile,
}: {
  href: string;
  label: string;
  featured?: boolean;
  onClick?: () => void;
  mobile?: boolean;
}) {
  const pathname = usePathname();
  const isActive =
    pathname === href || (href !== "/" && pathname.startsWith(href));

  return (
    <Link
      href={href}
      onClick={onClick}
      className={[
        "font-body text-xs font-semibold uppercase tracking-[0.06em] transition-colors",
        mobile ? "block py-3" : "",
        featured
          ? "text-inievo-brand"
          : isActive
            ? "text-inievo-brand"
            : "text-inievo-body hover:text-inievo-brand-hover",
        isActive && !featured ? "underline decoration-inievo-brand underline-offset-8" : "",
        featured && !isActive ? "hover:text-inievo-brand-hover" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setScrolled(false);

    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const showSolidHeader = !isHome || scrolled || mobileOpen;

  return (
    <>
      <header
        className={[
          "fixed top-0 right-0 left-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-200",
          showSolidHeader
            ? "border-inievo-border bg-inievo-header/95 shadow-[0_1px_24px_rgba(0,24,53,0.08)] backdrop-blur-sm"
            : "border-transparent bg-transparent shadow-none backdrop-blur-none",
        ].join(" ")}
        style={{ height: HEADER_HEIGHT_PX }}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-6 lg:px-8">
          <Link
            href="/"
            className="relative flex shrink-0 items-center"
            aria-label="Inievo home"
          >
            <Image
              src={BRAND_ASSETS.logoLight}
              alt="Inievo"
              width={140}
              height={40}
              priority
              className="h-10 w-auto object-contain md:h-11"
            />
          </Link>

          <nav
            className="header-nav-desktop items-center gap-5 xl:gap-6"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                label={item.label}
              />
            ))}
          </nav>

          <div className="flex items-center gap-3 md:gap-4">
            <Link
              href={CTA.href}
              className="btn-cta btn-cta-orange btn-cta-header header-cta-desktop font-display whitespace-nowrap"
            >
              {CTA.label}
            </Link>

            <button
              type="button"
              className="btn-icon btn-icon-brand header-menu-toggle"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? (
                <X className="h-4 w-4" strokeWidth={2.75} aria-hidden />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={2.75} aria-hidden />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-inievo-hero/40 md:hidden"
          aria-hidden
          onClick={() => setMobileOpen(false)}
        />
      )}

      <div
        id="mobile-nav"
        className={[
          "fixed top-[var(--header-height)] right-0 left-0 z-40 border-b border-inievo-border bg-inievo-header shadow-lg transition-transform duration-200 md:hidden",
          mobileOpen ? "translate-y-0" : "-translate-y-2 pointer-events-none opacity-0",
        ].join(" ")}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-4">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              mobile
              onClick={() => setMobileOpen(false)}
            />
          ))}
          <Link
            href={CTA.href}
            onClick={() => setMobileOpen(false)}
            className="btn-cta btn-cta-orange btn-cta-header inline-flex font-display mt-3 w-full sm:w-auto"
          >
            {CTA.label}
          </Link>
        </nav>
      </div>
    </>
  );
}
