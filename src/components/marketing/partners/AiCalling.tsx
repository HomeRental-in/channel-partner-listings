import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { AI_CALLING } from "@/lib/partners";

const POINTS = [
  { title: "Live calls, made for you", body: "An AI voice agent places real phone calls on your firm's behalf, so your team spends its time on the buyers who pick up." },
  { title: `${AI_CALLING.freeCredits.toLocaleString("en-IN")} credits or one month, free`, body: "Every registered CP firm gets the free allowance. It ends when the credits run out or the month does, whichever comes first." },
  { title: "Optional, and separate from listings", body: "Listings stay free with no credits. AI calling is an add-on our team sets up with you, and nothing is charged unless you choose to continue." },
];

/** AI calling add-on offer band. Used on the homepage, /partners and the city pages; links to the /ai-calling landing page. */
export default function AiCalling({ city }: { city?: string }) {
  const href = city ? `/ai-calling?city=${city}` : "/ai-calling";
  return (
    <section id="ai-calling" className="mk-wrap scroll-mt-24 py-3 md:py-4" aria-labelledby="ai-calling-title">
      <div className="mk-panel reveal text-white" style={{ background: "var(--ink)" }}>
        <div className="mk-grid">
          <div>
            <p className="eyebrow !text-white/60">New · AI calling for CP firms</p>
            <h2 id="ai-calling-title" className="mk-h2 mt-5 max-w-sm">
              Register your firm, get {AI_CALLING.freeCredits.toLocaleString("en-IN")} AI calling credits free.
            </h2>
            <Link href={href} className="btn mt-8 bg-white text-base text-ink md:text-lg">
              <PhoneCall size={18} /> See the AI calling offer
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
