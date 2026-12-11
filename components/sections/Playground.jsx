"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "@/components/providers";
import { GAMES, TOOLS, COUNT, CATALOG_BY_ID } from "@/lib/games";
import GameModal from "@/components/playground/GameModal";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/** Baris list — tanpa kartrid: judul, deskripsi, hint, panah. */
function Row({ item, onOpen, label }) {
  return (
    <li>
      <button
        type="button"
        onClick={() => onOpen(item)}
        className="group flex w-full items-center gap-4 border-b border-line-soft px-1 py-4 text-left"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-[1.05rem] font-semibold tracking-[-0.01em] text-ink transition-colors group-hover:text-accent">
            {item.title}
          </span>
          <span className="mt-1 block text-[0.86rem] leading-relaxed text-muted">{item.desc}</span>
        </span>
        <span className="hidden shrink-0 text-[0.76rem] text-muted sm:block">{item.hint ?? item.kind}</span>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-accent group-hover:text-accent">
          <ArrowUpRight size={15} aria-hidden="true" />
        </span>
        <span className="sr-only">{label}</span>
      </button>
    </li>
  );
}

/**
 * Playground — daftar baris: games & tools, satu modal buat semuanya.
 */
export default function Playground() {
  const { t } = useLang();
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const onPlay = (event) => {
      const id = event?.detail?.id;
      if (id && CATALOG_BY_ID[id]) setOpenId(id);
    };
    window.addEventListener("cekael:play", onPlay);
    return () => window.removeEventListener("cekael:play", onPlay);
  }, []);

  return (
    <section id="playground" className="section-shell">
      <SectionHeading
        index="02"
        kicker={t("playground.kicker")}
        title={t("playground.title")}
        accent={t("playground.accent")}
        intro={t("playground.intro", { games: COUNT.games, tools: COUNT.tools })}
      />

      <Reveal>
        <p className="mono-label">{t("playground.gamesHeading")}</p>
        <ul className="mt-3 border-t border-line-soft">
          {GAMES.map((item) => (
            <Row key={item.id} item={item} onOpen={(entry) => setOpenId(entry.id)} label={t("playground.play")} />
          ))}
        </ul>
      </Reveal>

      <Reveal delay={80} className="mt-10">
        <p className="mono-label">{t("playground.toolsHeading")}</p>
        <ul className="mt-3 border-t border-line-soft">
          {TOOLS.map((item) => (
            <Row key={item.id} item={item} onOpen={(entry) => setOpenId(entry.id)} label={t("playground.open")} />
          ))}
        </ul>
      </Reveal>

      <p className="mt-6 text-[0.82rem] text-muted">
        {t("playground.note")} · {t("playground.allLocal")}
      </p>

      <GameModal openId={openId} onClose={() => setOpenId(null)} />
    </section>
  );
}