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
const TITLE = `AI calling for channel partner firms — ${CREDITS} credits free`;
const DESCRIPTION = `Register your CP firm with ${BRAND} and get ${AI_CALLING.offer}. An AI voice agent places live phone calls for your team. Listings stay free.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: rootUrl("/ai-calling") },
  openGraph: { title: `${TITLE} · ${BRAND}`, description: DESCRIPTION, url: rootUrl("/ai-calling"), type: "website", siteName: BRAND },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const STEPS = [
  { title: "Register your firm", body: "Two minutes. Tell us your city, your team size and the inventory you carry. The AI calling box is already ticked." },
  { title: "We set it up with you", body: "Your partnerships manager messages you on WhatsApp within one working day to agree what the agent should say and who it should call." },
  { title: "The agent makes live calls", body: "It places real phone calls on your firm's behalf, so your team spends its time on the people who pick up and want to talk." },
  { title: "You decide what happens next", body: "The free allowance ends when the credits or the month run out, whichever comes first. Calling stops there unless you choose to continue." },
];

const TERMS = [
  { k: "Free allowance", v: `${CREDITS} AI calling credits or one month, whichever ends first` },
  { k: "Who gets it", v: `Every CP firm registered with ${BRAND}` },
  { k: "Listings", v: "Stay free, unlimited, with no credits" },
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
            An AI voice agent that makes your firm&apos;s calls. {CREDITS} credits free.
          </h1>
          <p className="mk-body mk-muted mk-fade mx-auto mt-6 max-w-2xl">
            Register your channel partner firm with {BRAND} and get {AI_CALLING.offer}. The agent places live phone calls for
            your team. Your listings stay free, with no credits.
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
                From registration to live calls.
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
                One form registers your firm for free listings and the AI calling allowance. Everyone gets a reply on WhatsApp within
                one working day.
              </p>
            </div>
            <EoiForm cities={cities} defaultCity={defaultCity} defaultAiCalling />
          </div>
        </div>
      </section>

      <Faq items={AI_CALLING_FAQS} title="Questions firms ask about AI calling." />
    </>
  );
}
