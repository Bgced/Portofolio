"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE, SECTION_IDS } from "@/lib/content";
import { useActiveSection } from "@/lib/hooks";
import ThemeToggle from "@/components/chrome/ThemeToggle";
import { useLang } from "@/components/providers";

/**
 * Header sticky: nama + anchor + toggle tema.
 * Mobile: hamburger yang bisa keyboard (button + Escape) dan nutup
 * sendiri setelah link diklik.
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const { t } = useLang();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between gap-3 px-5 sm:px-7">
        {/* nama */}
        <a href="#home" onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-2.5">
          <span className="relative grid h-9 w-9 place-items-center overflow-hidden rounded-full border border-accent/40 bg-surface">
            <Image src="/photos/photo-7-19e74535.webp" alt="" width={36} height={36} className="h-full w-full object-cover object-top" />
          </span>
          <span className="text-[0.95rem] font-semibold tracking-[-0.01em] text-ink">
            {PROFILE.name}
          </span>
        </a>

        {/* anchor desktop */}
        <nav aria-label={t("nav.main")} className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.filter((link) => link.id !== "home").map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-full px-3 py-1.5 text-[0.84rem] font-medium transition-colors ${
                  isActive ? "bg-accent-soft text-accent" : "text-muted hover:text-ink"
                }`}
              >
                {t(`nav.${link.id}`)}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? t("nav.close") : t("nav.open")}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink md:hidden"
          >
            {open ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* mobile: link disusun ulang biar nggak overflow */}
      <div id="mobile-nav" hidden={!open} className="border-t border-line bg-canvas md:hidden">
        <nav aria-label={t("nav.mobile")} className="mx-auto grid w-full max-w-[1240px] grid-cols-2 gap-1 px-5 py-3 sm:px-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className={`rounded-xl px-3 py-2.5 text-[0.9rem] transition-colors ${
                active === link.id ? "bg-accent-soft text-accent" : "text-muted hover:text-ink"
              }`}
            >
              {t(`nav.${link.id}`)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}