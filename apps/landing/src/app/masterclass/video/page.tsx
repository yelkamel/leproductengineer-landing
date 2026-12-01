import { buttonClass, Case, NumberedList } from "@lpe/ui";
import type { Metadata } from "next";
import Link from "next/link";
import { masterclass, ROUTES } from "@/content/masterclass";
import { FunnelHeader, HighlightTitle } from "../_components/blocks";
import { CountdownBand, VideoOfferPrice } from "../_components/launch";
import { VideoBlock } from "../_components/video-block";

const copy = masterclass.video;

export const metadata: Metadata = { title: copy.meta.title, robots: { index: false } };

export default function MasterclassVideo() {
  return (
    <>
      <CountdownBand />
      <div className="bd-sky flex-1 border-b-[3px] border-ink">
        <FunnelHeader home={masterclass.home} />
        <main className="mx-auto w-full max-w-6xl px-4 pt-2 pb-20">
          <HighlightTitle title={copy.title} className="bd-title max-w-4xl" />
          <p className="mt-4 max-w-[60ch] text-lg text-ink-soft text-pretty">{copy.lead}</p>
          <div className="mt-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
            <div className="flex min-w-0 flex-col gap-6">
              <VideoBlock />
              <section aria-labelledby="chapitres">
                <h2 id="chapitres" className="bd-h3">
                  {copy.chaptersTitle}
                </h2>
                <ol className="mt-3 gap-x-6 text-sm sm:columns-2">
                  {copy.chapters.map((c) => (
                    <li key={c.at} className="flex break-inside-avoid gap-3 pb-1.5">
                      <span className="font-mono text-ink-soft">{c.at}</span>
                      <span className="min-w-0">{c.title}</span>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
            <Case act className="flex flex-col gap-5 p-5 sm:p-6">
              <h2 className="bd-h2">{copy.offer.title}</h2>
              <VideoOfferPrice />
              <p className="text-ink-soft">{copy.offer.lead}</p>
              <NumberedList items={copy.offer.benefits} />
              <Link href={ROUTES.offer} className={buttonClass("primary", { className: "w-full" })}>
                {copy.offer.cta} →
              </Link>
            </Case>
          </div>
        </main>
      </div>
    </>
  );
}
