"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import { PROJECTS } from "@/lib/content";
import { PROJECTS_EN } from "@/lib/content-en";
import { useLang } from "@/components/providers";

/**
 * Work — image-led, tanpa kartu: gambar besar, judul, deskripsi, link.
 * Komposisi referensi editorial, konten sendiri.
 */
export default function Projects() {
  const { t, lang } = useLang();
  const en = lang === "en";
  const list = PROJECTS.map((project) =>
    en ? { ...project, ...(PROJECTS_EN[project.id] ?? {}) } : project
  );
  const featured = list.find((project) => project.featured) ?? list[0];
  const rest = list.filter((project) => project.id !== featured.id);

  return (
    <section id="projects" className="section-shell">
      <SectionHeading
        index="01"
        kicker={t("projects.kicker")}
        title={t("projects.title")}
        accent={t("projects.accent")}
        intro={t("projects.intro")}
      />

      {/* featured: gambar lebar + judul besar di bawahnya */}
      <Reveal className="group">
        <a
          href={featured.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-[26px] border border-line-soft"
        >
          <Image
            src={`/work/${featured.id}.webp`}
            alt={`${featured.title} — screenshot`}
            width={1200}
            height={750}
            sizes="(min-width: 1024px) 1100px, 100vw"
            priority
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </a>
        <div className="mt-6 grid gap-4 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
          <div>
            <p className="text-[0.82rem] text-muted">
              {featured.year} · {featured.status === "LIVE" ? (en ? "Live" : "Live") : en ? "Archive" : "Arsip"}
            </p>
            <h3 className="mt-2 max-w-[22ch] text-[clamp(1.7rem,3.4vw,2.8rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink">
              {featured.title}
            </h3>
          </div>
          <div>
            <p className="max-w-[54ch] text-[0.95rem] leading-relaxed text-muted">{featured.desc}</p>
            <ul className="mt-4 flex flex-col gap-1.5">
              {featured.highlights?.map((item) => (
                <li key={item} className="text-[0.88rem] text-muted">
                  — {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.82rem] text-muted">{featured.tags.join(" · ")}</p>
            <div className="mt-5 flex flex-wrap items-center gap-4">
              <a
                href={featured.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[0.92rem] font-semibold text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent"
              >
                {t("projects.cta")}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <Link
                href={`/work/${featured.id}`}
                className="text-[0.92rem] font-medium text-muted transition-colors hover:text-ink"
              >
                Detail
              </Link>
            </div>
          </div>
        </div>
      </Reveal>

      {/* project lain: grid dua kolom, gambar di atas */}
      <div className="mt-14 grid gap-10 sm:grid-cols-2 sm:gap-8">
        {rest.map((project, index) => (
          <Reveal key={project.id} delay={index * 60}>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="overflow-hidden rounded-[22px] border border-line-soft bg-surface-2">
                {project.hasShot === false ? (
                  <div className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 text-center">
                    <span className="font-mono text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                      {project.code}
                    </span>
                    <span className="text-[0.86rem] text-muted">
                      {en ? "Site is offline — no screenshot" : "Situsnya sudah offline — tanpa screenshot"}
                    </span>
                  </div>
                ) : (
                  <Image
                    src={`/work/${project.id}.webp`}
                    alt={`${project.title} — screenshot`}
                    width={1200}
                    height={750}
                    sizes="(min-width: 1024px) 540px, 100vw"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[0.82rem] text-muted">
                    {project.year} ·{" "}
                    {project.status === "LIVE" ? (en ? "Live" : "Live") : en ? "Archive" : "Arsip"}
                  </p>
                  <h3 className="mt-1.5 text-[1.25rem] font-semibold leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-[46ch] text-[0.88rem] leading-relaxed text-muted">
                    {project.desc}
                  </p>
                  <p className="mt-2.5 text-[0.8rem] text-muted/80">{project.tags.join(" · ")}</p>
                </div>
                <ArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-accent"
                />
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      {/* antrian project */}
      <p className="mt-12 border-t border-line-soft pt-5 text-[0.88rem] text-muted">
        {t("projects.next")}
      </p>
    </section>
  );
}