"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import clsx from "clsx";
import CallDemo from "./CallDemo";
import type { Lang } from "./script";

const LANGS: { id: Lang; label: string }[] = [
  { id: "hinglish", label: "Hinglish" },
  { id: "english", label: "English" },
];

/** `live` is set once a WhatsApp number answered by the voice agent exists; until then "Try it now" plays the sample call. */
export default function CallingHero({ credits, live }: { credits: string; live?: { href: string; display: string } }) {
  const [lang, setLang] = useState<Lang>("hinglish");
  const [run, setRun] = useState(0);
  const [started, setStarted] = useState(false);

  function play(next: boolean) {
    setRun((r) => r + 1); // remounting the demo clears its lines and timers
    setStarted(next);
  }

  return (
    <section className="mk-wrap pb-8 pt-8 md:pb-14 md:pt-12" aria-labelledby="hero-title">
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,58fr)_minmax(0,42fr)]">
        <div className="text-center lg:pl-[4vw] lg:text-left">
          <h1 id="hero-title" className="mk-h1 mk-fade">
            AI calling for real estate &amp; CP firms.
          </h1>
          <p className="mk-body mk-muted mk-fade mx-auto mt-5 max-w-md lg:mx-0">
            It calls your leads, sends the listing on WhatsApp, and tells you who asked.
          </p>
          <div className="mk-fade mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            {live ? (
              <a href={live.href} target="_blank" rel="noopener noreferrer" className="btn btn-dark text-base md:text-lg">
                <Phone size={18} /> Try it now
              </a>
            ) : (
              // A real anchor, so Lenis does the scrolling (a native smooth scroll never moves while Lenis runs).
              <a href="#try" onClick={() => play(true)} className="btn btn-dark text-base md:text-lg">
                <Phone size={18} /> Try it now
              </a>
            )}
            <a href="#claim" className="btn bg-white text-base md:text-lg">
              Get {credits} free credits
            </a>
          </div>
          {live && <p className="mk-fade mk-muted mt-5 text-base">Or call {live.display} on WhatsApp from your phone.</p>}
        </div>

        <div id="try" className="mk-fade">
          <CallDemo key={run} lang={lang} started={started} onStart={() => setStarted(true)} onRestart={() => play(false)} />
          <div className="mt-5 flex justify-center gap-2" role="group" aria-label="Sample call language">
            {LANGS.map((l) => (
              <button
                key={l.id}
                type="button"
                aria-pressed={lang === l.id}
                onClick={() => {
                  setLang(l.id);
                  play(started);
                }}
                className={clsx("chip min-h-11 cursor-pointer !px-5", lang === l.id ? "!bg-ink !text-white" : "!bg-white")}
              >
                {l.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
