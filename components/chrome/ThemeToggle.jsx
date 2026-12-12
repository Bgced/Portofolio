"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "cekael.theme.v1";

/**
 * Toggle dark / white. Default gelap (AMOLED-friendly), preferensi disimpan
 * di localStorage, diterapkan sebagai <html data-theme="...">.
 * Pre-paint script di root layout baca key yang sama biar nggak ada kedip.
 */
export default function ThemeToggle() {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") setTheme(saved);
    } catch {
      /* private mode — pakai default */
    }
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* private mode */
    }
    window.dispatchEvent(new CustomEvent("cekael:theme", { detail: next }));
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to white mode" : "Switch to dark mode"}
      title={isDark ? "White mode" : "Dark mode"}
      className="grid h-10 w-10 place-items-center rounded-full border border-line bg-surface/70 text-ink backdrop-blur-md transition-colors hover:border-accent hover:text-accent-2"
    >
      {isDark ? (
        <Sun size={16} strokeWidth={1.8} aria-hidden="true" />
      ) : (
        <Moon size={16} strokeWidth={1.8} aria-hidden="true" />
      )}
    </button>
  );
}