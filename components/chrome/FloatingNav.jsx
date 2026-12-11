"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { NAV_LINKS, SECTION_IDS } from "@/lib/content";
import { useActiveSection } from "@/lib/hooks";
import ThemeToggle from "@/components/chrome/ThemeToggle";
import { useLang } from "@/components/providers";

/* Nav mengambang di bawah — tanpa header. Link penting selalu kelihatan,
   sisanya (About/Games/Skills) muncul mulai layar sm. */
const MOBILE_ALWAYS = new Set(["home", "projects", "assistant", "contact"]);

export default function FloatingNav() {
  const active = useActiveSection(SECTION_IDS);
  const { t } = useLang();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <nav
      aria-label={t("nav.main")}
      className="fixed inset-x-0 bottom-0 z-50 flex justify-center px-3 pb-3 print:hidden sm:pb-4"
    >
      <div className="flex max-w-full items-center gap-1 overflow-x-auto no-scrollbar rounded-full border border-line bg-surface/85 p-1.5 shadow-[0_16px_40px_-18px_rgba(0,0,0,0.6)] backdrop-blur-md">
        {NAV_LINKS.map((link) => {
          const isActive = mounted && active === link.id;
          const hideSmall = !MOBILE_ALWAYS.has(link.id);
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={isActive ? "true" : undefined}
              className={`shrink-0 rounded-full px-3 py-1.5 text-[0.78rem] font-medium transition-colors duration-200 ${
                hideSmall ? "hidden sm:inline-block" : ""
              } ${isActive ? "bg-ink text-canvas" : "text-muted hover:text-ink"}`}
            >
              {t(`nav.${link.id}`)}
            </a>
          );
        })}

        <span aria-hidden="true" className="mx-1 hidden h-5 w-px shrink-0 bg-line sm:block" />

        <button
          type="button"
          onClick={() => window.dispatchEvent(new Event("cekael:command"))}
          aria-label="Open command palette (Ctrl + K)"
          title="Command palette · Ctrl/⌘ + K"
          className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted transition-colors hover:text-ink"
        >
          <Search size={15} strokeWidth={1.9} aria-hidden="true" />
        </button>

        <span className="shrink-0">
          <ThemeToggle />
        </span>
      </div>
    </nav>
  );
}