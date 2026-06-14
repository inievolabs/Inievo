"use client";

import { usePathname } from "next/navigation";

export function MainShell({ children }: { children: React.ReactNode }) {
  const isHome = usePathname() === "/";

  return (
    <main className={isHome ? "" : "pt-[var(--header-height)]"}>{children}</main>
  );
}
