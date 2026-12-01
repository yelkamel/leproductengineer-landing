/*
 * Composants « Dojo BD » partagés par la landing et la plateforme.
 * Purement présentationnels : pas d'état, pas de données. Le style vit dans ../theme.css.
 */
import type { BeltId } from "@lpe/curriculum";
import type { ButtonHTMLAttributes, CSSProperties, HTMLAttributes, ReactNode } from "react";

function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}

/* ---------- Case ---------- */

export function Case({
  act = false,
  sky = false,
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  /** L'ombre en aplat : réservée à la seule chose à faire maintenant. */
  act?: boolean;
  /** Fond ciel au lieu du papier. */
  sky?: boolean;
}) {
  return <div className={cx("bd-case", act && "bd-case-act", sky && "bd-sky", className)} {...props} />;
}

/* ---------- Textes BD ---------- */

/** Le contexte : où tu es, ce qu'on attend de toi. */
export function Recit({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cx("bd-recit", className)} {...props} />;
}

/** La voix de Youcef, ton guide. Une ou deux phrases, jamais un cours entier. */
export function Bulle({
  tail = "down",
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { tail?: "down" | "left" }) {
  return <div className={cx("bd-bulle", tail === "left" && "bd-bulle-left", className)} {...props} />;
}

/** La réussite, et rien d'autre. Une seule par écran. */
export function Oss({ children = "Oss !", className, style }: { children?: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <span className={cx("bd-oss bd-pop", className)} style={style}>
      {children}
    </span>
  );
}

/** Le tampon du kata validé. */
export function Hanko({ label = "Kata validé" }: { label?: string }) {
  return (
    <span className="bd-hanko" role="img" aria-label={label}>
      <span aria-hidden lang="ja">
        型
      </span>
    </span>
  );
}

/** L'emplacement vide d'un tampon. */
export function Slot() {
  return <span className="bd-slot" aria-hidden />;
}

/* ---------- Fiche demande ---------- */

export function Fiche({
  from,
  note,
  struck = false,
  className,
  children,
}: {
  /** Ce qu'est la fiche (« Demande · client »). */
  from: string;
  /** Annotation manuscrite : une question ou une décision, jamais une décoration. */
  note?: ReactNode;
  /** Barre le contenu, quand il a été remis en question. */
  struck?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cx("bd-fiche", className)}>
      <span className="bd-fiche-from">{from}</span>
      {struck ? <s>{children}</s> : children}
      {note && <span className="bd-fiche-note">{note}</span>}
    </div>
  );
}

/* ---------- Ceinture ---------- */

export function Belt({ id, className, style }: { id: BeltId; className?: string; style?: CSSProperties }) {
  return (
    <div
      aria-hidden
      className={cx("bd-belt", id === "noire" && "bd-belt-noire", className)}
      style={{ "--belt": `var(--belt-${id})`, ...style } as CSSProperties}
    />
  );
}

/** Les crans posés vers la ceinture suivante. */
export function Notches({ done, total, children }: { done: number; total: number; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-1.5 font-letter text-[13px] font-bold">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} aria-hidden className={cx("bd-notch", i < done && "bd-notch-on")} />
      ))}
      {children && <span className="ml-1">{children}</span>}
    </div>
  );
}

/** Le nœud de ceinture : l'emblème, à côté du nom. */
export function Knot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" aria-hidden className={cx("h-[22px] w-[34px] fill-current", className)}>
      <rect x="0" y="9" width="24" height="12" />
      <rect x="36" y="9" width="24" height="12" />
      <rect x="21" y="6" width="18" height="18" rx="2" />
      <path d="M24 22 L16 40 L25 40 L30 25 Z" />
      <path d="M36 22 L44 40 L35 40 L30 25 Z" />
    </svg>
  );
}

/**
 * La marque de la formation : le nœud de ceinture noire sur une tuile ambre encrée.
 * Même dessin que le favicon (`src/app/icon.svg` de chaque app) : les modifier ensemble.
 */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={cx("h-7 w-7 flex-none", className)}>
      <rect x="2" y="2" width="60" height="60" rx="12" fill="var(--amber)" stroke="var(--ink)" strokeWidth="4" />
      <g fill="var(--ink)">
        <rect x="5" y="22" width="54" height="11" rx="1.5" />
        <path d="M26 31 L14 53 L24 56 L32 36 Z" />
        <path d="M38 31 L50 53 L40 56 L32 36 Z" />
        <rect x="22" y="18" width="20" height="19" rx="3.5" />
      </g>
      <path d="M25 21.5 L39 33.5" stroke="var(--amber)" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ children = "Le Product Engineer" }: { children?: ReactNode }) {
  return (
    <span className="flex items-center gap-2 font-title text-base font-black italic uppercase leading-none">
      <Mark />
      {children}
    </span>
  );
}

/* ---------- Boutons ---------- */

export type ButtonVariant = "primary" | "secondary" | "ghost";

export function buttonClass(variant: ButtonVariant = "primary", { small = false, className }: { small?: boolean; className?: string } = {}) {
  return cx("bd-btn", `bd-btn-${variant}`, small && "bd-btn-sm", className);
}

export function Button({
  variant = "primary",
  small = false,
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant; small?: boolean }) {
  return <button type={type} className={buttonClass(variant, { small, className })} {...props} />;
}

/* ---------- Le guide ---------- */

/** Youcef parle : son portrait dans une petite case, sa phrase dans une bulle. */
export function GuideSays({
  src,
  alt = "Youcef, ton guide",
  size = 92,
  children,
}: {
  src: string;
  alt?: string;
  size?: number;
  children: ReactNode;
}) {
  return (
    <div className="grid items-end gap-2.5" style={{ gridTemplateColumns: `${size}px minmax(0, 1fr)` }}>
      <div className="bd-case aspect-square">
        <img
          src={src}
          alt={alt}
          width={size}
          height={size}
          className="bd-art"
          // Cadre serré sur le visage : les visuels provisoires portent un titre en haut et une signature en bas.
          style={{ objectPosition: "50% 0%", transform: "scale(2)", transformOrigin: "50% 56%" }}
        />
      </div>
      <Bulle tail="left">{children}</Bulle>
    </div>
  );
}

/* ---------- Tunnel masterclass ---------- */

/** Une étiquette « exemple » : le contenu affiché est provisoire. */
export function Tag({ children = "exemple", className }: { children?: ReactNode; className?: string }) {
  return <span className={cx("bd-tag", className)}>{children}</span>;
}

/** Le compte à rebours, en cases. Purement présentationnel : l'heure vient de l'appelant. */
export function CountdownCells({ parts }: { parts: Array<{ value: string; unit: string }> }) {
  return (
    <div className="flex gap-1.5 sm:gap-2">
      {parts.map((p) => (
        <span key={p.unit} className="bd-count">
          <span className="bd-count-value">{p.value}</span>
          <span className="bd-count-unit">{p.unit}</span>
        </span>
      ))}
    </div>
  );
}

export function ProgressBar({ value, max, label }: { value: number; max: number; label: string }) {
  const ratio = Math.min(value, max) / max;
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className="bd-progress">
      <div className="bd-progress-fill" style={{ transform: `scaleX(${ratio})` }} />
    </div>
  );
}

/** Une liste numérotée en cases : bénéfices, étapes, programme. */
export function NumberedList({
  items,
  className,
}: {
  items: Array<{ title: ReactNode; text?: ReactNode }>;
  className?: string;
}) {
  return (
    <ol className={cx("flex flex-col gap-4", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="bd-num" aria-hidden>
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="min-w-0">
            <span className="block font-semibold">{item.title}</span>
            {item.text && <span className="mt-1 block text-sm text-ink-soft">{item.text}</span>}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** FAQ en accordéon, sans JavaScript. */
export function Faq({ items }: { items: Array<{ q: string; a: ReactNode }> }) {
  return (
    <div className="flex flex-col gap-gutter">
      {items.map((f) => (
        <details key={f.q} className="group bd-case px-5 py-4">
          <summary className="cursor-pointer list-none font-semibold marker:hidden">
            <span className="flex items-center justify-between gap-4">
              {f.q}
              <span aria-hidden className="text-2xl leading-none font-semibold transition group-open:rotate-45">
                +
              </span>
            </span>
          </summary>
          <p className="mt-2 text-[15px] text-ink-soft">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
