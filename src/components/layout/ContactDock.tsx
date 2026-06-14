"use client";

import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { BRAND_ASSETS } from "@/constants/brand";
import { TELEGRAM_URL, WHATSAPP_URL } from "@/constants/contact";
import { COOKIE_SESSION_DISMISS_KEY } from "@/constants/cookie";

type DockPhase = "idle" | "ready";

const ENTER_DELAY_MS = 900;
const DOCK_BUTTON_CLASS =
  "btn-icon inline-flex h-10 w-10 shrink-0 rounded-full focus-visible:ring-2 focus-visible:ring-inievo-brand/35 focus-visible:ring-offset-2";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[1.125rem] w-[1.125rem] fill-white"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.884 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function TelegramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="h-[1.125rem] w-[1.125rem] fill-white"
    >
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
    </svg>
  );
}

function DockDivider() {
  return (
    <span
      aria-hidden="true"
      className="dock-action mx-0.5 h-5 w-px shrink-0 bg-inievo-border/70"
    />
  );
}

export function ContactDock() {
  const [phase, setPhase] = useState<DockPhase>("idle");
  const [collapsed, setCollapsed] = useState(false);

  const dismissForSession = useCallback(() => {
    sessionStorage.setItem(COOKIE_SESSION_DISMISS_KEY, "1");
    setCollapsed(true);
  }, []);

  useEffect(() => {
    setPhase("ready");

    const dismissed =
      sessionStorage.getItem(COOKIE_SESSION_DISMISS_KEY) === "1";

    setCollapsed(dismissed);
  }, []);

  const expandDock = () => {
    setCollapsed(false);
  };

  if (phase === "idle") {
    return null;
  }

  const dockShellClass =
    "dock-shell inline-flex items-center rounded-full border border-[rgba(0,24,53,0.08)] bg-white/95 shadow-[0_8px_30px_rgba(0,24,53,0.12)] backdrop-blur-md";

  return (
    <nav
      aria-label="Quick actions"
      className="contact-dock fixed bottom-16 right-4 z-40 sm:bottom-24 sm:right-6"
    >
      <div className="relative flex flex-col items-end">
        {collapsed ? (
          <button
            type="button"
            onClick={expandDock}
            className={`${dockShellClass} p-1 transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]`}
            aria-label="Open quick actions"
          >
            <Image
              src={BRAND_ASSETS.dockLauncher}
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
          </button>
        ) : (
          <div className={`${dockShellClass} px-1 py-1`}>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${DOCK_BUTTON_CLASS} dock-action bg-[#25D366] hover:bg-[#1fb855] focus-visible:ring-[#25D366]/45`}
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon />
            </a>

            <DockDivider />

            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${DOCK_BUTTON_CLASS} dock-action bg-[#229ED9] hover:bg-[#1a8fc8] focus-visible:ring-[#229ED9]/45`}
              aria-label="Chat on Telegram"
            >
              <TelegramIcon />
            </a>

            <DockDivider />

            <Link
              href="/contact"
              className={`${DOCK_BUTTON_CLASS} dock-action overflow-hidden hover:opacity-85`}
              aria-label="Contact Inievo"
            >
              <Image
                src={BRAND_ASSETS.icon}
                alt=""
                width={40}
                height={40}
                className="h-full w-full object-cover"
              />
            </Link>

            <DockDivider />

            <button
              type="button"
              onClick={dismissForSession}
              className={`${DOCK_BUTTON_CLASS} dock-action bg-inievo-section text-inievo-muted hover:bg-inievo-border/50 hover:text-inievo-hero`}
              aria-label="Minimize quick actions"
            >
              <X aria-hidden="true" className="h-4 w-4 stroke-[2.25]" />
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
