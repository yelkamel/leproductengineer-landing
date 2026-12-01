"use client";

/*
 * L'état du lancement, partagé par tous les éléments qui affichent un prix.
 * Une seule source : soit le lancement court (79,99 €, puis 299,99 €, avec le compte à rebours),
 * soit il est fini (299,99 € partout, sans compte à rebours ni mot « lancement »).
 */
import { buttonClass, CountdownCells, Faq } from "@lpe/ui";
import Link from "next/link";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { countdownUnits, formatLaunchDate, formatTimeLeft, masterclass, type LaunchState } from "@/content/masterclass";
import { timeLeft, type TimeLeft } from "@/lib/masterclass";
import { getLaunchEnd, isLaunchOver } from "../_lib/launch";

/** `date` = [DATE DE FIN DU LANCEMENT], déjà en français. */
type Launch = { state: LaunchState; left: TimeLeft | null; date: string };

const launchDate = formatLaunchDate(getLaunchEnd());

/**
 * L'état au moment du build : c'est celui du HTML statique. Le premier rendu client part de
 * lui aussi (sinon React lève l'erreur d'hydratation #418 quand le lancement s'est terminé
 * après le build), puis l'effet bascule sur l'heure réelle juste après le montage.
 */
const BUILD_TIME = new Date(process.env.LPE_BUILD_TIME ?? 0);
const initial: Launch = { state: isLaunchOver(BUILD_TIME) ? "over" : "running", left: null, date: launchDate };

const LaunchContext = createContext<Launch>(initial);

export function LaunchProvider({ children }: { children: ReactNode }) {
  const [launch, setLaunch] = useState<Launch>(initial);
  useEffect(() => {
    const end = getLaunchEnd();
    const tick = () => {
      const now = new Date();
      const over = isLaunchOver(now);
      setLaunch({ state: over ? "over" : "running", left: over ? null : timeLeft(end, now.getTime()), date: launchDate });
      return over;
    };
    if (tick()) return;
    const id = setInterval(() => {
      if (tick()) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, []);
  return <LaunchContext.Provider value={launch}>{children}</LaunchContext.Provider>;
}

export const useLaunch = () => useContext(LaunchContext);

const pad = (n: number) => String(n).padStart(2, "0");
const leftText = (left: TimeLeft | null) => (left ? formatTimeLeft(left) : null);

/** Le bandeau du compte à rebours, identique pour tous les visiteurs. Absent après le lancement. */
export function CountdownBand({ back }: { back?: { href: string; label: string } }) {
  const { state, left, date } = useLaunch();
  const copy = masterclass.countdownBand;
  if (state === "over") {
    return back ? (
      <div className="bd-band">
        <div className="mx-auto max-w-6xl px-4 py-3">
          <Link href={back.href} className="font-letter text-sm font-bold text-sky hover:underline">
            ← {back.label}
          </Link>
        </div>
      </div>
    ) : null;
  }
  return (
    <div className="bd-band">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-4 py-5">
        <div className="min-w-0 max-w-[60ch]">
          {back && (
            <Link href={back.href} className="mb-2 inline-block font-letter text-sm font-bold text-sky hover:underline">
              ← {back.label}
            </Link>
          )}
          <p className="font-title text-xl font-black italic uppercase leading-tight sm:text-2xl">{copy.title(date)}</p>
          <p className="mt-1.5 text-sm text-sky">{copy.note}</p>
        </div>
        {/* Avant le premier calcul côté navigateur, les cases gardent leur place avec des tirets. */}
        <div role="timer" aria-live="off" aria-label={leftText(left) ?? undefined} className="flex items-center gap-3">
          <span className="font-letter text-sm font-bold text-sky">{copy.left}</span>
          <CountdownCells
            parts={[
              { value: left ? pad(left.days) : "--", unit: countdownUnits.days },
              { value: left ? pad(left.hours) : "--", unit: countdownUnits.hours },
              { value: left ? pad(left.minutes) : "--", unit: countdownUnits.minutes },
              { value: left ? pad(left.seconds) : "--", unit: countdownUnits.seconds },
            ]}
          />
        </div>
      </div>
    </div>
  );
}

/** Le prix de la carte d'offre, page vidéo. */
export function VideoOfferPrice() {
  const { state, date } = useLaunch();
  const copy = masterclass.video.offer;
  return (
    <div>
      <p className="bd-price">{copy.price[state]}</p>
      {state === "running" && <p className="mt-2 text-sm text-ink-soft">{copy.priceNote(date)}</p>}
    </div>
  );
}

/** Le bouton du haut de la page de vente et sa note. */
export function SalesHeroCta() {
  const { state, left, date } = useLaunch();
  const copy = masterclass.offer;
  return (
    <div className="mt-7 flex flex-col items-start gap-2">
      <a href="#offre" className={buttonClass("primary")}>
        {copy.cta[state]}
      </a>
      {state === "running" && <p className="text-sm text-ink-soft">{copy.ctaNote(date, leftText(left))}</p>}
    </div>
  );
}

/** Le prix de la carte collante, page de vente. */
export function SalesCardPrice() {
  const { state, left, date } = useLaunch();
  const card = masterclass.offer.card;
  return (
    <div>
      <p className="bd-price">{card.price[state]}</p>
      {state === "running" && (
        <>
          <p className="mt-2 text-sm font-semibold">{card.priceNote}</p>
          <p className="mt-1 text-sm text-ink-soft">{card.deadline(date, leftText(left))}</p>
        </>
      )}
    </div>
  );
}

/** La FAQ de la page de vente : la question sur le prix de lancement part avec le lancement. */
export function SalesFaq() {
  const { state, date } = useLaunch();
  const faq = masterclass.offer.faq;
  return <Faq items={state === "running" ? [faq.first, faq.launchOnly(date), ...faq.items] : [faq.first, ...faq.items]} />;
}

/** L'appel final, page de vente. */
export function SalesFinalCta() {
  const { state, date } = useLaunch();
  const final = masterclass.offer.final;
  return (
    <div className="flex flex-col items-start gap-2">
      <a href="#offre" className={buttonClass("secondary")}>
        {final.cta[state]}
      </a>
      {state === "running" && <p className="text-sm text-ink-soft">{final.note(date)}</p>}
    </div>
  );
}
