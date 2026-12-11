import { MARQUEE } from "@/lib/content";

/** Strip marquee — server component, animasi murni CSS.
 *  Terima `items` sendiri atau fallback ke stack teknologi. */
export default function Marquee({ items = MARQUEE, reverse = false, duration = 48 }) {
  const list = [...items, ...items];

  return (
    <div
      className="relative overflow-hidden border-y py-3.5"
      style={{
        borderColor: "var(--line-soft)",
        background: "color-mix(in srgb, var(--surface) 45%, transparent)",
      }}
    >
      <div
        className="marquee-track items-center gap-6 whitespace-nowrap"
        style={{ animationDuration: `${duration}s`, animationDirection: reverse ? "reverse" : "normal" }}
      >
        {list.map((item, index) => (
          <span
            key={`${item}-${index}`}
            className="flex items-center gap-6 text-[clamp(1.05rem,2.4vw,1.9rem)] font-semibold tracking-[-0.01em] text-ink"
          >
            {item}
            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          </span>
        ))}
      </div>
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28"
        style={{ background: "var(--bg)" }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28"
        style={{ background: "var(--bg)" }}
      />
    </div>
  );
}
