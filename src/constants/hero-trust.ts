import type { ComponentType } from "react";
import {
  TrustAiIcon,
  TrustRoiIcon,
  TrustSupportIcon,
  TrustVerifiedIcon,
} from "@/components/home/HeroTrustIcons";

type TrustIconProps = {
  className?: string;
};

export type HeroTrustSignal = {
  stat: string;
  label: string;
  detail: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  Icon: ComponentType<TrustIconProps>;
};

export const HERO_TRUST_SIGNALS: HeroTrustSignal[] = [
  {
    stat: "100%",
    label: "Client Satisfaction",
    detail: "Trusted delivery across Bangladesh & Malaysia.",
    accent: "#137ece",
    accentSoft: "rgba(19, 126, 206, 0.14)",
    accentBorder: "rgba(19, 126, 206, 0.34)",
    Icon: TrustVerifiedIcon,
  },
  {
    stat: "AI",
    label: "Integrated Workspace",
    detail: "Ship faster with AI-augmented engineering workflows.",
    accent: "#5b4dee",
    accentSoft: "rgba(91, 77, 238, 0.13)",
    accentBorder: "rgba(91, 77, 238, 0.32)",
    Icon: TrustAiIcon,
  },
  {
    stat: "ROI",
    label: "Performance Optimized",
    detail: "Measurable business outcomes from day one.",
    accent: "#0f9b8e",
    accentSoft: "rgba(15, 155, 142, 0.13)",
    accentBorder: "rgba(15, 155, 142, 0.32)",
    Icon: TrustRoiIcon,
  },
  {
    stat: "24/7",
    label: "Aftersale Support",
    detail: "Dedicated support when your systems cannot wait.",
    accent: "#df7a02",
    accentSoft: "rgba(223, 122, 2, 0.14)",
    accentBorder: "rgba(223, 122, 2, 0.34)",
    Icon: TrustSupportIcon,
  },
];
