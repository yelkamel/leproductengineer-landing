/**
 * Fin du lancement, la même pour tous les visiteurs : jusqu'à cette date la formation est
 * à 79,99 €, ensuite à 299,99 €. Heure de Paris (+01:00 en hiver, +02:00 en été).
 * Le seul réglage du compte à rebours.
 *
 * ⚠️ PLACEHOLDER : date pas encore choisie par Youcef. À remplacer avant la mise en ligne.
 */
export const LAUNCH_END_AT = "2026-12-15T23:59:59+01:00";

/** Collection Firestore des leads (règle dans firestore.rules, à la racine du repo). */
export const LEADS_COLLECTION = "leads";

/** Les trois questions du quiz. L'écran associe chaque question à une de ces clés. */
export const QUIZ_QUESTION_IDS = ["q1", "q2", "q3"] as const;

/** Limites partagées avec firestore.rules : les changer des deux côtés. */
export const LIMITS = {
  email: 254,
  firstName: 60,
  phone: 20,
  answer: 300,
} as const;

/**
 * Délai max d'une écriture. Hors ligne, le SDK Firestore garde l'écriture en attente sans
 * jamais rejeter : passé ce délai, registerLead et saveQuizAnswers échouent pour que
 * l'écran puisse proposer de réessayer.
 */
export const WRITE_TIMEOUT_MS = 10_000;

/** Clé localStorage : l'id du lead et l'heure d'inscription, lus par les quatre pages. */
export const STORAGE_KEY = "lpe.masterclass.lead.v1";
