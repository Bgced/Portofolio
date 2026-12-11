"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import CekaelAI from "@/components/playground/CekaelAI";
import { useLang } from "@/components/providers";

/** Asisten AI: chat yang sama dengan /api/chat + fallback brain lokal. */
export default function Assistant() {
  const { t } = useLang();

  return (
    <section id="assistant" className="section-shell">
      <SectionHeading
        index="04"
        kicker={t("assistant.kicker")}
        title={t("assistant.title")}
        accent={t("assistant.accent")}
        intro={t("assistant.intro")}
      />
      <CekaelAI />
    </section>
  );
}