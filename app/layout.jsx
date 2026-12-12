import localFont from "next/font/local";
import "./globals.css";
import { Providers } from "@/components/providers";
import ThemeProviderClient from "@/components/theme-provider";
import Header from "@/components/chrome/Header";
import Footer from "@/components/chrome/Footer";
import BackToTop from "@/components/chrome/BackToTop";
import CommandPalette from "@/components/chrome/CommandPalette";
import DevOverlay from "@/components/chrome/DevOverlay";
import Backdrop from "@/components/chrome/Backdrop";

// Font di-host sendiri (variable, subset latin) supaya build tidak pernah
// gagal karena request ke fonts.googleapis.com, dan first paint lebih cepat.
const instrument = localFont({
  src: "./fonts/instrument-sans-latin.woff2",
  variable: "--font-instrument",
  display: "swap",
  weight: "400 700",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});
const plex400 = localFont({
  src: "./fonts/ibm-plex-mono-400-latin.woff2",
  variable: "--font-plex-400",
  display: "swap",
  weight: "400",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
});
const sora = localFont({
  src: "./fonts/sora-latin.woff2",
  variable: "--font-sora",
  display: "swap",
  weight: "400 800",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});
const plex600 = localFont({
  src: "./fonts/ibm-plex-mono-600-latin.woff2",
  variable: "--font-plex-600",
  display: "swap",
  weight: "600",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
});

const SITE_URL = "https://cekael.my.id";
const SITE_TITLE = "Cedric Kilian — Front-End Developer Portfolio";
const SITE_DESC =
  "Cedric Kilian, front-end developer and Electrical Engineering student at UNY. I build sites that run smooth on cheap phones, plus interactive tools for electrical concepts.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESC,
  keywords: [
    "Cedric Kilian",
    "Cekael",
    "front-end developer",
    "portfolio",
    "Next.js",
    "React",
    "Tailwind CSS",
    "Three.js",
    "React Three Fiber",
  ],
  authors: [{ name: "Cedric Kilian" }],
  alternates: {
    canonical: SITE_URL,
    languages: {
      "en-US": SITE_URL,
      "id-ID": SITE_URL,
    },
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESC,
    type: "website",
    locale: "en_US",
    alternateLocale: ["id_ID"],
    url: SITE_URL,
    siteName: "Cedric Kilian",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESC,
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon180.png", sizes: "180x180", type: "image/png" },
    ],
    apple: "/favicon180.png",
  },
};

export const viewport = {
  // default dark; ThemeProviderClient meng-update meta ini saat tema berubah
  themeColor: "#060608",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="id"
      suppressHydrationWarning
      className={`${instrument.variable} ${sora.variable} ${plex400.variable} ${plex600.variable}`}
    >
      <head>
        {/* Shim esbuild keepNames: script inline next-themes manggil __name() */}
        <script
          dangerouslySetInnerHTML={{ __html: "window.__name=window.__name||function(f){return f};" }}
        />
      </head>
      <body className="min-h-screen overflow-x-hidden bg-canvas text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Cedric Kilian",
              url: SITE_URL,
              jobTitle: "Front-End Developer",
              description:
                "Front-end developer and Electrical Engineering student at UNY.",
              sameAs: [
                "https://github.com/bgced",
                "https://www.linkedin.com/in/cedric-kilian-lasmana",
                "https://instagram.com/cekaaell",
              ],
            }),
          }}
        />
        <ThemeProviderClient>
          <div className="celestial-bg" aria-hidden="true" />
          <Backdrop />
          <Providers>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:border focus:border-accent focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
            >
              Lewati ke konten utama
            </a>

            <Header />
            <main id="main-content" className="relative z-10">
              {children}
            </main>
            <Footer />
            <BackToTop />
            <CommandPalette />
            <DevOverlay />
          </Providers>
        </ThemeProviderClient>
      </body>
    </html>
  );
}