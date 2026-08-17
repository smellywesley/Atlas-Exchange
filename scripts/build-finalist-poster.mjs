import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { PDFDocument } from "pdf-lib";

const root = process.cwd();
const outputDir = path.join(root, "poster");
const width = 2480;
const height = 3508;
const universityImage = (name) => path.join(root, "public", "images", "universities", name);

const assets = {
  earth: await pngDataUri(path.join(root, "public", "textures", "earth-blue-marble.png")),
  seoul: await pngDataUri(universityImage("seoul-national-university.webp")),
  ucl: await pngDataUri(universityImage("university-college-london.webp")),
  eth: await pngDataUri(universityImage("eth-zurich.webp")),
  stanford: await pngDataUri(universityImage("stanford-university.webp"))
};

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="heroShade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#061211"/>
      <stop offset="0.58" stop-color="#061211" stop-opacity="0.93"/>
      <stop offset="1" stop-color="#061211" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="photoShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.42" stop-color="#061211" stop-opacity="0"/>
      <stop offset="1" stop-color="#061211" stop-opacity="0.96"/>
    </linearGradient>
    <clipPath id="hero"><rect x="0" y="0" width="2480" height="980"/></clipPath>
    <clipPath id="campus1"><rect x="150" y="1360" width="510" height="540" rx="8"/></clipPath>
    <clipPath id="campus2"><rect x="700" y="1290" width="510" height="610" rx="8"/></clipPath>
    <clipPath id="campus3"><rect x="1250" y="1360" width="510" height="540" rx="8"/></clipPath>
    <clipPath id="campus4"><rect x="1800" y="1290" width="530" height="610" rx="8"/></clipPath>
    <style>
      .display{font-family:Arial,sans-serif;font-weight:700;fill:#f6f8f7;letter-spacing:0}
      .body{font-family:Arial,sans-serif;fill:#cad3d1;letter-spacing:0}
      .mono{font-family:'Arial Narrow',Arial,sans-serif;font-weight:700;fill:#6ee1ee;letter-spacing:3px}
      .rule{stroke:#2d4b48;stroke-width:3}
    </style>
  </defs>

  <rect width="2480" height="3508" fill="#061211"/>
  <g opacity="0.16">
    ${Array.from({ length: 13 }, (_, i) => `<line x1="${i * 207}" y1="0" x2="${i * 207}" y2="3508" class="rule"/>`).join("")}
    ${Array.from({ length: 18 }, (_, i) => `<line x1="0" y1="${i * 207}" x2="2480" y2="${i * 207}" class="rule"/>`).join("")}
  </g>

  <g clip-path="url(#hero)">
    <image href="${assets.earth}" x="760" y="-60" width="1850" height="1040" preserveAspectRatio="xMidYMid slice"/>
    <rect width="2480" height="980" fill="url(#heroShade)"/>
  </g>
  <path d="M1510 180 C1740 300 1850 520 2220 630" fill="none" stroke="#6ee1ee" stroke-width="4" opacity="0.8"/>
  <circle cx="1510" cy="180" r="15" fill="#6ee1ee"/><circle cx="2220" cy="630" r="15" fill="#ff8d73"/>

  <rect x="150" y="105" width="490" height="60" fill="#3dbbd0"/>
  <text x="178" y="147" font-size="29" font-family="Arial" font-weight="700" fill="#061211">BUILDER SHOWCASE FINALIST</text>
  <text x="150" y="265" font-size="34" class="mono">ATLAS EXCHANGE</text>
  <text x="150" y="430" font-size="112" class="display">PLAN YOUR</text>
  <text x="150" y="555" font-size="112" class="display">EXCHANGE.</text>
  <text x="150" y="680" font-size="112" class="display" fill="#6ee1ee">BEFORE IT STARTS.</text>
  <text x="150" y="785" font-size="38" class="body" fill="#f6f8f7">Choose a partner university. Get one personalised, evidence-aware plan</text>
  <text x="150" y="840" font-size="38" class="body" fill="#f6f8f7">for modules, housing, budget, packing, deadlines, and local life.</text>

  <rect x="150" y="920" width="2180" height="190" fill="#0c201e" stroke="#2d4b48" stroke-width="3"/>
  <text x="195" y="980" font-size="27" class="mono">THE PROBLEM</text>
  <text x="195" y="1034" font-size="29" class="body" fill="#f6f8f7">Students juggle university pages, maps,</text>
  <text x="195" y="1075" font-size="29" class="body" fill="#f6f8f7">spreadsheets, and scattered tabs.</text>
  <line x1="1260" y1="950" x2="1260" y2="1080" class="rule"/>
  <text x="1320" y="980" font-size="27" class="mono">THE SHIFT</text>
  <text x="1320" y="1034" font-size="29" class="body" fill="#f6f8f7">Atlas turns that uncertainty into one</text>
  <text x="1320" y="1075" font-size="29" class="body" fill="#f6f8f7">synchronized departure plan.</text>

  <text x="150" y="1185" font-size="30" class="mono">01 / CHOOSE A REAL PARTNER CAMPUS</text>
  <text x="150" y="1255" font-size="50" class="display">FROM THE WORLD TO THE UNIVERSITY</text>
  <path d="M220 1540 C760 1190 1290 1930 2260 1480" fill="none" stroke="#3dbbd0" stroke-width="4" opacity="0.75"/>
  <circle cx="220" cy="1510" r="14" fill="#6ee1ee"/><circle cx="2260" cy="1460" r="14" fill="#ff8d73"/>
  ${campusCard("campus1", assets.seoul, 150, 1360, 510, 540, "SOUTH KOREA", "Seoul National", "University", "SEOUL")}
  ${campusCard("campus2", assets.ucl, 700, 1290, 510, 610, "UNITED KINGDOM", "University College", "London", "LONDON")}
  ${campusCard("campus3", assets.eth, 1250, 1360, 510, 540, "SWITZERLAND", "ETH Zürich", "", "ZÜRICH")}
  ${campusCard("campus4", assets.stanford, 1800, 1290, 530, 610, "UNITED STATES", "Stanford", "University", "CALIFORNIA")}

  <line x1="150" y1="2010" x2="2330" y2="2010" class="rule"/>
  <text x="150" y="2090" font-size="30" class="mono">02 / BUILD THE SEMESTER</text>
  <text x="150" y="2180" font-size="66" class="display">ONE CHOICE.</text>
  <text x="150" y="2250" font-size="66" class="display">ONE COMPLETE PLAN.</text>
  ${planStep(150, 2360, "01", "DISCOVER", "Explore partner universities", "on an interactive 3D globe.")}
  ${planStep(150, 2500, "02", "PERSONALISE", "Add dates, budget, housing, diet,", "activities, and modules.")}
  ${planStep(150, 2640, "03", "DECIDE", "Compare costs, commute, deadlines,", "accommodation, and local life.")}
  ${planStep(150, 2780, "04", "DEPART READY", "Download a source-aware PDF", "built around the selected campus.")}

  <rect x="1040" y="2140" width="1290" height="725" rx="8" fill="#0c201e" stroke="#6ee1ee" stroke-width="4"/>
  <text x="1090" y="2205" font-size="25" class="mono">REPRESENTATIVE GENERATED PLAN</text>
  <text x="1090" y="2280" font-size="44" class="display">UNIVERSITY COLLEGE LONDON</text>
  <text x="1090" y="2325" font-size="27" class="body">4 months · SGD 2,300/month · shared housing · balanced travel</text>
  <line x1="1090" y1="2365" x2="2280" y2="2365" class="rule"/>
  ${proofCard(1090, 2410, 360, 170, "BUDGET", "SGD 2,300", "Planning envelope", "LOW / LABELED")}
  ${proofCard(1475, 2410, 360, 170, "HOUSING", "4 ranked paths", "Halls first · links live", "VERIFY PRICE")}
  ${proofCard(1860, 2410, 420, 170, "ACADEMICS", "NUSMods candidates", "Faculty approval required", "LIVE LOOKUP")}
  ${proofCard(1090, 2605, 360, 170, "PACKING", "Priority checklist", "Weather · housing · documents", "SYNCED")}
  ${proofCard(1475, 2605, 360, 170, "DEADLINES", "Visa to departure", "Source-aware next actions", "SYNCED")}
  ${proofCard(1860, 2605, 420, 170, "LOCAL LIFE + Q&amp;A", "Maps-aware discovery", "Grounded answers · PDF export", "AI OPTIONAL")}
  <rect x="1090" y="2800" width="1190" height="36" fill="#102a27"/>
  <text x="1110" y="2826" font-size="21" class="body">LIVE LINKS  ·  ESTIMATES LABELED  ·  AI MAY PRIORITIZE EVIDENCE  ·  FACTS STAY DETERMINISTIC</text>

  <rect x="150" y="2960" width="1470" height="355" fill="#0c201e" stroke="#2d4b48" stroke-width="3"/>
  <text x="200" y="3035" font-size="28" class="mono">WHY IT MATTERS</text>
  <text x="200" y="3110" font-size="42" class="display">LESS SEARCHING. FEWER SURPRISES.</text>
  <text x="200" y="3170" font-size="31" class="body">Campus identity, destination logistics, academic planning, and student constraints</text>
  <text x="200" y="3216" font-size="31" class="body">stay synchronized. Live data and AI guidance remain visibly sourced and bounded.</text>
  <text x="200" y="3270" font-size="25" class="body">Current prices, visa outcomes, and module approvals are never presented as settled facts.</text>

  <rect x="1660" y="2960" width="670" height="355" fill="#f5f8f7"/>
  <text x="1710" y="3035" font-size="30" font-family="Arial" font-weight="700" fill="#061211">TRY ATLAS EXCHANGE</text>
  <rect x="1710" y="3075" width="200" height="200" fill="#fff" stroke="#061211" stroke-width="4"/>
  <text x="1810" y="3162" text-anchor="middle" font-size="24" font-family="Arial" font-weight="700" fill="#061211">LIVE DEMO</text>
  <text x="1810" y="3196" text-anchor="middle" font-size="22" font-family="Arial" fill="#061211">QR CODE</text>
  <text x="1950" y="3135" font-size="35" font-family="Arial" font-weight="700" fill="#061211">SCAN TO EXPLORE</text>
  <text x="1950" y="3192" font-size="27" font-family="Arial" fill="#31504d">atlas-exchange</text>
  <text x="1950" y="3232" font-size="27" font-family="Arial" fill="#31504d">.vercel.app</text>

  <line x1="150" y1="3380" x2="2330" y2="3380" class="rule"/>
  <text x="150" y="3440" font-size="24" class="body">NEXT.JS  ·  TYPESCRIPT  ·  THREE.JS  ·  OPENAI  ·  NUSMODS API  ·  GOOGLE MAPS  ·  VERCEL</text>
</svg>`;

await fs.mkdir(outputDir, { recursive: true });
await fs.writeFile(path.join(outputDir, "atlas-exchange-finalist-poster.svg"), svg);
const pngPath = path.join(outputDir, "atlas-exchange-finalist-poster.png");
await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(pngPath);

const pdf = await PDFDocument.create();
const page = pdf.addPage([1190.55, 1683.78]);
const embeddedPoster = await pdf.embedPng(await fs.readFile(pngPath));
page.drawImage(embeddedPoster, { x: 0, y: 0, width: page.getWidth(), height: page.getHeight() });
await fs.writeFile(path.join(outputDir, "atlas-exchange-finalist-poster.pdf"), await pdf.save());
console.log(`Poster created in ${outputDir}`);

function campusCard(clipId, href, x, y, w, h, country, line1, line2, city) {
  return `<g clip-path="url(#${clipId})">
    <image href="${href}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice"/>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#photoShade)"/>
  </g>
  <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="none" stroke="#3b5c58" stroke-width="3"/>
  <text x="${x + 28}" y="${y + h - 150}" font-size="22" class="mono">${country}</text>
  <text x="${x + 28}" y="${y + h - 96}" font-size="37" class="display">${line1}</text>
  ${line2 ? `<text x="${x + 28}" y="${y + h - 52}" font-size="37" class="display">${line2}</text>` : ""}
  <text x="${x + 28}" y="${y + h - 17}" font-size="22" class="body">${city}</text>`;
}

function planStep(x, y, number, title, line1, line2) {
  return `<g>
    <text x="${x}" y="${y}" font-size="48" class="display" fill="#6ee1ee">${number}</text>
    <text x="${x + 92}" y="${y - 8}" font-size="29" class="display">${title}</text>
    <text x="${x + 92}" y="${y + 34}" font-size="27" class="body">${line1}</text>
    <text x="${x + 92}" y="${y + 69}" font-size="27" class="body">${line2}</text>
  </g>`;
}

function proofCard(x, y, w, h, kicker, title, detail, status) {
  return `<g>
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#102522" stroke="#31504d" stroke-width="2"/>
    <text x="${x + 24}" y="${y + 38}" font-size="20" class="mono">${kicker}</text>
    <text x="${x + 24}" y="${y + 86}" font-size="31" class="display">${title}</text>
    <text x="${x + 24}" y="${y + 125}" font-size="22" class="body">${detail}</text>
    <text x="${x + 24}" y="${y + 154}" font-size="17" class="mono" fill="#ffb16d">${status}</text>
  </g>`;
}

async function pngDataUri(filePath) {
  const buffer = await sharp(filePath).png().toBuffer();
  return `data:image/png;base64,${buffer.toString("base64")}`;
}
