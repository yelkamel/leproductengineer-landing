"use client";

import { Button, buttonClass, ProgressBar } from "@lpe/ui";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { masterclass, MULTI_SEPARATOR, ROUTES } from "@/content/masterclass";
import { getStoredLead, saveQuizAnswers, type QuizAnswers } from "@/lib/masterclass";

const copy = masterclass.quiz;
const steps = copy.steps;
type Picks = Partial<Record<(typeof steps)[number]["id"], string[]>>;

/** Les choix deviennent les réponses du module de données : une chaîne par question répondue. */
function toAnswers(picks: Picks): QuizAnswers {
  const answers: QuizAnswers = {};
  for (const step of steps) {
    const chosen = picks[step.id];
    if (chosen?.length) answers[step.id] = chosen.join(MULTI_SEPARATOR);
  }
  return answers;
}

/**
 * Trois questions. Choix unique ou multiple selon la copy. Chaque étape se passe : le lien vers
 * la vidéo reste visible, et ce qui a déjà été répondu part quand même.
 */
export function Quiz() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [picks, setPicks] = useState<Picks>({});
  const [pending, setPending] = useState(false);

  const step = steps[index];
  const chosen = picks[step.id] ?? [];
  const last = index === steps.length - 1;

  function toggle(option: string) {
    const next = step.multiple
      ? chosen.includes(option)
        ? chosen.filter((o) => o !== option)
        : [...chosen, option]
      : [option];
    setPicks({ ...picks, [step.id]: next });
  }

  /** Un échec d'enregistrement n'empêche jamais de voir la vidéo. */
  async function goToVideo() {
    if (pending) return;
    setPending(true);
    const lead = getStoredLead();
    if (lead) await saveQuizAnswers(lead.id, toAnswers(picks)).catch(() => undefined);
    router.push(ROUTES.video);
  }

  function next() {
    if (!chosen.length) return;
    if (last) void goToVideo();
    else setIndex(index + 1);
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <ProgressBar value={index + 1} max={steps.length} label={copy.progressLabel} />
        <p className="font-mono text-[11px] text-ink-soft uppercase">{copy.stepOf(index + 1, steps.length)}</p>
      </div>
      <p className="text-ink-soft">{copy.intro}</p>

      <fieldset key={step.id} className="flex flex-col gap-gutter">
        <legend className="mb-4">
          <span className="bd-h2 block">{step.question}</span>
          <span className="bd-kicker mt-2 block">{step.multiple ? copy.multiple : copy.single}</span>
        </legend>
        {step.options.map((option, i) => (
          <label key={option} className="bd-choice">
            <input
              type={step.multiple ? "checkbox" : "radio"}
              name={step.id}
              value={option}
              checked={chosen.includes(option)}
              onChange={() => toggle(option)}
              className="sr-only"
            />
            <span className="bd-num" aria-hidden>
              {i + 1}
            </span>
            <span className="min-w-0">{option}</span>
          </label>
        ))}
      </fieldset>

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            {index > 0 && (
              <Button variant="ghost" onClick={() => setIndex(index - 1)} disabled={pending}>
                ← {copy.back}
              </Button>
            )}
            <Button onClick={next} disabled={!chosen.length || pending}>
              {pending ? copy.pending : last ? copy.finish : copy.next}
            </Button>
          </div>
          {last && <p className="text-sm text-ink-soft">{copy.finishNote}</p>}
        </div>
        <Link
          href={ROUTES.video}
          onClick={(e) => {
            e.preventDefault();
            void goToVideo();
          }}
          className={buttonClass("secondary")}
        >
          {copy.skip}
        </Link>
      </div>
    </div>
  );
}
