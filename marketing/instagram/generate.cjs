const path = require("path");
const sharp = require(path.join(process.argv[2], "node_modules/sharp"));
const fs = require("fs");
const out = path.join(process.argv[2], "marketing/instagram");
const W = 1080, H = 1350, F = "Helvetica Neue, Helvetica, Arial, sans-serif";
const logo = (x, y, s, dark) => `<g transform="translate(${x},${y}) scale(${s / 40})"><rect width="40" height="40" rx="12" fill="${dark ? "#fff" : "#000"}"/><path d="M20 8.2 31.6 17.9V30a2.2 2.2 0 0 1-2.2 2.2H10.6A2.2 2.2 0 0 1 8.4 30V17.9L20 8.2Z" fill="${dark ? "#000" : "#fff"}"/><circle cx="20" cy="17.7" r="2.1" fill="#25d366"/><rect x="18.2" y="21.4" width="3.6" height="7.8" rx="1.3" fill="${dark ? "#fff" : "#000"}"/></g>`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
function card({ dark, eyebrow, lines, size = 112, sub = [], foot, page }) {
  const bg = dark ? "#000000" : "#E4E9EB", ink = dark ? "#FFFFFF" : "#0A0A0A", muted = dark ? "#9CA3AF" : "#5B6470";
  const lh = size * 1.08;
  let y = 300 + size * 0.78;
  const head = lines.map((l, i) => `<text x="90" y="${y + i * lh}" font-family="${F}" font-weight="700" font-size="${size}" letter-spacing="-3" fill="${ink}">${esc(l)}</text>`).join("");
  y += lines.length * lh + 30;
  const subs = sub.map((l, i) => `<text x="90" y="${y + i * 62}" font-family="${F}" font-weight="400" font-size="46" fill="${muted}">${esc(l)}</text>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${bg}"/>
  ${logo(90, 90, 72, dark)}<text x="184" y="140" font-family="${F}" font-weight="600" font-size="42" fill="${ink}">EstateInfo</text>
  ${page ? `<text x="${W - 90}" y="140" text-anchor="end" font-family="${F}" font-size="34" fill="${muted}">${page}</text>` : ""}
  ${eyebrow ? `<text x="90" y="250" font-family="${F}" font-weight="500" font-size="30" letter-spacing="5" fill="${muted}">${esc(eyebrow.toUpperCase())}</text>` : ""}
  ${head}${subs}
  <rect x="90" y="${H - 190}" width="${W - 180}" height="2" fill="${dark ? "#2A2A2A" : "#C9D1D6"}"/>
  <text x="90" y="${H - 110}" font-family="${F}" font-weight="500" font-size="40" fill="${ink}">${esc(foot)}</text></svg>`;
}
const posts = {
  "01-zero-per-listing": [
    { dark: true, eyebrow: "For channel partners", lines: ["₹0 per", "listing.", "Not ₹20.", "Not ₹35."], size: 150, sub: ["Unlimited listing pages, PDF brochures", "and story videos. Free."], foot: "estateinfo.in" },
  ],
  "02-ai-calling": [
    { dark: true, eyebrow: "New · for CP firms", lines: ["1,000 AI", "calling credits.", "Free."], size: 132, sub: ["For every channel partner firm", "registered with EstateInfo."], foot: "Swipe →", page: "1 / 4" },
    { eyebrow: "What it is", lines: ["An AI voice", "agent makes", "live calls for", "your team."], size: 120, sub: ["Your people spend their time on", "the ones who pick up."], foot: "estateinfo.in/ai-calling", page: "2 / 4" },
    { eyebrow: "The offer", lines: ["1,000 credits", "or one month.", "Whichever", "ends first."], size: 120, sub: ["Your listings stay free,", "with no credits."], foot: "estateinfo.in/ai-calling", page: "3 / 4" },
    { dark: true, eyebrow: "How to claim", lines: ["Register your", "firm. Five", "fields, under", "a minute."], size: 120, sub: ["We reply on WhatsApp within", "one working day."], foot: "Link in bio · estateinfo.in/ai-calling", page: "4 / 4" },
  ],
  "03-how-it-works": [
    { eyebrow: "Channel partners", lines: ["Stop sending", "14 photos and", "a voice note."], size: 128, sub: ["Send one link instead."], foot: "Swipe →", page: "1 / 4" },
    { dark: true, eyebrow: "Step 1", lines: ["Send photos", "and a few", "lines on", "WhatsApp."], size: 128, sub: ["Hindi, Hinglish or English."], foot: "estateinfo.in", page: "2 / 4" },
    { eyebrow: "Step 2", lines: ["Type DONE.", "Get a listing", "page, PDF and", "story video."], size: 120, sub: ["In under a minute, on your own site."], foot: "estateinfo.in", page: "3 / 4" },
    { dark: true, eyebrow: "Step 3", lines: ["Share one", "link. Free.", "Unlimited."], size: 140, sub: ["Buyers tap WhatsApp or Call", "and reach you directly."], foot: "Say Hi on WhatsApp · link in bio", page: "4 / 4" },
  ],
};
(async () => {
  for (const [name, cards] of Object.entries(posts))
    for (let i = 0; i < cards.length; i++) await sharp(Buffer.from(card(cards[i]))).png().toFile(path.join(out, `${name}-${i + 1}.png`));
  const pf = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080"><rect width="1080" height="1080" fill="#fff"/>${logo(240, 240, 600, false)}</svg>`;
  await sharp(Buffer.from(pf)).png().toFile(path.join(out, "profile.png"));
  console.log(fs.readdirSync(out).join("\n"));
})();
