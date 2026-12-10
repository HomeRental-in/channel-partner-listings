/**
 * Instagram creatives for the first 60 days. Run from the repo root:
 *   node marketing/instagram/generate.cjs "$PWD"
 * Writes 1080×1350 PNGs to marketing/instagram/60-days/ plus calendar.md and calendar.csv.
 * Every claim on a card must match src/lib/seo/facts.ts. Edit POSTS, re-run, re-check the images.
 */
const path = require("path");
const fs = require("fs");
const root = process.argv[2] || process.cwd();
const sharp = require(path.join(root, "node_modules/sharp"));
const out = path.join(root, "marketing/instagram/60-days");

const START = new Date(Date.UTC(2026, 11, 11)); // Fri 11 Dec 2026
const POST_DAYS = [1, 3, 5, 6]; // Mon, Wed, Fri, Sat
const TAGS = {
  core: "#channelpartner #realestateindia #propertydealer #realestateagentindia #proptech",
  how: "#whatsappmarketing #propertylisting #realestatemarketing",
  ai: "#aicalling #realestatesales #cpfirm",
  firm: "#realestateagency #cpfirm #realestatebusiness",
  tip: "#realestatetips #propertyadvice #homebuyers",
};
const LINK = "Link in bio.";

/** e = eyebrow, h = headline, s = supporting line. One card = single post; several = carousel. */
const POSTS = [
  { slug: "how-it-works", tags: "how", foot: "estateinfo.in", caption: "Stop sending 14 photos and a voice note. Send photos and a few lines on WhatsApp, type DONE, and get a listing page, PDF brochure and story video in under a minute. Free and unlimited for every channel partner. Say Hi on WhatsApp.",
    cards: [
      { e: "Channel partners", h: "Stop sending 14 photos and a voice note.", s: "Send one link instead." },
      { e: "Step 1", h: "Send photos and a few lines on WhatsApp.", s: "Hindi, Hinglish or English." },
      { e: "Step 2", h: "Type DONE. Get a listing page, PDF and story video.", s: "In under a minute, on your own site." },
      { e: "Step 3", h: "Share one link.|Free. Unlimited.", s: "Buyers tap WhatsApp or Call and reach you directly." },
    ] },
  { slug: "ai-calling-offer", tags: "ai", foot: "estateinfo.in/ai-calling", caption: "CP firms: every firm registered with EstateInfo gets 1,000 AI calling credits or one month free, whichever ends first. An AI voice agent makes live calls for your team. Your listings stay free. Register in under a minute at estateinfo.in/ai-calling.",
    cards: [
      { e: "New · for CP firms", h: "1,000 AI calling credits. Free.", s: "For every channel partner firm registered with EstateInfo." },
      { e: "What it is", h: "An AI voice agent makes live calls for your team.", s: "Your people spend their time on the ones who pick up." },
      { e: "The offer", h: "1,000 credits or one month. Whichever ends first.", s: "Your listings stay free, with no credits." },
      { e: "How to claim", h: "Register your firm. Five fields, under a minute.", s: "We reply on WhatsApp within one working day." },
    ] },
  { slug: "zero-per-listing", tags: "core", foot: "estateinfo.in", caption: "₹0 per listing. Unlimited listing pages, PDF brochures and story videos for channel partners. No card, no trial.",
    cards: [{ e: "For channel partners", h: "₹0 per listing.|Not ₹20.|Not ₹35.", s: "Unlimited listing pages, PDF brochures and story videos. Free." }] },
  { slug: "one-link", tags: "how", foot: "estateinfo.in", caption: "One link beats fourteen photos. Price, photos, floor plan and your WhatsApp button, all on one page your buyer can open in a tap.",
    cards: [{ e: "Share smarter", h: "One link beats fourteen photos.", s: "Price, photos, floor plan and your WhatsApp button. One tap." }] },
  { slug: "type-it-your-way", tags: "how", foot: "estateinfo.in", caption: "Type it your way. Send rough text in Hindi, Hinglish or English and AI picks out the price, configuration, area, floor and location, then writes the headline and description for you.",
    cards: [
      { e: "On WhatsApp", h: "Type it your way.", s: "Rough notes are fine." },
      { e: "Languages", h: "Hindi. Hinglish. English.", s: "Write the way you already message buyers." },
      { e: "AI does the rest", h: "It reads price, BHK, area, floor and location.", s: "Then writes the headline and description." },
    ] },
  { slug: "your-own-site", tags: "core", foot: "estateinfo.in", caption: "Every channel partner gets their own site at yourname.estateinfo.in, with a storefront and a short link for every listing. Free.",
    cards: [{ e: "Your brand", h: "yourname.estateinfo.in", s: "Every channel partner gets their own site. Free." }] },
  { slug: "five-things-buyers-check", tags: "tip", foot: "estateinfo.in", caption: "Five things buyers look for before they call you: a clear price, your RERA number, the possession date, a floor plan and the exact location. Put all five on one link and you get fewer time-wasting calls. Save this for your next listing.",
    cards: [
      { e: "Save this", h: "5 things buyers check before they call you.", s: "Save this for your next listing." },
      { e: "1 of 5", h: "The price, stated clearly.", s: "Not \"call for price\"." },
      { e: "2 of 5", h: "Your RERA number.", s: "It tells them you are registered." },
      { e: "3 of 5", h: "The possession date.", s: "Ready to move or under construction?" },
      { e: "4 of 5", h: "A floor plan.", s: "Photos alone do not show the layout." },
      { e: "5 of 5", h: "The exact location.", s: "Put all five on one link." },
    ] },
  { slug: "pdf-brochure", tags: "how", foot: "estateinfo.in", caption: "Every listing comes with a print-ready PDF brochure, made for you. No designer, no template to fill in.",
    cards: [{ e: "Included", h: "A PDF brochure for every listing.", s: "Print-ready, made for you. No designer needed." }] },
  { slug: "story-video", tags: "how", foot: "estateinfo.in", caption: "Your listing as a story video, with captions, a price slide and your contact card. Made automatically from the photos you sent.",
    cards: [{ e: "Included", h: "Your listing as a story video.", s: "Captions, a price slide and your contact card." }] },
  { slug: "founding-partners", tags: "firm", foot: "estateinfo.in/partners", caption: "Run a CP firm with 1,000+ listings in one city? Join the Founding Partner programme: our team onboards your agents and builds your inventory for you, every unit on its own link, under your brand. Limited per city.",
    cards: [
      { e: "For CP firms", h: "1,000+ listings in one city?", s: "This one is for you." },
      { e: "What we do", h: "We build your inventory for you.", s: "Every unit on its own link, under your brand." },
      { e: "Founding Partners", h: "Limited per city.", s: "Register your firm in under a minute." },
    ] },
  { slug: "greet-by-name", tags: "how", foot: "estateinfo.in", caption: "Add ?n=Rahul to the end of your listing link and the page greets your buyer by name. The name is removed from the address before analytics load.",
    cards: [
      { e: "Small touch", h: "Add ?n=Rahul to your link.", s: "The page greets your buyer by name." },
      { e: "Private", h: "The name stays out of analytics.", s: "It is removed from the address before analytics load." },
    ] },
  { slug: "buyers-never-sign-up", tags: "core", foot: "estateinfo.in", caption: "Buyers never sign up. No forms, no OTP. They tap WhatsApp or Call on your listing page and reach you directly.",
    cards: [{ e: "For your buyers", h: "Buyers never sign up.", s: "No forms, no OTP. They tap WhatsApp or Call and reach you." }] },
  { slug: "new-year", tags: "core", foot: "estateinfo.in", caption: "Happy New Year from EstateInfo. A simple resolution for 2027: one link per listing.",
    cards: [{ e: "Happy New Year", h: "2027: one link per listing.", s: "From all of us at EstateInfo." }] },
  { slug: "ai-calling-how-to-claim", tags: "ai", foot: "estateinfo.in/ai-calling", caption: "How CP firms claim their 1,000 free AI calling credits: register in five fields, we set it up with you on WhatsApp within one working day, the agent starts making live calls, and you decide whether to continue when the free allowance ends.",
    cards: [
      { e: "For CP firms", h: "How to claim 1,000 free AI calling credits.", s: "Four steps, under a minute to start." },
      { e: "Step 1", h: "Register your firm.", s: "Name, firm, WhatsApp number, city and team size." },
      { e: "Step 2", h: "We set it up with you.", s: "On WhatsApp, within one working day." },
      { e: "Step 3", h: "The agent makes live calls.", s: "On your firm's behalf." },
      { e: "Step 4", h: "You decide what happens next.", s: "Calling stops unless you choose to continue." },
    ] },
  { slug: "know-who-is-warm", tags: "how", foot: "estateinfo.in", caption: "Know which listings are warm. See views, unique viewers, WhatsApp taps, call taps and brochure downloads for every listing, plus a report on WhatsApp every morning at 8.",
    cards: [
      { e: "Analytics", h: "Know which listings are warm.", s: "Without asking anyone to fill a form." },
      { e: "Per listing", h: "Views, WhatsApp taps, calls and brochure downloads.", s: "For every link you share." },
      { e: "Every morning", h: "A report on WhatsApp at 8 am.", s: "Yesterday's numbers, before your first call." },
    ] },
  { slug: "one-join-code", tags: "firm", foot: "estateinfo.in/partners", caption: "200 agents, one join code. Every agent gets their own site and listing links with their own contact card, and the agency gets a shared storefront.",
    cards: [
      { e: "For agencies", h: "200 agents.|One join code.", s: "Share a 7-digit code with your team." },
      { e: "Each agent", h: "Their own link and contact card.", s: "Their photo, their WhatsApp button." },
      { e: "The agency", h: "One shared storefront.", s: "And a member list for the whole team." },
    ] },
  { slug: "three-themes", tags: "core", foot: "estateinfo.in", caption: "Three page themes are included: Editorial, Midnight and Sunrise. Pick the one that suits the property.",
    cards: [{ e: "Three looks", h: "Editorial. Midnight. Sunrise.", s: "Pick the theme that suits the property." }] },
  { slug: "project-pages", tags: "firm", foot: "estateinfo.in", caption: "Upload a developer brochure once. AI pulls out the configurations, payment plan, floor plans and amenities into a project page, and channel partners copy it into their own listing with their own contact card.",
    cards: [
      { e: "Project pages", h: "Upload a developer brochure once.", s: "A PDF is all it needs." },
      { e: "AI extracts", h: "Configurations, payment plan, floor plans, amenities.", s: "Straight from the brochure." },
      { e: "Your team", h: "Copies it into their own listing.", s: "With their own contact card." },
    ] },
  { slug: "city-gurugram", tags: "core", foot: "estateinfo.in/channel-partners/gurugram", caption: "Channel partners in Gurugram: one link per unit, in every micro-market you work. Free listing pages, PDF brochures and story videos from a WhatsApp message.",
    cards: [{ e: "Gurugram", h: "Channel partners in Gurugram: one link per unit.", s: "In every micro-market you work. Free." }] },
  { slug: "collections", tags: "how", foot: "estateinfo.in", caption: "Five options for one buyer? Bundle them into a collection and send one link instead of five.",
    cards: [{ e: "Collections", h: "Five options for one buyer? Send one link.", s: "Bundle several listings into a single collection." }] },
  { slug: "no-card-no-trial", tags: "core", foot: "estateinfo.in", caption: "No card. No trial. No listing credits. Listing pages are free and unlimited for every channel partner.",
    cards: [{ e: "Pricing", h: "No card.|No trial.|No listing credits.", s: "Free and unlimited for every channel partner." }] },
  { slug: "city-pune", tags: "core", foot: "estateinfo.in/channel-partners/pune", caption: "Channel partners in Pune: turn a WhatsApp message into a listing page, PDF brochure and story video in under a minute. Free.",
    cards: [{ e: "Pune", h: "Channel partners in Pune: one link per unit.", s: "From a WhatsApp message. Free." }] },
  { slug: "twenty-photos", tags: "how", foot: "estateinfo.in", caption: "Each listing holds up to 20 photos, a video and up to 5 PDF documents, so the floor plan and price sheet travel with the link.",
    cards: [{ e: "Room for everything", h: "20 photos, a video and 5 documents per listing.", s: "Floor plan and price sheet travel with the link." }] },
  { slug: "you-own-the-enquiry", tags: "core", foot: "estateinfo.in", caption: "Who owns the buyer enquiry? You do. Buyers tap WhatsApp or Call and reach you directly. We never sit in between.",
    cards: [{ e: "Your buyers", h: "Who owns the enquiry? You do.", s: "We never sit between you and your buyer." }] },
  { slug: "ai-calling-plain-terms", tags: "ai", foot: "estateinfo.in/ai-calling", caption: "AI calling for CP firms, in plain terms: 1,000 credits or one month free, whichever ends first. Calling stops there unless you choose to continue, and your listings stay free either way.",
    cards: [
      { e: "For CP firms", h: "AI calling, in plain terms.", s: "What you get, and what happens after." },
      { e: "Free allowance", h: "1,000 credits or one month.", s: "Whichever ends first." },
      { e: "After that", h: "Calling stops unless you choose to continue.", s: "Your listings stay free either way." },
    ] },
  { slug: "under-a-minute", tags: "how", foot: "estateinfo.in", caption: "Photos in, link out, in under a minute. Send your next property on WhatsApp and see for yourself.",
    cards: [{ e: "Speed", h: "Photos in.|Link out.|Under a minute.", s: "Send your next property on WhatsApp." }] },
  { slug: "city-noida", tags: "core", foot: "estateinfo.in/channel-partners/noida", caption: "Channel partners in Noida: one link per unit, with your own WhatsApp and Call buttons. Free listing pages from a WhatsApp message.",
    cards: [{ e: "Noida", h: "Channel partners in Noida: one link per unit.", s: "With your own WhatsApp and Call buttons. Free." }] },
  { slug: "your-contact-card", tags: "firm", foot: "estateinfo.in", caption: "Every page you share carries your own contact card: your photo, your name and your WhatsApp and Call buttons.",
    cards: [{ e: "Your name on it", h: "Your contact card on every page you share.", s: "Your photo, your name, your WhatsApp button." }] },
  { slug: "forward-vs-link", tags: "how", foot: "estateinfo.in", caption: "A forward gets buried in the chat. A link stays one tap away, with the price, photos and your number in the same place every time.",
    cards: [
      { e: "The problem", h: "A forward gets buried in the chat.", s: "Photos, then more photos, then a voice note." },
      { e: "The fix", h: "A link stays one tap away.", s: "Price, photos and your number in one place." },
    ] },
  { slug: "city-mumbai", tags: "core", foot: "estateinfo.in/channel-partners/mumbai", caption: "Channel partners in Mumbai: a listing page, PDF brochure and story video for every unit, made from a WhatsApp message. Free.",
    cards: [{ e: "Mumbai", h: "Channel partners in Mumbai: one link per unit.", s: "Page, PDF and story video. Free." }] },
  { slug: "morning-report", tags: "how", foot: "estateinfo.in", caption: "Every morning at 8, a short report lands on your WhatsApp with yesterday's views, taps and brochure downloads.",
    cards: [{ e: "Daily report", h: "8 am. Yesterday's views, taps and downloads.", s: "On WhatsApp, before your first call." }] },
  { slug: "firms-pay-nothing", tags: "firm", foot: "estateinfo.in/partners", caption: "5,000 links a month costs a firm ₹0. Listing pages are free at any volume: a firm pays the same as a solo broker, which is nothing.",
    cards: [{ e: "For CP firms", h: "5,000 links|a month. ₹0.", s: "A firm pays the same as a solo broker: nothing." }] },
  { slug: "works-in-whatsapp", tags: "how", foot: "estateinfo.in", caption: "Listings are created entirely on WhatsApp: send photos and a few lines, type DONE, and review a private link before you publish.",
    cards: [{ e: "No new app", h: "It works inside WhatsApp.", s: "Send, type DONE, review a private link, publish." }] },
  { slug: "ai-calling-reminder", tags: "ai", foot: "estateinfo.in/ai-calling", caption: "CP firms: your 1,000 free AI calling credits are waiting. Register your firm in five fields and our team sets it up with you on WhatsApp.",
    cards: [{ e: "For CP firms", h: "Your 1,000 free AI calling credits are waiting.", s: "Register your firm in five fields." }] },
  { slug: "story-image", tags: "how", foot: "estateinfo.in", caption: "Every listing also comes with a 1080×1920 story image, sized for WhatsApp Status and Instagram Stories.",
    cards: [{ e: "Included", h: "A story image for every listing.", s: "1080×1920, ready for WhatsApp Status and Instagram Stories." }] },
  { slug: "say-hi", tags: "core", foot: "estateinfo.in", caption: "Say Hi on WhatsApp and send your first property. You get a listing page, PDF brochure and story video back. Free.",
    cards: [{ e: "Start today", h: "Say Hi on WhatsApp. Send your first property.", s: "Page, PDF brochure and story video. Free." }] },
];

// ---------- rendering ----------
const W = 1080, H = 1350, PAD = 90, F = "Helvetica Neue, Helvetica, Arial, sans-serif";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const logo = (x, y, s, dark) =>
  `<g transform="translate(${x},${y}) scale(${s / 40})"><rect width="40" height="40" rx="12" fill="${dark ? "#fff" : "#000"}"/><path d="M20 8.2 31.6 17.9V30a2.2 2.2 0 0 1-2.2 2.2H10.6A2.2 2.2 0 0 1 8.4 30V17.9L20 8.2Z" fill="${dark ? "#000" : "#fff"}"/><circle cx="20" cy="17.7" r="2.1" fill="#25d366"/><rect x="18.2" y="21.4" width="3.6" height="7.8" rx="1.3" fill="${dark ? "#fff" : "#000"}"/></g>`;

/** Greedy wrap using an average glyph width; good enough for Helvetica at these sizes. */
function wrap(text, size, factor, maxWidth) {
  const max = Math.floor(maxWidth / (size * factor));
  const lines = [];
  let cur = "";
  for (const word of text.split(" ")) {
    if (cur && (cur + " " + word).length > max) { lines.push(cur); cur = word; } else cur = cur ? cur + " " + word : word;
  }
  if (cur) lines.push(cur);
  return lines;
}
function fitHead(text) {
  // "|" forces line breaks where the natural wrap reads badly.
  if (text.includes("|")) {
    const lines = text.split("|");
    const longest = Math.max(...lines.map((l) => l.length));
    for (const size of [150, 136, 122, 110, 98, 88, 78]) if (lines.length * size * 1.08 <= 640 && longest * size * 0.54 <= W - PAD * 2) return { size, lines };
    return { size: 70, lines };
  }
  for (const size of [150, 136, 122, 110, 98, 88, 78]) {
    const lines = wrap(text, size, 0.54, W - PAD * 2);
    const longest = Math.max(...text.split(" ").map((w) => w.length));
    if (lines.length * size * 1.08 <= 600 && longest * size * 0.54 <= W - PAD * 2) return { size, lines };
  }
  return { size: 70, lines: wrap(text, 70, 0.54, W - PAD * 2) };
}
function card({ dark, e, h, s, foot, page }) {
  const bg = dark ? "#000000" : "#E4E9EB", ink = dark ? "#FFFFFF" : "#0A0A0A", muted = dark ? "#9CA3AF" : "#5B6470";
  const { size, lines } = fitHead(h);
  const lh = size * 1.08;
  let y = 300 + size * 0.78;
  const head = lines.map((l, i) => `<text x="${PAD}" y="${y + i * lh}" font-family="${F}" font-weight="700" font-size="${size}" letter-spacing="${size > 100 ? -3 : -2}" fill="${ink}">${esc(l)}</text>`).join("");
  y += (lines.length - 1) * lh + 110;
  const subs = wrap(s || "", 46, 0.5, W - PAD * 2 - 60).map((l, i) => `<text x="${PAD}" y="${y + i * 62}" font-family="${F}" font-size="46" fill="${muted}">${esc(l)}</text>`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${bg}"/>
  ${logo(PAD, 90, 72, dark)}<text x="184" y="140" font-family="${F}" font-weight="600" font-size="42" fill="${ink}">EstateInfo</text>
  ${page ? `<text x="${W - PAD}" y="140" text-anchor="end" font-family="${F}" font-size="34" fill="${muted}">${page}</text>` : ""}
  <text x="${PAD}" y="250" font-family="${F}" font-weight="500" font-size="30" letter-spacing="5" fill="${muted}">${esc((e || "").toUpperCase())}</text>
  ${head}${subs}
  <rect x="${PAD}" y="${H - 190}" width="${W - PAD * 2}" height="2" fill="${dark ? "#2A2A2A" : "#C9D1D6"}"/>
  <text x="${PAD}" y="${H - 110}" font-family="${F}" font-weight="500" font-size="40" fill="${ink}">${esc(foot)}</text></svg>`;
}

function schedule(n) {
  const dates = [];
  for (const d = new Date(START); dates.length < n; d.setUTCDate(d.getUTCDate() + 1)) if (POST_DAYS.includes(d.getUTCDay())) dates.push(new Date(d));
  return dates;
}

(async () => {
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
  const dates = schedule(POSTS.length);
  const fmt = (d) => d.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" });
  const md = ["# Instagram calendar — 60 days", "", `${POSTS.length} posts, four a week (Mon, Wed, Fri, Sat). Images are in this folder; post the files of a carousel in number order.`, "", "| # | Date | Type | Files | Caption |", "|---|---|---|---|---|"];
  const csv = [["number", "date", "type", "files", "caption"]];
  let images = 0;
  for (let i = 0; i < POSTS.length; i++) {
    const p = POSTS[i], n = String(i + 1).padStart(2, "0"), files = [];
    for (let k = 0; k < p.cards.length; k++) {
      const last = k === p.cards.length - 1, multi = p.cards.length > 1;
      const file = `${n}-${p.slug}${multi ? `-${k + 1}` : ""}.png`;
      const svg = card({ ...p.cards[k], dark: (i + k) % 2 === 0, foot: multi && !last ? "Swipe →" : p.foot, page: multi ? `${k + 1} / ${p.cards.length}` : "" });
      await sharp(Buffer.from(svg)).png().toFile(path.join(out, file));
      files.push(file); images++;
    }
    const caption = `${p.caption} ${LINK} ${TAGS.core}${p.tags !== "core" ? " " + TAGS[p.tags] : ""}`;
    const type = p.cards.length > 1 ? `Carousel (${p.cards.length})` : "Single";
    md.push(`| ${i + 1} | ${fmt(dates[i])} | ${type} | \`${files[0]}\`${files.length > 1 ? ` … \`${files[files.length - 1]}\`` : ""} | ${caption.replace(/\|/g, "/")} |`);
    csv.push([i + 1, dates[i].toISOString().slice(0, 10), type, files.join(" "), caption]);
  }
  fs.writeFileSync(path.join(out, "calendar.md"), md.join("\n") + "\n");
  fs.writeFileSync(path.join(out, "calendar.csv"), csv.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n") + "\n");
  console.log(`${POSTS.length} posts, ${images} images, ${fmt(dates[0])} to ${fmt(dates[dates.length - 1])}`);
  console.log("new-year post date:", fmt(dates[POSTS.findIndex((p) => p.slug === "new-year")]));
})();
