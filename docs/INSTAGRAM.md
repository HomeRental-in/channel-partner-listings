# Instagram launch kit — EstateInfo

Audience: individual channel partners and brokers (Instagram's job), with AI calling as the hook for firm owners.
Large firms are still won by direct outreach and LinkedIn (see `docs/GROWTH.md`); Instagram supports that by making
the brand look real when they search for it.

## 1. Profile

| Field | Value |
|---|---|
| Handle | `estateinfo.in` (showed as unclaimed on 2026-12-10; `estateinfo` is taken by an unrelated account). Fallbacks: `estateinfo.app`, `getestateinfo` |
| Name (searchable field) | EstateInfo · Free listing tool for brokers |
| Category | Software / Product-Service |
| Account type | Professional → Business (needed for the link button, insights and ads later) |
| Bio | Property listing page from a WhatsApp message 📲<br>Free for channel partners. Page + PDF + story video in 1 min.<br>CP firms: 1,000 AI calling credits free 👇 |
| Link | `https://estateinfo.in/?utm_source=instagram&utm_medium=bio` |
| Second link (firms) | `https://estateinfo.in/ai-calling?utm_source=instagram&utm_medium=bio` |
| Action button | WhatsApp → the intake number shown on the site |
| Profile photo | The black house logo on white (`src/app/icon.svg`) |

Use the same name, logo and first bio line on LinkedIn, YouTube and X so search engines and AI assistants tie them
together. Once the profiles exist, set `NEXT_PUBLIC_SAME_AS` to their URLs (see `docs/GROWTH.md` §3b).

## 2. Highlights (story covers, in this order)

1. **How it works** — the WhatsApp → link demo
2. **Sample** — screen recording of `estateinfo.in/sample`
3. **AI calling** — the offer and how to claim it
4. **For firms** — Founding Partner programme
5. **FAQ** — is it free, who owns the enquiry, RERA number on page

## 3. First nine posts (publish 3 before following anyone, so the grid is not empty)

| # | Format | Hook (first line on screen) | What it shows | CTA |
|---|---|---|---|---|
| 1 | Reel 25s | "I sent 6 photos on WhatsApp. This came back." | Screen recording: photos + rough text sent, DONE, review link, published page | "Say Hi on WhatsApp. Link in bio." |
| 2 | Carousel 5 | "Stop sending 14 photos and a voice note." | Before (messy WhatsApp forward) vs after (one link) | Link in bio |
| 3 | Reel 20s | "CP firms: 1,000 AI calling credits, free." | The offer in 3 cards: live calls · 1,000 credits or 1 month · listings stay free | "Register your firm. Link in bio." |
| 4 | Reel 15s | "Your listing as a story video. Auto-made." | A generated 1080×1920 story video, untouched | Link in bio |
| 5 | Carousel 4 | "What a buyer sees when you send one link." | Listing page, WhatsApp/Call buttons, PDF brochure, floor plan | "See a sample. Link in bio." |
| 6 | Static | "₹0 per listing. Not ₹20. Not ₹35." | One number, big type | Link in bio |
| 7 | Reel 30s | "200 agents. One join code." | Agency code → each agent's own link and contact card | "Onboard my firm" → /partners |
| 8 | Carousel 5 | "5 things buyers check before they call you." | Price, RERA number, possession, floor plan, location — all on the page | Save + share |
| 9 | Reel 20s | "Hindi, Hinglish, English. Type it your way." | Same listing typed three ways, same clean page | Link in bio |

## 4. Reel scripts

**Reel 1 — WhatsApp to link (25s)**
- 0–2s: text on screen "I sent 6 photos on WhatsApp." (screen recording, real phone)
- 2–9s: photos going out, then one rough line: "3bhk dwarka expressway 1.85 cr 1850 sqft ready to move"
- 9–12s: type DONE. Cut to the review link arriving.
- 12–20s: scroll the published page: headline, price, photos, WhatsApp and Call buttons.
- 20–25s: "Free. Unlimited. Link in bio." Logo.
- Caption: "From forward to a proper listing page in under a minute. Free for every channel partner. Say Hi on WhatsApp, link in bio. #channelpartner #realestateindia"

**Reel 3 — AI calling offer (20s)**
- 0–3s: "CP firms: this is for you." (plain black card, white type, same as the site)
- 3–8s: "An AI voice agent makes live calls for your team."
- 8–13s: "1,000 credits or one month. Free."
- 13–17s: "Your listings stay free. No credits."
- 17–20s: "Register your firm. Link in bio."
- Caption: "Every CP firm registered with EstateInfo gets 1,000 AI calling credits or one month free, whichever ends first. Listings stay free. Register at estateinfo.in/ai-calling"

**Reel 7 — Agency code (30s)**
- 0–3s: "200 agents. One join code."
- 3–12s: dashboard → Agency → the 7-digit code; an agent joining from their phone.
- 12–22s: same listing opened from two agents' links: different photo, name, RERA number, WhatsApp button.
- 22–30s: "We build your inventory for you. Founding Partner programme. Link in bio."

## 5. Hashtags (pick 6–8 per post, rotate)

Core: `#channelpartner #realestateindia #propertydealer #realestateagentindia #realtorindia #proptech`
City (match the post): `#gurgaonrealestate #dwarkaexpressway #noidaproperty #punerealestate #mumbairealestate #bangalorerealestate #hyderabadrealestate`
Topic: `#whatsappmarketing #propertylisting #realestatemarketing #aicalling #realestatetips`

## 6. Rhythm for the first 30 days

- 4 posts a week: 2 reels, 1 carousel, 1 static. Stories daily from real listings (with the CP's permission).
- Cross-post every reel to YouTube Shorts and LinkedIn the same day.
- Every week, one post per launch city (Gurugram, Pune, Noida) using that city's micro-market names.
- Reply to every comment and DM with the WhatsApp link, not a pitch.
- Do not post buyer names, numbers or chats. Blur anything personal in screen recordings.

## 7. What to measure

Profile visits → link clicks (Instagram insights) → `utm_source=instagram` on firm registrations (`/admin/eoi`, `source`
column). Reels: 3-second hold rate and shares matter more than likes.

## 8. Setting it up (two minutes, needs your phone)

1. Instagram → profile → menu → **Add account** → **Create new account** → username `estateinfo.in`.
2. Settings → Account type → **Switch to professional** → Business → category Software.
3. Paste the name, bio and link from §1; upload the logo.
4. Post #1, #3 and #5 first.

## 9. Ready to publish (images in `marketing/instagram/`)

Regenerate or edit the cards with `node marketing/instagram/generate.cjs "$PWD"` (1080×1350, brand black/grey).

| Order | Files | Caption |
|---|---|---|
| 1 | `03-how-it-works-1…4.png` (carousel) | Stop sending 14 photos and a voice note. Send photos and a few lines on WhatsApp, type DONE, and get a listing page, PDF brochure and story video in under a minute. Free and unlimited for every channel partner. Say Hi on WhatsApp, link in bio. #channelpartner #realestateindia #propertydealer #realestatemarketing #whatsappmarketing #proptech |
| 2 | `02-ai-calling-1…4.png` (carousel) | CP firms: every firm registered with EstateInfo gets 1,000 AI calling credits or one month free, whichever ends first. An AI voice agent makes live calls for your team. Your listings stay free. Register in under a minute: estateinfo.in/ai-calling (link in bio). #channelpartner #aicalling #realestateindia #realestateagentindia #proptech |
| 3 | `01-zero-per-listing-1.png` (single) | ₹0 per listing. Unlimited listing pages, PDF brochures and story videos for channel partners. No card, no trial. Link in bio. #channelpartner #realestateindia #propertylisting #realtorindia |

Profile picture: `profile.png`.

## 10. The chain (who does what)

1. **You, on your phone (2 min):** Instagram → profile → menu → Add account → Create new account → username
   `estateinfo.in`. Instagram's web sign-up asks for an email, a password and a verification code and will not open
   while another account is signed in, which is why this step cannot be automated from Chrome.
2. **You, in Chrome:** instagram.com → Switch → log in to `estateinfo.in`.
3. **Claude in Chrome:** switch to a Business account, upload `profile.png`, set the name, bio and link from §1.
4. **Claude in Chrome:** publish the three posts in §9 in that order, each with its caption.
5. **Claude in Chrome, weekly:** generate the next cards from §3, publish, and report link clicks and
   `utm_source=instagram` registrations from `/admin/eoi`.
