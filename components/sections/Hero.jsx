"use client";

import { ArrowUpRight, GitBranch } from "lucide-react";
import Image from "next/image";
import { InstagramIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { useLang } from "@/components/providers";
import { COUNT } from "@/lib/games";
import { PROFILE, PROJECTS } from "@/lib/content";

/**
 * Hero — referensi porto: label bernomor + garis, judul rata kiri dua
 * baris (baris kedua outline), foto di kolom kanan (bukan di tengah).
 */
const SOCIALS = [
  { key: "github", label: "GitHub", href: PROFILE.github, Icon: GitBranch },
  { key: "linkedin", label: "LinkedIn", href: PROFILE.linkedin, Icon: LinkedInIcon },
  { key: "instagram", label: "Instagram", href: PROFILE.instagram, Icon: InstagramIcon },
  { key: "mail", label: "Email", href: `mailto:${PROFILE.email}`, Icon: MailIcon },
];

export default function Hero() {
  const { t } = useLang();

  const liveProjects = PROJECTS.filter((project) => project.status === "LIVE").length;
  const stats = [
    { value: liveProjects, label: t("hero.statProjects") },
    { value: COUNT.games, label: t("hero.statGames") },
    { value: COUNT.tools, label: t("hero.statTools") },
  ];

  return (
    <section id="home" className="relative w-full">
      <div className="mx-auto w-full max-w-[1240px] px-5 pb-16 pt-24 sm:px-7 sm:pt-28 lg:px-10">
        {/* label + garis pemisah */}
        <div className="flex items-center gap-4">
          <p className="eyebrow">
            <span className="eyebrow-index">01 —</span>
            {t("hero.eyebrow")}
          </p>
          <span aria-hidden="true" className="h-px flex-1 bg-line" />
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          {/* kiri: judul & copy, rata kiri */}
          <div className="min-w-0">
            <div className="hero-name-wrap">
              <span aria-hidden="true" className="hero-name-glow" />
              <h1 className="hero-name relative z-10" aria-label={PROFILE.name}>
                <span className="block">{t("hero.line1")}</span>
                <span className="hero-outline block">{t("hero.line2")}.</span>
              </h1>
            </div>

            <p className="mt-4 text-[1.05rem] font-semibold text-ink">Front-End Developer</p>

            <p className="mt-3 max-w-[52ch] text-[1rem] leading-relaxed text-muted">
              {t("hero.status")}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <a href="#projects" className="btn btn-primary">
                {t("hero.seeWork")}
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href="#playground" className="btn btn-ghost">
                {t("hero.play")}
              </a>
            </div>

            {/* statistik: angka besar + label mono */}
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="font-display text-[clamp(1.8rem,4vw,2.6rem)] font-extrabold leading-none tracking-[-0.04em] text-ink">
                    {String(stat.value).padStart(2, "0")}
                  </dd>
                  <dt className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>
          </div>

          {/* kanan: foto — kolom kanan, rata kanan, bukan di tengah */}
          <div className="min-w-0 lg:pt-4">
            <div className="hero-photo ml-auto">
              <Image
                src="/photos/photo-7-19e74535.webp"
                alt={PROFILE.name}
                fill
                sizes="(min-width: 1024px) 420px, 92vw"
                priority
                className="h-full w-full object-cover object-top"
              />
              <div className="hero-photo-frame" aria-hidden="true" />
              <div className="absolute inset-x-0 bottom-0 z-10 p-4">
                <p className="text-[0.8rem] text-accent-2">{t("about.available")}</p>
                <p className="mt-1 text-[1.05rem] font-semibold leading-tight text-white">
                  {PROFILE.name}
                </p>
                <p className="mt-0.5 text-[0.82rem] text-white/75">{PROFILE.role}</p>
              </div>
            </div>

            {/* sosial: lingkaran ikon, rata kanan */}
            <div className="mt-5 flex flex-wrap justify-start gap-2.5 lg:justify-end">
              {SOCIALS.map(({ key, label, href, Icon }) => (
                <a
                  key={key}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="social-circle"
                >
                  <Icon width={18} height={18} strokeWidth={1.8} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}