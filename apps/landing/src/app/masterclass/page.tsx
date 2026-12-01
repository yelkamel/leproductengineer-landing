import { buttonClass, Bulle, Case, Faq, Recit } from "@lpe/ui";
import type { Metadata } from "next";
import { masterclass } from "@/content/masterclass";
import { FunnelHeader, HighlightTitle } from "./_components/blocks";
import { SignupForm } from "./_components/signup-form";

const copy = masterclass.signup;

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
  alternates: { canonical: "/masterclass/" },
  openGraph: { title: copy.meta.title, description: copy.meta.description, url: "/masterclass/" },
};

export default function MasterclassSignup() {
  return (
    <>
      <div className="bd-sky border-b-[3px] border-ink">
        <FunnelHeader home={masterclass.home} />
        <section aria-labelledby="hero-title" className="mx-auto w-full max-w-6xl px-4 pt-4 pb-14 sm:pt-10">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="flex min-w-0 flex-col gap-6">
              <Recit className="self-start">{copy.kicker}</Recit>
              <HighlightTitle id="hero-title" title={copy.title} />
              <p className="max-w-[54ch] text-lg text-ink-soft text-pretty">{copy.lead}</p>
              <div className="flex items-center gap-3">
                <span className="bd-case size-14 flex-none rounded-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/illustrations/guide-portrait.jpg"
                    alt=""
                    width={56}
                    height={56}
                    className="bd-art"
                    style={{ objectPosition: "50% 0%", transform: "scale(2)", transformOrigin: "50% 56%" }}
                  />
                </span>
                <p className="text-sm leading-snug">
                  <span className="font-semibold">{copy.byline.name}</span>
                  <br />
                  <span className="text-ink-soft">{copy.byline.role}</span>
                </p>
              </div>
            </div>
            <div id="inscription" className="scroll-mt-6">
              <SignupForm />
            </div>
          </div>
        </section>
      </div>

      <main className="flex-1">
        <section aria-label={copy.forYou.title} className="mx-auto grid max-w-6xl gap-gutter px-4 py-16 sm:py-20 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <Case className="p-6">
            <h2 className="bd-h3 text-xl">{copy.forYou.title}</h2>
            <ul className="mt-4 flex list-disc flex-col gap-3 pl-5 text-[15px]">
              {copy.forYou.items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </Case>
          <div className="flex flex-col gap-6 p-2 md:p-6">
            <div>
              <h2 className="bd-h3 text-xl">{copy.notForYou.title}</h2>
              <ul className="mt-4 flex list-disc flex-col gap-3 pl-5 text-[15px] text-ink-soft">
                {copy.notForYou.items.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
            <a href="#inscription" className={buttonClass("secondary", { className: "self-start" })}>
              {copy.final.cta} →
            </a>
          </div>
        </section>

        <section aria-labelledby="guide-title" className="bd-sky border-y-[3px] border-ink">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:py-20 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
            <Case className="aspect-[5/4] w-full max-w-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/illustrations/guide-portrait.jpg"
                alt={copy.guide.portraitAlt}
                width={560}
                height={700}
                className="bd-art"
                style={{ objectPosition: "50% 50%", transform: "scale(1.25)", transformOrigin: "50% 40%" }}
              />
            </Case>
            <div className="flex min-w-0 flex-col gap-5">
              <h2 id="guide-title" className="bd-h2">
                {copy.guide.title}
              </h2>
              <p className="max-w-[60ch] text-ink-soft">
                <span className="font-semibold text-ink">{copy.guide.name}</span> {copy.guide.text}
              </p>
              <Bulle className="max-w-[46ch]">{copy.guide.says}</Bulle>
              <ul className="mt-2 grid grid-cols-1 gap-gutter sm:grid-cols-2">
                {copy.guide.proofs.map((p) => (
                  <li key={p.value}>
                    <Case className="h-full px-4 py-3">
                      <span className="block font-title text-xl font-black italic uppercase leading-none">{p.value}</span>
                      <span className="mt-1.5 block font-mono text-[10px] tracking-wider text-ink-soft uppercase">{p.label}</span>
                    </Case>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq" className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
          <h2 id="faq" className="bd-h2">
            {copy.faq.title}
          </h2>
          <div className="mt-8">
            <Faq items={copy.faq.items} />
          </div>
        </section>

        <section aria-labelledby="go" className="mx-auto max-w-6xl px-4 pb-24">
          <Case sky className="flex flex-col items-start gap-5 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="go" className="bd-h2">
                {copy.final.title}
              </h2>
              <p className="mt-2 text-ink-soft">{copy.final.lead}</p>
            </div>
            <a href="#inscription" className={buttonClass("secondary")}>
              {copy.final.cta} →
            </a>
          </Case>
        </section>
      </main>
    </>
  );
}

