"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";
import { NAV_LINKS, PROFILE, SECTION_IDS } from "@/lib/content";
import { useActiveSection, useScrollLock } from "@/lib/hooks";
import LanguageToggle from "@/components/chrome/LanguageToggle";
import { useLang } from "@/components/providers";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(SECTION_IDS);
  const { t } = useLang();

  useScrollLock(open);

  useEffect(() => {
    let raf = 0;
    const apply = () => {
      raf = 0;
      const next = window.scrollY > 24;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const request = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", request, { passive: true });
    return () => {
      window.removeEventListener("scroll", request);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-line bg-canvas/80 backdrop-blur-md" : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-3 px-4 py-3.5 sm:px-7">
        {/* wordmark */}
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center gap-2.5"
          aria-label={`${PROFILE.name} — ${t("nav.homeLabel")}`}
        >
          <span className="grid h-9 w-9 place-items-center rounded-full border border-line bg-surface font-mono text-[0.68rem] font-semibold text-ink">
            CK
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="flex items-center gap-1.5">
              <span className="live-dot" aria-hidden="true" />
              <span className="text-[0.92rem] font-semibold tracking-[-0.01em] text-ink">
                Cedric Kilian
              </span>
            </span>
            <span className="mt-1 font-mono text-[0.54rem] uppercase tracking-[0.2em] text-muted">
              frontend dev
            </span>
          </span>
        </a>

        {/* pill nav */}
        <nav
          aria-label={t("nav.main")}
          className="hidden items-center gap-1 rounded-full border border-line bg-surface/70 p-1.5 backdrop-blur-md lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`rounded-full px-3.5 py-1.5 text-[0.78rem] font-medium transition-colors duration-200 ${
                  isActive ? "bg-ink text-canvas" : "text-muted hover:text-ink"
                }`}
              >
                {t(`nav.${link.id}`)}
              </a>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("cekael:command"))}
            aria-label="Open command palette (Ctrl + K)"
            title="Command palette · Ctrl/⌘ + K"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/70 text-muted backdrop-blur-md transition-colors hover:border-accent hover:text-accent-2 sm:inline-flex"
          >
            <Search size={15} strokeWidth={1.9} aria-hidden="true" />
          </button>

          <LanguageToggle />

          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-[0.78rem] font-semibold text-canvas transition-transform duration-200 hover:-translate-y-0.5 sm:inline-flex"
          >
            {t("nav.contact")}
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-label={open ? t("nav.close") : t("nav.open")}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/70 text-ink backdrop-blur-md lg:hidden"
          >
            {open ? <X size={17} aria-hidden="true" /> : <Menu size={17} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* mobile drawer */}
      <div
        id="mobile-nav"
        hidden={!open}
        className="mx-4 rounded-3xl border border-line bg-surface/95 p-2 backdrop-blur-md sm:mx-7 lg:hidden"
      >
        <nav aria-label={t("nav.mobile")} className="w-full">
          <ul className="flex flex-col">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3 text-[0.9rem] transition-colors ${
                      isActive ? "bg-ink text-canvas" : "text-muted hover:text-ink"
                    }`}
                  >
                    {t(`nav.${link.id}`)}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-2 flex items-center justify-between gap-3 px-2 pb-1 pt-2">
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary flex-1">
              {t("nav.contact")}
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <LanguageToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}