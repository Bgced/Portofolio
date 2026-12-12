"use client";

import { useEffect } from "react";
import { ThemeProvider, useTheme } from "next-themes";

/** meta theme-color ikut tema aktif (default statis ada di viewport export). */
function ThemeColorMeta() {
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    meta.setAttribute("content", resolvedTheme === "light" ? "#F4FBFC" : "#05080B");
  }, [resolvedTheme]);

  return null;
}

/**
 * Pembungkus next-themes: attribute="class", defaultTheme="system",
 * enableSystem. Script anti-kedip disuntik otomatis next-themes.
 */
export default function ThemeProviderClient({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
      <ThemeColorMeta />
    </ThemeProvider>
  );
}