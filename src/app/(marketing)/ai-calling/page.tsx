import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import EoiForm from "@/components/marketing/partners/EoiForm";
import CallingHero from "@/components/marketing/calling/CallingHero";
import CallingSteps from "@/components/marketing/calling/CallingSteps";
import Faq from "@/components/marketing/Faq";
import { AI_CALLING_FAQS } from "@/components/marketing/faqs";
import { AI_CALLING } from "@/lib/partners";
import { CITIES } from "@/lib/seo/cities";
import { JsonLd, breadcrumbLd, faqLd } from "@/lib/seo/jsonld";
import { BRAND, aiDemoCall, rootUrl, whatsappStartUrl } from "@/lib/site";

const CREDITS = AI_CALLING.freeCredits.toLocaleString("en-IN");
const TITLE = "AI calling for real estate & channel partner firms";
const DESCRIPTION = `AI calling for real estate and CP firms. It calls your leads, sends the listing on WhatsApp when a buyer asks, and tells you who asked. ${CREDITS} credits free.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: rootUrl("/ai-calling") },
  openGraph: { title: `${TITLE} · ${BRAND}`, description: DESCRIPTION, url: rootUrl("/ai-calling"), type: "website", siteName: BRAND },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const TERMS = [`${CREDITS} credits or one month, whichever ends first`, "Free listings for your whole team", "No charge unless you choose to continue"];

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

/** Landing page for the AI calling add-on offer. The claim form is the firm EOI with the AI calling box pre-ticked. */
export default async function AiCallingPage({ searchParams }: Props) {
  const sp = await searchParams;
  const defaultCity = typeof sp.city === "string" ? sp.city : undefined;
  const cities = CITIES.map((c) => ({ slug: c.slug, name: c.name }));

  return (
    <>
      <JsonLd data={[faqLd(AI_CALLING_FAQS), breadcrumbLd([{ name: BRAND, path: "/" }, { name: "AI calling", path: "/ai-calling" }])]} />

      <CallingHero credits={CREDITS} live={aiDemoCall()} />

      <section id="how" className="mk-wrap scroll-mt-24 py-3 md:py-4" aria-label="How it works">
        <CallingSteps />
      </section>

      <section className="mk-wrap py-3 md:py-4" aria-labelledby="free-title">
        <div className="mk-panel reveal grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="free-title" className="mk-h2 max-w-md">
              The listings are free.
            </h2>
            <p className="mk-body mk-muted mt-4 max-w-md">Send photos on WhatsApp. Get a page, a brochure and a video.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={whatsappStartUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-dark text-base md:text-lg">
                Create a free listing
              </a>
              <Link href="/sample" className="btn btn-light text-base md:text-lg">
                See a sample <ArrowUpRight size={18} />
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["/sample/03-lounge.jpg", "Family lounge"],
              ["/sample/04-kitchen.jpg", "Kitchen"],
              ["/sample/06-deck.jpg", "Pool deck"],
              ["/sample/08-study.jpg", "Study"],
            ].map(([src, alt]) => (
              <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="claim" className="mk-wrap scroll-mt-24 py-3 md:py-4" aria-labelledby="claim-title">
        <div className="mk-panel" style={{ background: "var(--soft)" }}>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)] lg:gap-16">
            <div>
              <h2 id="claim-title" className="mk-h2 max-w-sm">
                Get {CREDITS} free credits.
              </h2>
              <ul className="mt-6 flex flex-col gap-3">
                {TERMS.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-base md:text-lg">
                    <Check size={20} className="mt-1 flex-none" /> {t}
                  </li>
                ))}
              </ul>
            </div>
            <EoiForm cities={cities} defaultCity={defaultCity} aiCalling="always" />
          </div>
        </div>
      </section>

      <Faq items={AI_CALLING_FAQS} title="Questions firms ask." />
    </>
  );
}
