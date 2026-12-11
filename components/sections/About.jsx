"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import PhotoSlideshow from "@/components/sections/PhotoSlideshow";
import Reveal from "@/components/ui/Reveal";
import { PROFILE } from "@/lib/content";
import { useLang } from "@/components/providers";

const FACTS = [
  { labelKey: "about.focus", valueKey: "about.focusValue" },
  { labelKey: "about.statusLabel", valueKey: "about.statusValue" },
  { labelKey: "about.interestLabel", valueKey: "about.interestValue" },
  { labelKey: "about.workLabel", valueKey: "about.workValue" },
];

const HOW = [
  { titleKey: "about.how1Title", bodyKey: "about.how1" },
  { titleKey: "about.how2Title", bodyKey: "about.how2" },
  { titleKey: "about.how3Title", bodyKey: "about.how3" },
];

/**
 * About — editorial: pernyataan besar + foto lebar, tanpa kartu.
 * Kiri: copy & meta, kanan: slideshow foto.
 */
export default function About() {
  const { t } = useLang();

  return (
    <section id="about" className="section-shell">
      <SectionHeading
        index="01"
        kicker={t("about.kicker")}
        title={t("about.title")}
        accent={t("about.accent")}
        intro={t("about.intro")}
      />

      <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <Reveal>
          <p className="max-w-[30ch] text-[clamp(1.4rem,2.6vw,2.15rem)] font-semibold leading-[1.3] tracking-[-0.025em] text-ink">
            {t("about.p1")}
          </p>
          <p className="mt-6 max-w-[62ch] text-[0.98rem] leading-relaxed text-muted">{t("about.p2")}</p>
          <p className="mt-3 max-w-[62ch] text-[0.98rem] leading-relaxed text-muted">{t("about.p3")}</p>

          <dl className="mt-9 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line-soft pt-7 sm:grid-cols-4">
            {FACTS.map((fact) => (
              <div key={fact.labelKey}>
                <dt className="text-[0.78rem] text-muted">{t(fact.labelKey)}</dt>
                <dd className="mt-1.5 text-[0.95rem] font-medium leading-snug text-ink">
                  {t(fact.valueKey)}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={80}>
          <div className="relative h-full min-h-[24rem] overflow-hidden rounded-[26px] border border-line-soft bg-canvas">
            <PhotoSlideshow />
            <div aria-hidden="true" className="photo-scrim" />
            <div className="absolute inset-x-0 bottom-0 p-5">
              <p className="text-[0.82rem] text-accent-2">{t("about.available")}</p>
              <p className="mt-1 text-[1.15rem] font-semibold leading-tight text-ink">{PROFILE.name}</p>
              <p className="mt-1 text-[0.85rem] text-muted">{PROFILE.role}</p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* cara kerja */}
      <div className="mt-14 grid gap-8 border-t border-line-soft pt-9 sm:grid-cols-3 sm:gap-10">
        {HOW.map((row, index) => (
          <Reveal key={row.titleKey} delay={index * 60}>
            <p className="text-[1rem] font-semibold text-ink">{t(row.titleKey)}</p>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">{t(row.bodyKey)}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}