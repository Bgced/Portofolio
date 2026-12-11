"use client";

import { ArrowUpRight, GitBranch } from "lucide-react";
import Image from "next/image";
import { InstagramIcon, LinkedInIcon, MailIcon } from "@/components/Icons";
import { useLang } from "@/components/providers";
import { COUNT } from "@/lib/games";
import { PROFILE, PROJECTS } from "@/lib/content";

/**
 * Hero — nama besar kiri/kanan, foto potret di tengah, tombol sosial
 * bundar di bawah nama. Referensi editorial, komposisi sendiri.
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

  const socialRow = (
    <div className="flex items-center gap-2.5">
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
  );

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-center overflow-hidden pb-16 pt-14 sm:pt-16"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1560px] px-5 sm:px-7">
        <p className="eyebrow">{t("hero.eyebrow")}</p>

        {/* nama besar + foto di tengah; susun ulang di mobile */}
        <div className="mt-7 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
          <div className="flex flex-col items-start gap-5 lg:items-end lg:text-right">
            <h1 className="hero-name" aria-label={PROFILE.name}>
              <span className="block">{t("hero.line1")}</span>
            </h1>
            {socialRow}
          </div>

          <div className="hero-photo">
            <Image
              src="/photos/photo-7-19e74535.webp"
              alt={PROFILE.name}
              width={420}
              height={560}
              priority
              className="h-full w-full object-cover object-top"
            />
            <span aria-hidden="true" className="hero-photo-frame" />
          </div>

          <div className="flex flex-col items-start gap-5 lg:items-start">
            <span className="hero-name" aria-hidden="true">
              <span className="block text-accent">{t("hero.line2")}.</span>
            </span>
            <div className="hero-meta">
              <span className="live-dot" aria-hidden="true" />
              <p>{t("hero.status")}</p>
            </div>
          </div>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-2.5">
          <a href="#projects" className="btn btn-primary">
            {t("hero.seeWork")}
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a href="#playground" className="btn btn-ghost">
            {t("hero.play")}
          </a>
        </div>

        {/* statistik — gaya hero-halo: angka besar + label mono */}
        <dl className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-line pt-6">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dd className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-extrabold leading-none tracking-[-0.04em] text-ink">
                {String(stat.value).padStart(2, "0")}
              </dd>
              <dt className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}