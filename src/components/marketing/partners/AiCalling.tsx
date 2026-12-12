import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { AI_CALLING } from "@/lib/partners";

const CREDITS = AI_CALLING.freeCredits.toLocaleString("en-IN");

const POINTS = [
  { title: "Free listings, made in a minute", body: "Send photos and details on WhatsApp. You get a branded page, a PDF brochure and a story video, unlimited and with no credits." },
  { title: "The AI caller rings your leads", body: "An AI voice agent places live calls for your firm and talks about the listing. When a buyer says “send me the details”, it sends that page on WhatsApp there and then." },
  { title: "Your agent is told straight away", body: `A WhatsApp alert says who asked and for which listing, so your team calls back warm buyers. Registered firms get ${CREDITS} calling credits or one month free.` },
];

/** AI calling add-on offer band. Used on the homepage, /partners and the city pages; links to the /ai-calling landing page. */
export default function AiCalling({ city }: { city?: string }) {
  const href = city ? `/ai-calling?city=${city}` : "/ai-calling";
  return (
    <section id="ai-calling" className="mk-wrap scroll-mt-24 py-3 md:py-4" aria-labelledby="ai-calling-title">
      <div className="mk-panel reveal text-white" style={{ background: "var(--ink)" }}>
        <div className="mk-grid">
          <div>
            <p className="eyebrow !text-white/60">Free listings + AI calling · for CP firms</p>
            <h2 id="ai-calling-title" className="mk-h2 mt-5 max-w-sm">
              The buyer says &ldquo;send me the details&rdquo;. The AI caller sends your listing.
            </h2>
            <Link href={href} className="btn mt-8 bg-white text-base text-ink md:text-lg">
              <PhoneCall size={18} /> See how AI calling works
            </Link>
          </div>
          <ol className="flex flex-col gap-7">
            {POINTS.map((p) => (
              <li key={p.title}>
                <h3 className="mk-h3">{p.title}</h3>
                <p className="mt-2 max-w-xl text-base text-white/70 md:text-lg">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
