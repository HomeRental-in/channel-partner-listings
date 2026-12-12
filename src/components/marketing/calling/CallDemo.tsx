"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Bell, Phone, PhoneOff, RotateCcw } from "lucide-react";
import clsx from "clsx";
import { SAMPLE_BUYER, SAMPLE_PROPERTY, SCRIPTS, type Lang, type Line, type ReplyId } from "./script";

const LINE_MS = 1500;

/** Playable sample call: the visitor answers as the buyer, then sees the listing land on WhatsApp and the agent's alert. */
export default function CallDemo({ lang, started, onStart, onRestart }: { lang: Lang; started: boolean; onStart: () => void; onRestart: () => void }) {
  const script = SCRIPTS[lang];
  const [lines, setLines] = useState<Line[]>([]);
  const [waiting, setWaiting] = useState(false);
  const [used, setUsed] = useState<ReplyId[]>([]);
  const [screen, setScreen] = useState<"call" | "chat">("call");
  const [alerted, setAlerted] = useState(false);
  const timers = useRef<number[]>([]);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  useEffect(() => {
    if (!started) return;
    const ids = script.opening.map((_, i) =>
      window.setTimeout(() => {
        setLines(script.opening.slice(0, i + 1));
        if (i === script.opening.length - 1) setWaiting(true);
      }, 500 + i * LINE_MS),
    );
    const pending = timers;
    return () => {
      ids.forEach(clearTimeout);
      pending.current.forEach(clearTimeout);
      pending.current = [];
    };
  }, [started, script]);

  function reply(id: ReplyId) {
    const r = script.replies.find((x) => x.id === id);
    if (!r) return;
    setWaiting(false);
    setUsed((u) => [...u, id]);
    setLines((l) => [...l, { who: "buyer", text: r.label }]);
    later(() => setLines((l) => [...l, { who: "agent", text: r.answer }]), 900);
    if (id === "details") {
      later(() => setScreen("chat"), 2600);
      later(() => setAlerted(true), 4200);
    } else {
      later(() => setWaiting(true), 1500);
    }
  }

  return (
    <div className="mk-phone mk-call-phone" role="group" aria-label="Sample AI call">
      <div className="mk-phone-notch" aria-hidden />
      {!started ? (
        <div className="mk-phone-screen !bg-[#111] text-white">
          <Image src={SAMPLE_PROPERTY.photo} alt="" fill sizes="320px" className="object-cover opacity-45" priority />
          <div className="relative flex h-full flex-col items-center px-6 pb-9 pt-20 text-center">
            <p className="text-sm text-white/75">Incoming call</p>
            <p className="mt-2 text-2xl font-medium tracking-tight">Your firm&apos;s AI caller</p>
            <p className="mt-2 text-sm text-white/75">You play the buyer</p>
            <button type="button" onClick={onStart} className="mk-answer mt-auto" aria-label="Answer the sample call">
              <Phone size={26} />
            </button>
            <span className="mt-3 text-sm">Tap to answer</span>
          </div>
        </div>
      ) : screen === "call" ? (
        <div className="mk-phone-screen !bg-[#111] px-4 pb-5 pt-12 text-white">
          <div className="flex items-center justify-between px-1">
            <div>
              <p className="text-base font-medium">AI caller</p>
              <p className="text-xs text-white/60">Sample call</p>
            </div>
            <span className="mk-wave" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <i key={i} style={{ animationDelay: `${i * 0.12}s` }} />
              ))}
            </span>
          </div>
          <div className="mt-4 flex min-h-0 flex-1 flex-col justify-end gap-2 overflow-hidden" aria-live="polite">
            {lines.map((l, i) => (
              <p key={i} className={clsx("mk-bubble", l.who === "agent" ? "self-start bg-white/15" : "self-end bg-white text-ink")}>
                {l.text}
              </p>
            ))}
          </div>
          <div className="mt-4 flex min-h-[148px] flex-col justify-end gap-2">
            {waiting ? (
              script.replies
                .filter((r) => !used.includes(r.id))
                .map((r) => (
                  <button key={r.id} type="button" onClick={() => reply(r.id)} className={clsx("mk-reply", r.id === "details" && "mk-reply-main")}>
                    {r.label}
                  </button>
                ))
            ) : (
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#e5484d]" aria-hidden>
                <PhoneOff size={20} />
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="mk-phone-screen !bg-[#e9e2d8] text-ink">
          <div className="bg-[#075e54] px-4 pb-3 pt-11 text-white">
            <p className="text-sm font-medium">Your firm</p>
            <p className="text-xs text-white/75">WhatsApp</p>
          </div>
          <div className="flex flex-1 flex-col gap-3 p-3" aria-live="polite">
            <Link href="/sample" className="mk-pop block w-[88%] overflow-hidden rounded-2xl rounded-tl-sm bg-white shadow-sm" aria-label="Open the sample listing">
              <span className="relative block aspect-video">
                <Image src={SAMPLE_PROPERTY.photo} alt="Villa with a private pool" fill sizes="260px" className="object-cover" />
              </span>
              <span className="block p-3">
                <span className="block text-sm font-medium leading-tight">{SAMPLE_PROPERTY.title}</span>
                <span className="mt-1 block text-sm">{SAMPLE_PROPERTY.price}</span>
                <span className="mt-2 block text-sm font-medium text-[#075e54] underline underline-offset-2">Open the listing</span>
              </span>
            </Link>
            {alerted && (
              <div className="mk-pop mt-auto rounded-2xl bg-ink p-3 text-white">
                <p className="flex items-center gap-2 text-xs text-white/70">
                  <Bell size={13} /> Alert to your agent
                </p>
                <p className="mt-1 text-sm leading-snug">{SAMPLE_BUYER} asked for the 4 BHK villa. Call him back.</p>
              </div>
            )}
            <button type="button" onClick={onRestart} className={clsx("flex items-center justify-center gap-2 py-2.5 text-sm font-medium", !alerted && "invisible")}>
              <RotateCcw size={14} /> Play again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
