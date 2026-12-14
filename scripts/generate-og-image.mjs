import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

/**
 * Generates the default Open Graph / Twitter card image.
 *
 * Run with `node scripts/generate-og-image.mjs` after changing the brand
 * palette or the campaign line. The output is committed to
 * `public/images/og-default.png` so production never renders it at request time.
 */

const WIDTH = 1200;
const HEIGHT = 630;
const output = path.resolve("public/images/og-default.png");

const background = `
<svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2a0f4d" />
      <stop offset="55%" stop-color="#4a1470" />
      <stop offset="100%" stop-color="#6e25d9" />
    </linearGradient>
    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.28" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
    </radialGradient>
  </defs>

  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#bg)" />
  <circle cx="1030" cy="70" r="340" fill="url(#glow)" />

  <!-- Wordmark set as live SVG text. The logo is plain type, so rendering it
       here avoids an extra image decode and keeps the card to a single pass. -->
  <text x="80" y="108" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="34" font-weight="800" letter-spacing="2.5">
    PURPLE PROJECT
  </text>
  <rect x="80" y="122" width="64" height="4" fill="#c084fc" />

  <g opacity="0.16" fill="#ffffff">
    ${Array.from({ length: 5 }, (_, row) =>
      Array.from({ length: 11 }, (_, column) => {
        const x = 760 + column * 36;
        const y = 300 + row * 36;
        return `<circle cx="${x}" cy="${y}" r="2.5" />`;
      }).join(""),
    ).join("")}
  </g>

  <text x="80" y="322" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="74" font-weight="800" letter-spacing="-1">
    SILENCE HAS
  </text>
  <text x="80" y="404" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="74" font-weight="800" letter-spacing="-1">
    COST US ENOUGH.
  </text>
  <text x="82" y="486" fill="#e9d5ff" font-family="Georgia, 'Times New Roman', serif" font-size="58" font-style="italic">
    Let&#8217;s talk.
  </text>

  <line x1="80" y1="540" x2="1120" y2="540" stroke="#ffffff" stroke-opacity="0.28" />

  <text x="80" y="584" fill="#ffffff" fill-opacity="0.88" font-family="Arial, Helvetica, sans-serif" font-size="21" font-weight="700" letter-spacing="3">
    GYNAECOLOGICAL CANCER AWARENESS · SOUTH AFRICA
  </text>
  <text x="1120" y="584" text-anchor="end" fill="#ffffff" fill-opacity="0.72" font-family="Arial, Helvetica, sans-serif" font-size="21">
    purpleproject.co.za
  </text>
</svg>
`;

await mkdir(path.dirname(output), { recursive: true });

await sharp(Buffer.from(background))
  .png({ palette: false })
  .toFile(output);

console.log(`Wrote ${output}`);
