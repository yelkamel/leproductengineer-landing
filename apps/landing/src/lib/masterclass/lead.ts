import { z } from "zod";
import { LAUNCH_END_AT, LIMITS, QUIZ_QUESTION_IDS, STORAGE_KEY, WRITE_TIMEOUT_MS } from "./config";

/*
 * La partie pure du tunnel : validation du formulaire, fin du lancement,
 * mémoire locale du visiteur. Aucun appel Firebase ici (testé sans émulateur).
 */

const PHONE_PATTERN = /^\+?[0-9 .()-]{6,20}$/;

/** Formulaire d'inscription. Le téléphone est facultatif : une chaîne vide vaut « absent ». */
export const leadSchema = z.object({
  // Nettoyée avant d'être validée : « Ada@Example.com » collé avec une espace passe.
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("Adresse e-mail invalide.").max(LIMITS.email, `${LIMITS.email} caractères maximum.`)),
  firstName: z
    .string()
    .trim()
    .min(1, "Ton prénom est requis.")
    .max(LIMITS.firstName, `${LIMITS.firstName} caractères maximum.`),
  phone: z
    .string()
    .trim()
    .max(LIMITS.phone, `${LIMITS.phone} caractères maximum.`)
    .refine((v) => v === "" || PHONE_PATTERN.test(v), "Numéro de téléphone invalide.")
    .optional(),
  consent: z.literal(true, { error: "Coche la case pour recevoir la masterclass." }),
});
export type LeadValues = z.infer<typeof leadSchema>;

const answer = z
  .string()
  .trim()
  .min(1)
  .max(LIMITS.answer, `${LIMITS.answer} caractères maximum.`)
  .optional();

/** Réponses au quiz : de 0 à 3, une par question. Le quiz se passe. */
export const quizAnswersSchema = z.strictObject(
  Object.fromEntries(QUIZ_QUESTION_IDS.map((id) => [id, answer])) as Record<
    (typeof QUIZ_QUESTION_IDS)[number],
    typeof answer
  >,
);
export type QuizAnswers = z.infer<typeof quizAnswersSchema>;

/** Retire les réponses vides : seules les questions répondues partent en base. */
export function compactAnswers(answers: QuizAnswers): QuizAnswers {
  return Object.fromEntries(Object.entries(answers).filter(([, v]) => v)) as QuizAnswers;
}

/** La fin du lancement, la même pour tous, inscrits ou non. */
export function getLaunchEnd(): Date {
  return new Date(LAUNCH_END_AT);
}

/** Vrai dès que la fin du lancement est atteinte : le prix de lancement ne vaut plus. */
export function isLaunchOver(now: Date = new Date(), launchEnd: Date = getLaunchEnd()): boolean {
  return now.getTime() >= launchEnd.getTime();
}

export type TimeLeft = {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
};

/** Le temps restant, découpé pour un compte à rebours. Jamais négatif. */
export function timeLeft(deadline: Date, now: number = Date.now()): TimeLeft {
  const totalMs = Math.max(0, deadline.getTime() - now);
  const s = Math.floor(totalMs / 1000);
  return {
    totalMs,
    days: Math.floor(s / 86_400),
    hours: Math.floor((s % 86_400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
    expired: totalMs === 0,
  };
}

/** Ce que le navigateur retient du visiteur, d'une page et d'un rechargement à l'autre. */
const storedLeadSchema = z.object({
  id: z.string().regex(/^[A-Za-z0-9]{20}$/),
  signedUpAt: z.number().int().positive(),
});
export type StoredLead = z.infer<typeof storedLeadSchema>;

type KeyValueStorage = Pick<Storage, "getItem" | "setItem">;

/** localStorage peut manquer (rendu statique) ou lever (navigation privée) : on le tolère. */
function browserStorage(): KeyValueStorage | null {
  try {
    return typeof window === "undefined" ? null : window.localStorage;
  } catch {
    return null;
  }
}

export function readStoredLead(storage: KeyValueStorage | null = browserStorage()): StoredLead | null {
  try {
    const raw = storage?.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = storedLeadSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

/**
 * Retient le nouveau lead (son id sert à enregistrer les réponses au quiz). Une deuxième
 * inscription garde l'heure de la première.
 */
export function writeStoredLead(
  id: string,
  now: number = Date.now(),
  storage: KeyValueStorage | null = browserStorage(),
): StoredLead {
  const lead = { id, signedUpAt: readStoredLead(storage)?.signedUpAt ?? now };
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(lead));
  } catch {
    // Stockage plein ou bloqué : le lead est en base, seules les réponses au quiz seront perdues.
  }
  return lead;
}

/** Levée quand Firestore ne confirme pas une écriture à temps (réseau coupé, base injoignable). */
export class WriteTimeoutError extends Error {
  constructor(ms: number) {
    super(`Firestore n'a pas confirmé l'écriture en ${ms} ms.`);
    this.name = "WriteTimeoutError";
  }
}

/** Rejette avec WriteTimeoutError si la promesse ne se règle pas dans le délai. */
export function withTimeout<T>(promise: Promise<T>, ms: number = WRITE_TIMEOUT_MS): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new WriteTimeoutError(ms)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}
