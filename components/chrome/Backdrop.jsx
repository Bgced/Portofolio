"use client";

import { useEffect, useRef } from "react";

/**
 * Backdrop scroll: bintang, garis grid, dan cincin orbit yang bergerak
 * halus ngikutin scroll. Cuma `transform` + satu rAF per frame, jadi
 * tetap 60fps dan nggak bikin repaint.
 */
export default function Backdrop() {
  const ref = useRef(null);

  useEffect(() => {
    let raf = 0;
    const apply = () => {
      raf = 0;
      const el = ref.current;
      if (!el) return;
      el.style.setProperty("--sy", String(window.scrollY));
    };
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(apply);
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="backdrop">
      <span className="backdrop-stars" />
      <span className="backdrop-grid" />
      <span className="backdrop-orbit" />
      <span className="backdrop-orbit backdrop-orbit--2" />
    </div>
  );
}