"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, MessageCircle, X } from "lucide-react";
import { QRCodeCanvas } from "qrcode.react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import ContactForm from "@/components/sections/ContactForm";
import { PROFILE, SOCIALS } from "@/lib/content";
import { useLang } from "@/components/providers";
import { useToast } from "@/components/ui/ToastProvider";
import CvButton from "@/components/chrome/CvButton";
import {
  ArrowUpRight,
  Briefcase,
  Camera,
  Check,
  Copy,
  GitBranch,
  QrCode,
} from "lucide-react";

const ICONS = {
  mail: Mail,
  whatsapp: MessageCircle,
  linkedin: Briefcase,
  github: GitBranch,
  instagram: Camera,
};

const VCARD = [
  "BEGIN:VCARD",
  "VERSION:3.0",
  "N:Lasmana;Cedric Kilian;;;",
  "FN:Cedric Kilian",
  "ORG:Universitas Negeri Yogyakarta",
  "TITLE:Front-End Developer",
  "TEL;TYPE=CELL:+628****7113",
  "EMAIL:cekaell3@gmail.com",
  "URL:https://cekael.vercel.app",
  "END:VCARD",
].join("\n");

/**
 * Contact — gaya editorial: alamat email besar sebagai jangkar, sosial
 * bundar di baris, form di panel kanan. Tanpa kartu HUD.
 */
export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);
  const timerRef = useRef(null);
  const { t, lang } = useLang();
  const { toast } = useToast();
  const en = lang === "en";

  useEffect(() => () => clearTimeout(timerRef.current), []);

  useEffect(() => {
    if (!qrOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setQrOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [qrOpen]);

  const copyEmail = async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      const field = document.createElement("textarea");
      try {
        field.value = PROFILE.email;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      } finally {
        if (field.parentNode) field.parentNode.removeChild(field);
      }
    }

    if (!ok) {
      toast({ title: en ? "Couldn't copy the email" : "Gagal nyalin email", description: PROFILE.email, variant: "error" });
      return;
    }
    setCopied(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2200);
    toast({ title: en ? "Email copied!" : "Email tersalin!", description: PROFILE.email, variant: "success" });
  };

  return (
    <section id="contact" className="section-shell">
      <SectionHeading
        index="06"
        kicker={t("contact.kicker")}
        title={t("contact.title")}
        accent={t("contact.accent")}
        intro={t("contact.intro")}
      />

      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        {/* kiri: ajakan + email besar + sosial */}
        <Reveal>
          <p className="text-[0.9rem] text-muted">{t("contact.coin")}</p>

          <a
            href={`mailto:${PROFILE.email}`}
            className="mt-3 block break-all font-display text-[clamp(1.5rem,4vw,2.9rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-ink transition-colors hover:text-accent"
          >
            {PROFILE.email}
          </a>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">
              <Mail size={15} aria-hidden="true" />
              {t("contact.send")}
            </a>
            <a
              href={`${PROFILE.whatsapp}?text=${encodeURIComponent(
                en ? "Hi Cedric, I saw your portfolio and wanted to talk." : "Hi Cedric, aku lihat portfolio kamu dan mau ngobrol."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <MessageCircle size={15} aria-hidden="true" />
              WhatsApp
            </a>
          </div>

          {/* sosial: lingkaran ikon */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {SOCIALS.map((social) => {
              const Icon = ICONS[social.icon] ?? Mail;
              const external = social.href.startsWith("http");
              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={`${social.label} — ${social.value}`}
                  title={`${social.label} · ${social.value}`}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="social-circle"
                >
                  <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
                </a>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-2.5 border-t border-line-soft pt-6">
            <button type="button" onClick={copyEmail} aria-live="polite" className="btn btn-ghost !px-3.5 !py-2 !text-[0.78rem]">
              {copied ? <Check size={13} aria-hidden="true" className="text-ok" /> : <Copy size={13} aria-hidden="true" />}
              {copied ? (en ? "Copied!" : "Tersalin!") : en ? "Copy email" : "Copy email"}
            </button>
            <button type="button" onClick={() => setQrOpen(true)} className="btn btn-ghost !px-3.5 !py-2 !text-[0.78rem]">
              <QrCode size={13} aria-hidden="true" />
              {en ? "Scan my contact QR" : "Scan QR kontak"}
            </button>
            <CvButton en={en} className="btn btn-ghost !px-3.5 !py-2 !text-[0.78rem]" />
          </div>
        </Reveal>

        {/* kanan: form */}
        <Reveal delay={80}>
          <div className="rounded-[26px] border border-line-soft p-5 sm:p-7">
            <ContactForm />
          </div>
        </Reveal>
      </div>

      {/* modal QR kontak */}
      {qrOpen ? (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-canvas/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={en ? "Contact QR code" : "QR kontak Cekael"}
          onClick={(event) => {
            if (event.target === event.currentTarget) setQrOpen(false);
          }}
        >
          <div className="relative w-full max-w-sm rounded-[24px] border border-line bg-surface p-5 text-center">
            <button
              type="button"
              onClick={() => setQrOpen(false)}
              aria-label={en ? "Close QR" : "Tutup QR"}
              className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full border border-line-soft text-muted transition-colors hover:border-line hover:text-ink"
            >
              <X size={14} aria-hidden="true" />
            </button>

            <p className="mono-label">{en ? "contact card" : "kartu kontak"}</p>
            <h3 className="mt-2 text-lg font-semibold text-ink">{PROFILE.name}</h3>
            <p className="mt-1 text-[0.76rem] text-muted">{PROFILE.role}</p>

            <div className="mx-auto mt-4 w-fit rounded-xl border border-line bg-white p-3">
              <QRCodeCanvas value={VCARD} size={208} level="M" marginSize={4} bgColor="#FFFFFF" fgColor="#000000" />
            </div>

            <p className="mt-3 text-[0.78rem] leading-relaxed text-muted">
              {en ? "Scan with your phone camera to save the contact." : "Scan pakai kamera HP buat simpan kontaknya."}
            </p>

            <div className="mt-4 flex flex-col gap-2">
              <button type="button" onClick={() => setQrOpen(false)} className="btn btn-primary w-full !py-2.5 !text-[0.78rem]">
                <ArrowUpRight size={13} aria-hidden="true" />
                {en ? "Done" : "Selesai"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}