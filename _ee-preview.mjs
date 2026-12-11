// language: JS (node), file: _ee-preview.mjs, run: node _ee-preview.mjs (repo root)
// Preview Electrical: foto asli dari situs + copy editorial, SVG overlay -> webp.
import sharp from "sharp";

const W = 1200;
const H = 750;

const photo = await sharp("public/work/ee/panel-distribusi.jpg")
  .resize(400, 533, { fit: "cover" })
  .toBuffer();

const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="#0B0B0E"/>
  <g opacity="0.5" stroke="#26262B" stroke-width="1">
    <line x1="0" y1="120" x2="${W}" y2="120"/>
    <line x1="0" y1="640" x2="${W}" y2="640"/>
  </g>
  <circle cx="60" cy="62" r="10" fill="#2E2E33"/>
  <circle cx="94" cy="62" r="10" fill="#2E2E33"/>
  <circle cx="128" cy="62" r="10" fill="#2E2E33"/>
  <rect x="170" y="42" width="460" height="40" rx="20" fill="#15151A" stroke="#26262B"/>
  <text x="196" y="68" font-family="monospace" font-size="20" fill="#9BA1AC">electrical.cekael.my.id</text>

  <rect x="70" y="180" width="64" height="8" rx="4" fill="#4ADE9B"/>
  <text x="70" y="330" font-family="sans-serif" font-weight="800" font-size="86" fill="#F5F5F7">Electrical</text>
  <text x="70" y="420" font-family="sans-serif" font-weight="800" font-size="86" fill="#4ADE9B">Engineering</text>
  <text x="70" y="480" font-family="sans-serif" font-size="30" fill="#9BA1AC">Gardu induk, panel distribusi,</text>
  <text x="70" y="522" font-family="sans-serif" font-size="30" fill="#9BA1AC">proteksi motor &amp; standar PUIL 2021</text>

  <rect x="70" y="560" width="220" height="54" rx="27" fill="#4ADE9B"/>
  <text x="104" y="596" font-family="sans-serif" font-weight="700" font-size="24" fill="#06110B">LIVE SITE</text>

  <rect x="736" y="136" width="408" height="541" rx="18" fill="#101013" stroke="#2A2A2F"/>
</svg>`);

await sharp(overlay)
  .composite([{ input: photo, left: 740, top: 140 }])
  .webp({ quality: 86 })
  .toFile("public/work/electrical-cekael.webp");

console.log("public/work/electrical-cekael.webp");