/*
 * Blocs partagés par les pages du tunnel. Aucune chaîne en dur : tout arrive en props
 * depuis src/content/masterclass.ts.
 */
import { Case, Logo, Tag } from "@lpe/ui";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Testimonial } from "@/content/masterclass";

/** Titre avec un mot surligné en négatif, comme sur la landing. */
export function HighlightTitle({
  as: As = "h1",
  id,
  title,
  className = "bd-title",
}: {
  as?: "h1" | "h2";
  id?: string;
  title: { before: string; highlight: string; after: string };
  className?: string;
}) {
  return (
    <As id={id} className={className}>
      {title.before} <span className="bd-title-inv">{title.highlight}</span>
      {title.after && ` ${title.after}`}
    </As>
  );
}

/** En-tête minimal du tunnel : le logo, aucune sortie. */
export function FunnelHeader({ home }: { home: string }) {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center px-4 py-5">
      <Link href="/" aria-label={home}>
        <Logo />
      </Link>
    </header>
  );
}

export function Section({
  id,
  title,
  lead,
  className = "",
  children,
}: {
  id: string;
  title: string;
  lead?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className={`mx-auto max-w-6xl px-4 py-16 sm:py-20 ${className}`}>
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
        <h2 id={id} className="bd-h2">
          {title}
        </h2>
        {lead && <p className="max-w-[56ch] text-ink-soft">{lead}</p>}
      </div>
      <div className="mt-8">{children}</div>
    </section>
  );
}

/** Témoignages en cartes texte. Un témoignage provisoire porte l'étiquette « exemple ». */
export function Testimonials({
  items,
  badge,
  narrow = false,
}: {
  items: readonly Testimonial[];
  badge: string;
  narrow?: boolean;
}) {
  return (
    <ul className={`grid gap-gutter ${narrow ? "" : "md:grid-cols-3"}`}>
      {items.map((t) => (
        <li key={t.quote}>
          <Case className="flex h-full flex-col gap-4 p-5">
            {t.placeholder && <Tag className="self-start">{badge}</Tag>}
            <blockquote className="flex-1 font-letter text-[15px] leading-relaxed">« {t.quote} »</blockquote>
            <div className="flex flex-col gap-1">
              <p className="text-sm font-semibold">
                {t.name} · <span className="font-normal text-ink-soft">{t.role}</span>
              </p>
              <p className="font-mono text-[11px] text-ink-soft uppercase">{t.kata}</p>
            </div>
          </Case>
        </li>
      ))}
    </ul>
  );
}

/** Une liste à coches, pour les preuves sous une offre. */
export function CheckList({
  items,
  single = false,
  className = "",
}: {
  items: readonly string[];
  single?: boolean;
  className?: string;
}) {
  return (
    <ul className={`grid grid-cols-1 gap-x-4 gap-y-1.5 text-sm ${single ? "" : "sm:grid-cols-2"} ${className}`}>
      {items.map((p) => (
        <li key={p} className="flex gap-2">
          <span aria-hidden className="font-bold">
            ✓
          </span>
          {p}
        </li>
      ))}
    </ul>
  );
}

export function FunnelFooter({ text }: { text: string }) {
  return (
    <footer className="border-t-[3px] border-ink bg-paper py-8 text-center font-mono text-xs text-ink-soft">
      © {new Date().getFullYear()} {text}
    </footer>
  );
}
