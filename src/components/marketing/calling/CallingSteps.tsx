import Image from "next/image";
import { BellRing, MessageCircle, PhoneCall } from "lucide-react";

const STEPS = [
  { icon: PhoneCall, tag: "Calling Rahul", title: "It calls your leads", body: "New enquiries and old ones.", photo: "/sample/02-living.jpg", alt: "Bright living room" },
  { icon: MessageCircle, tag: "“Send me the details”", title: "It sends the listing", body: "On WhatsApp, with your agent's contact.", photo: "/sample/01-villa-pool.jpg", alt: "Villa with a private pool" },
  { icon: BellRing, tag: "Rahul asked for the villa", title: "It tells you who asked", body: "So you call back interested buyers.", photo: "/sample/07-evening.jpg", alt: "House lit up in the evening" },
];

export default function CallingSteps() {
  return (
    <ol className="grid gap-4 md:grid-cols-3">
      {STEPS.map((s, i) => (
        <li key={s.title} className="card reveal overflow-hidden" data-delay={i * 0.08}>
          <div className="relative aspect-[4/3]">
            <Image src={s.photo} alt={s.alt} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-medium text-ink">
              <s.icon size={16} /> {s.tag}
            </span>
          </div>
          <div className="p-6 md:p-7">
            <h3 className="mk-h3">{s.title}</h3>
            <p className="mk-muted mt-2 text-base md:text-lg">{s.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
