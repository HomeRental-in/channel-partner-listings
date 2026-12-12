import Link from "next/link";
import Image from "next/image";
import { PhoneCall } from "lucide-react";
import { AI_CALLING } from "@/lib/partners";

/** AI calling band on the homepage, /partners and the city pages; links to the /ai-calling landing page. */
export default function AiCalling({ city }: { city?: string }) {
  return (
    <section id="ai-calling" className="mk-wrap scroll-mt-24 py-3 md:py-4" aria-labelledby="ai-calling-title">
      <div className="mk-panel reveal grid items-center gap-10 text-white lg:grid-cols-2 lg:gap-16" style={{ background: "var(--ink)" }}>
        <div>
          <h2 id="ai-calling-title" className="mk-h2 max-w-md">
            AI calling for real estate &amp; CP firms.
          </h2>
          <p className="mk-body mt-4 max-w-md text-white/70">It calls your leads, sends the listing on WhatsApp, and tells you who asked.</p>
          <Link href={city ? `/ai-calling?city=${city}` : "/ai-calling"} className="btn mt-8 bg-white text-base text-ink md:text-lg">
            <PhoneCall size={18} /> Try it now
          </Link>
          <p className="mt-4 text-base text-white/70">{AI_CALLING.freeCredits.toLocaleString("en-IN")} credits free for registered firms.</p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
          <Image src="/sample/01-villa-pool.jpg" alt="Villa with a private pool" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          <div className="absolute inset-x-4 bottom-4 flex flex-col gap-2 text-sm text-ink md:text-base">
            <span className="self-end rounded-2xl rounded-br-sm bg-white px-4 py-2.5">Send me the details</span>
            <span className="self-start rounded-2xl rounded-bl-sm bg-[#25d366] px-4 py-2.5">Sent on WhatsApp</span>
          </div>
        </div>
      </div>
    </section>
  );
}
