import type { Metadata } from "next";
import { CookieBar } from "@/components/layout/CookieBar";
import { ContactDock } from "@/components/layout/ContactDock";
import { MainShell } from "@/components/layout/MainShell";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BRAND_ASSETS } from "@/constants/brand";
import { inter, plusJakarta } from "@/lib/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Inievo Technologies",
  description:
    "Digital studio for businesses and professionals — software, brands, and web presence.",
  openGraph: {
    title: "Inievo Technologies",
    description:
      "Digital studio for businesses and professionals — software, brands, and web presence.",
    images: [{ url: BRAND_ASSETS.ogImage, width: 1200, height: 630, alt: "Inievo" }],
    type: "website",
  },
  icons: {
    icon: BRAND_ASSETS.icon,
    apple: BRAND_ASSETS.icon,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${inter.variable}`}>
      <body className="font-body antialiased">
        <SiteHeader />
        <MainShell>{children}</MainShell>
        <CookieBar />
        <ContactDock />
      </body>
    </html>
  );
}
