// language: JS (node), file: _previews.mjs, run: node _previews.mjs (repo root)
// Generate preview images for work cards: SVG -> webp via sharp.
import sharp from "sharp";
import { mkdir } from "fs/promises";

const W = 1200;
const H = 750;

const items = [
  {
    out: "public/work/ilikepdf.webp",
    url: "ilikepdf.cekael.my.id",
    title: "iLikePDF",
    sub: "Convert files & photos to PDF in your browser",
    accent: "#7C86FF",
    glyph: "doc",
  },
  {
    out: "public/work/electrical.webp",
    url: "electrical.cekael.my.id",
    title: "Electrical Lab",
    sub: "Kalkulasi &amp; visualisasi kelistrikan real-time",
    accent: "#4ADE9B",
    glyph: "wave",
  },
  {
    out: "public/work/portfolio-3d.webp",
    url: "cekael.vercel.app",
    title: "Portfolio 3D",
    sub: "Next.js + Three.js, latar 3D ngikut scroll",
    accent: "#7C86FF",
    glyph: "cube",
  },
  {
    out: "public/work/sela-coffee.webp",
    url: "selakopi.vercel.app",
    title: "SELA Coffee",
    sub: "Website kedai kopi 24 jam",
    accent: "#F5A524",
    glyph: "cup",
  },
  {
    out: "public/work/portfolio-v1.webp",
    url: "kaelyean.netlify.app",
    title: "Portfolio v1",
    sub: "Arsip — HTML, CSS, JavaScript",
    accent: "#9BA1AC",
    glyph: "code",
  },
];

function glyph(kind, accent) {
  const s = `stroke="${accent}" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  if (kind === "doc") {
    return `
      <rect x="880" y="200" width="200" height="260" rx="18" ${s}/>
      <path d="M1080 200 v70 h70" ${s}/>
      <path d="M920 320 h120 M920 370 h120 M920 420 h70" ${s}/>
      <circle cx="980" cy="560" r="70" ${s}/>
      <path d="M945 560 h70 M980 525 v70" ${s}/>`;
  }
  if (kind === "wave") {
    return `
      <path d="M840 360 q60 -120 120 0 t120 0 t120 0" ${s}/>
      <circle cx="960" cy="240" r="46" ${s}/>
      <path d="M960 286 v70 M914 240 h-70 M1006 240 h60" ${s}/>
      <path d="M860 520 h240 M860 570 h240" ${s}/>`;
  }
  if (kind === "cube") {
    return `
      <path d="M960 220 l150 86 v172 l-150 86 -150 -86 v-172 z" ${s}/>
      <path d="M810 306 l150 86 150 -86 M960 392 v172" ${s}/>`;
  }
  if (kind === "cup") {
    return `
      <path d="M860 300 h180 v120 a90 90 0 0 1 -180 0 z" ${s}/>
      <path d="M1040 330 a50 50 0 0 1 0 80" ${s}/>
      <path d="M900 250 q20 -30 0 -60 M960 250 q20 -30 0 -60 M1020 250 q20 -30 0 -60" ${s}/>
      <path d="M870 500 h160" ${s}/>`;
  }
  return `
    <path d="M900 300 l-70 60 70 60 M1020 300 l70 60 -70 60" ${s}/>
    <path d="M980 280 l-40 160" ${s}/>`;
}

function svg(item) {
  const esc = (s) => s.replace(/&(?!(amp|lt|gt|quot|#\d+);)/g, "&amp;");
  const sub = esc(item.sub);
  const url = esc(item.url);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#0B0B0E"/>
  <g opacity="0.5" stroke="#26262B" stroke-width="1">
    <line x1="0" y1="120" x2="${W}" y2="120"/>
    <line x1="0" y1="640" x2="${W}" y2="640"/>
  </g>
  <!-- browser chrome -->
  <circle cx="60" cy="62" r="10" fill="#2E2E33"/>
  <circle cx="94" cy="62" r="10" fill="#2E2E33"/>
  <circle cx="128" cy="62" r="10" fill="#2E2E33"/>
  <rect x="170" y="42" width="460" height="40" rx="20" fill="#15151A" stroke="#26262B"/>
  <text x="196" y="68" font-family="monospace" font-size="20" fill="#9BA1AC">${url}</text>
  <!-- copy -->
  <rect x="70" y="180" width="64" height="8" rx="4" fill="${item.accent}"/>
  <text x="70" y="330" font-family="sans-serif" font-weight="800" font-size="96" fill="#F5F5F7">${item.title}</text>
  <text x="70" y="400" font-family="sans-serif" font-size="34" fill="#9BA1AC">${sub}</text>
  <rect x="70" y="560" width="220" height="54" rx="27" fill="${item.accent}"/>
  <text x="104" y="596" font-family="sans-serif" font-weight="700" font-size="24" fill="#0A0B1E">LIVE SITE</text>
  ${glyph(item.glyph, item.accent)}
</svg>`;
}

await mkdir("public/work", { recursive: true });
for (const item of items) {
  await sharp(Buffer.from(svg(item))).webp({ quality: 86 }).toFile(item.out);
  console.log(item.out);
}