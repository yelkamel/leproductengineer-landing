import { belts } from "@lpe/curriculum";
import { Belt, Bulle, Button, Case, Recit } from "@lpe/ui";
import type { Metadata } from "next";
import { masterclass, ROUTES } from "@/content/masterclass";
import { CheckList, FunnelHeader, HighlightTitle, Section, Testimonials } from "../_components/blocks";
import { CountdownBand, SalesCardPrice, SalesFaq, SalesFinalCta, SalesHeroCta } from "../_components/launch";

const copy = masterclass.offer;

export const metadata: Metadata = { title: copy.meta.title, robots: { index: false } };

/** Le numéro du premier kata de chaque partie (1, 3, 6, 9) : la numérotation traverse les parties. */
const firstKata = copy.programme.parts.map((_, i, parts) =>
  parts.slice(0, i).reduce((n, p) => n + p.katas.length, 1),
);

/** [sales.price] : le prix et la seule action de la page. Collante à droite sur grand écran. */
function OfferCard() {
  return (
    <Case act className="flex flex-col gap-5 p-5 sm:p-6">
      <h2 className="bd-h3 text-xl">{copy.card.title}</h2>
      <SalesCardPrice />
      <div>
        <p className="text-sm font-semibold">{copy.card.includesTitle}</p>
        <CheckList items={copy.card.includes} single className="mt-2" />
      </div>
      {/* Paiement hors périmètre (ticket à venir) : le bouton reste un emplacement. */}
      <div className="flex flex-col gap-2">
        <Button disabled aria-describedby="buy-note" className="w-full">
          {copy.card.buy}
        </Button>
        <p id="buy-note" className="text-center font-mono text-[11px] text-ink-soft uppercase">
          {copy.card.buyPlaceholder}
        </p>
      </div>
    </Case>
  );
}

function ForWho({ title, items, soft = false }: { title: string; items: readonly string[]; soft?: boolean }) {
  return (
    <Case className="h-full p-6">
      <h3 className="bd-h3 text-xl">{title}</h3>
      <ul className={`mt-4 flex list-disc flex-col gap-2.5 pl-5 text-[15px] ${soft ? "text-ink-soft" : ""}`}>
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </Case>
  );
}

export default function MasterclassOffer() {
  return (
    <>
      <CountdownBand back={{ href: ROUTES.video, label: copy.back }} />
      <div className="bd-sky border-b-[3px] border-ink">
        <FunnelHeader home={masterclass.home} />
        <section aria-labelledby="hero-title" className="mx-auto w-full max-w-6xl px-4 pt-2 pb-16">
          <Recit>{copy.kicker}</Recit>
          <HighlightTitle id="hero-title" title={copy.title} className="bd-title mt-4 max-w-4xl" />
          <p className="mt-5 max-w-[60ch] text-lg text-ink-soft text-pretty">{copy.lead}</p>
          <SalesHeroCta />
        </section>
      </div>

      <main className="mx-auto grid w-full max-w-6xl flex-1 gap-x-10 px-4 lg:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0">
          <section aria-labelledby="gap" className="py-16 sm:py-20">
            <h2 id="gap" className="bd-h2">
              {copy.gap.title}
            </h2>
            <div className="mt-5 flex max-w-[62ch] flex-col gap-4 text-ink-soft">
              {copy.gap.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Case className="mt-8">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b-[3px] border-ink">
                    {copy.gap.table.head.map((h, i) => (
                      <th key={h} scope="col" className={`bd-h3 px-4 py-3 text-sm ${i === 1 ? "bg-amber-pale" : ""}`}>
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {copy.gap.table.rows.map(([seen, done]) => (
                    <tr key={seen} className="border-b-2 border-sky-deep last:border-b-0">
                      <td className="w-1/2 px-4 py-3 align-top text-ink-soft">{seen}</td>
                      <td className="w-1/2 bg-amber-pale/40 px-4 py-3 align-top font-medium">{done}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Case>
          </section>

          <Section id="programme" title={copy.programme.title} lead={copy.programme.lead} className="!px-0 !pt-0">
            <ol className="flex flex-col gap-gutter">
              {copy.programme.parts.map((part, p) => (
                <li key={part.title}>
                  <Case className="p-5">
                    <h3 className="bd-h3 text-lg">{part.title}</h3>
                    <ol className="mt-4 flex flex-col gap-3">
                      {part.katas.map((k, i) => {
                        const kata = firstKata[p] + i;
                        return (
                          <li key={k.title} className="flex gap-3">
                            <span className="bd-num" aria-hidden>
                              {String(kata).padStart(2, "0")}
                            </span>
                            <span className="min-w-0">
                              <span className="block font-semibold">
                                <span className="sr-only">{copy.programme.kata(kata)} · </span>
                                {k.title}
                              </span>
                              <span className="mt-0.5 block text-sm text-ink-soft">{k.exercise}</span>
                            </span>
                          </li>
                        );
                      })}
                    </ol>
                  </Case>
                </li>
              ))}
            </ol>
          </Section>

          <section aria-label={copy.belts.title} className="grid gap-gutter pb-16 sm:grid-cols-2">
            <Case className="flex flex-col gap-3 p-5">
              <h3 className="bd-h3 text-lg">{copy.belts.title}</h3>
              <ol aria-hidden className="grid grid-cols-7 gap-1.5">
                {belts.map((b) => (
                  <li key={b.id}>
                    <Belt id={b.id} className="h-3" />
                  </li>
                ))}
              </ol>
              <p className="text-sm text-ink-soft">{copy.belts.text}</p>
            </Case>
            <Case className="flex flex-col gap-3 p-5">
              <h3 className="bd-h3 text-lg">{copy.skills.title}</h3>
              <p className="text-sm text-ink-soft">{copy.skills.text}</p>
            </Case>
          </section>

          <section aria-labelledby="fin" className="pb-16">
            <h2 id="fin" className="bd-h2">
              {copy.deliverable.title}
            </h2>
            <Bulle className="mt-5 max-w-[62ch]">{copy.deliverable.text}</Bulle>
          </section>

          <section aria-label={copy.forYou.title} className="grid gap-gutter pb-16 sm:grid-cols-2">
            <ForWho title={copy.forYou.title} items={copy.forYou.items} />
            <ForWho title={copy.notForYou.title} items={copy.notForYou.items} soft />
          </section>

          <Section id="temoignages" title={copy.testimonials.title} className="!px-0 !pt-0">
            <Testimonials items={copy.testimonials.items} badge={copy.testimonials.badge} narrow />
          </Section>

          <section aria-labelledby="faq" className="pb-16">
            <h2 id="faq" className="bd-h2">
              {copy.faq.title}
            </h2>
            <div className="mt-8">
              <SalesFaq />
            </div>
          </section>
        </div>

        <aside id="offre" aria-label={copy.card.title} className="order-first scroll-mt-6 pt-10 lg:order-none lg:pt-16 lg:pb-16">
          <div className="lg:sticky lg:top-6">
            <OfferCard />
          </div>
        </aside>
      </main>

      <section aria-labelledby="go" className="mx-auto w-full max-w-6xl px-4 pb-24">
        <Case sky className="flex flex-col items-start gap-5 p-8 lg:flex-row lg:items-center lg:justify-between">
          <h2 id="go" className="bd-h3 max-w-[40ch] text-2xl">
            {copy.final.title}
          </h2>
          <SalesFinalCta />
        </Case>
      </section>
    </>
  );
}
