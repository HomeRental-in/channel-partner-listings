import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, PhoneCall } from "lucide-react";
import EoiForm from "@/components/marketing/partners/EoiForm";
import Faq from "@/components/marketing/Faq";
import { AI_CALLING_FAQS } from "@/components/marketing/faqs";
import { AI_CALLING } from "@/lib/partners";
import { CITIES } from "@/lib/seo/cities";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/seo/jsonld";
import { BRAND, rootUrl } from "@/lib/site";

const CREDITS = AI_CALLING.freeCredits.toLocaleString("en-IN");
const TITLE = "AI calling for channel partners: calls your leads, sends the listing";
const DESCRIPTION = `Free listing pages, plus an AI voice agent that calls your leads. When a buyer says “send me the details”, it sends your listing on WhatsApp and tells your agent. ${CREDITS} credits free for CP firms.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: rootUrl("/ai-calling") },
  openGraph: { title: `${TITLE} · ${BRAND}`, description: DESCRIPTION, url: rootUrl("/ai-calling"), type: "website", siteName: BRAND },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const STEPS = [
  { title: "Create your listings, free", body: "Send photos and details on WhatsApp and get back a branded listing page, a PDF brochure and a story video. Unlimited, with no credits." },
  { title: "Give the agent your leads", body: "Share the numbers your firm already has: portal enquiries, old leads, site-visit lists. Our team agrees the script with you before the first call." },
  { title: "The agent calls and talks about the listing", body: "It places live phone calls for your team and introduces the property, so nobody on your floor spends the day on unanswered dials." },
  { title: "The buyer says “send me the details”", body: "The agent sends that listing page to the buyer on WhatsApp there and then, with your agent's name, photo and contact button on it. Nobody has to remember to follow up." },
  { title: "Your agent is told straight away", body: "A WhatsApp alert says which buyer asked and for which listing, so your agent calls back someone who is already looking at the property." },
];

const TERMS = [
  { k: "What the agent does", v: "Calls your leads, sends the listing when a buyer asks for details, and alerts your agent" },
  { k: "Free allowance", v: `${CREDITS} AI calling credits or one month, whichever ends first` },
  { k: "Who gets it", v: `Every CP firm registered with ${BRAND}` },
  { k: "Listings", v: "Free to create and share, unlimited, with no credits" },
  { k: "After the allowance", v: "Calling stops unless you choose to continue; you are told the price first" },
];

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** Landing page for the AI calling add-on offer. The claim form is the firm EOI with the AI calling box pre-ticked. */
export default async function AiCallingPage({ searchParams }: Props) {
  const sp = await searchParams;
  const defaultCity = typeof sp.city === "string" ? sp.city : undefined;
  const cities = CITIES.map((c) => ({ slug: c.slug, name: c.name }));

  return (
    <>
      <JsonLd data={[faqLd(AI_CALLING_FAQS), breadcrumbLd([{ name: BRAND, path: "/" }, { name: "AI calling", path: "/ai-calling" }])]} />

      <section className="mk-hero mk-wrap" aria-labelledby="hero-title">
        <div className="mx-auto max-w-5xl text-center">
          <p className="eyebrow mk-fade mb-6">AI calling · for CP firms &amp; agencies</p>
          <h1 id="hero-title" className="mk-h1 mk-fade mx-auto max-w-4xl">
            The buyer says &ldquo;send me the details&rdquo;. The AI caller sends your listing and tells you.
          </h1>
          <p className="mk-body mk-muted mk-fade mx-auto mt-6 max-w-2xl">
            Listings are free to create on {BRAND}: page, brochure and story video. The AI voice agent calls your leads about
            them, sends the listing on WhatsApp the moment a buyer asks, and alerts your agent. Registered firms get{" "}
            {AI_CALLING.offer}.
          </p>
          <div className="mk-fade mt-8 flex flex-wrap items-center justify-center gap-3">
            <a href="#claim" className="btn btn-dark text-base md:text-lg">
              <PhoneCall size={18} /> Claim the free credits
            </a>
            <Link href="/partners" className="btn bg-white text-base md:text-lg">
              For CP firms <ArrowUpRight size={18} />
            </Link>
          </div>
          <div className="mk-fade mt-12 flex justify-center md:mt-16">
            <a href="#how" className="mk-scroll-btn" aria-label="Scroll down">
              <ArrowDown size={22} />
            </a>
          </div>
        </div>
      </section>

      <section id="how" className="mk-wrap scroll-mt-24 py-3 md:py-4" aria-labelledby="how-title">
        <div className="mk-panel">
          <div className="mk-grid">
            <div>
              <p className="mk-label reveal">How it works</p>
              <h2 id="how-title" className="mk-h2 reveal mt-6 max-w-sm" data-delay="0.05">
                From a free listing to a buyer who asked for it.
              </h2>
            </div>
            <ol className="flex flex-col">
              {STEPS.map((s, i) => (
                <li key={s.title} className="mk-step reveal" data-delay={i * 0.08}>
                  <span className="mk-step-num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="mk-h3">{s.title}</h3>
                    <p className="mk-muted mt-3 max-w-xl text-base leading-snug md:text-lg">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="offer" className="mk-wrap scroll-mt-24 py-3 md:py-4" aria-labelledby="offer-title">
        <div className="mk-panel reveal text-white" style={{ background: "var(--ink)" }}>
          <div className="mk-grid">
            <div>
              <p className="eyebrow !text-white/60">The offer</p>
              <h2 id="offer-title" className="mk-h2 mt-5 max-w-sm">
                What you get, in plain terms.
              </h2>
            </div>
            <dl className="flex flex-col">
              {TERMS.map((t) => (
                <div key={t.k} className="grid gap-1 border-t border-white/15 py-5 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-8">
                  <dt className="text-white/60">{t.k}</dt>
                  <dd className="text-base md:text-lg">{t.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="claim" className="mk-wrap scroll-mt-24 py-3 md:py-4" aria-labelledby="claim-title">
        <div className="mk-panel" style={{ background: "var(--soft)" }}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] lg:gap-16">
            <div>
              <p className="mk-label">Claim the free credits</p>
              <h2 id="claim-title" className="mk-h2 mt-6 max-w-sm">
                Register your firm.
              </h2>
              <p className="mk-body mk-muted mt-5 max-w-sm">
                One form registers your firm for free listings and the AI calling allowance, so the agent has pages to send. Everyone gets a reply on WhatsApp within
                one working day.
              </p>
            </div>
            <EoiForm cities={cities} defaultCity={defaultCity} aiCalling="always" />
          </div>
        </div>
      </section>

      <Faq items={AI_CALLING_FAQS} title="Questions firms ask about AI calling." />
    </>
  );
}
