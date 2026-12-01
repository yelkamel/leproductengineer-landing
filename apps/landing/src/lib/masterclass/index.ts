/**
 * Tunnel masterclass : la couche données (ticket #4). Les écrans (ticket #3) n'appellent
 * que ce fichier. Côté client uniquement (export statique, pas de backend).
 *
 *   registerLead(values)           → Promise<string>   crée le lead, renvoie son id
 *   saveQuizAnswers(leadId, ans)   → Promise<void>     0 à 3 réponses { q1?, q2?, q3? },
 *                                                      rien d'écrit si le quiz est passé
 *   getStoredLead()                → StoredLead | null { id, signedUpAt } du visiteur
 *   getLaunchEnd()                 → Date              fin du lancement, la même pour tous
 *   isLaunchOver(now?)             → boolean           vrai une fois cette date passée
 *   timeLeft(deadline, now?)       → TimeLeft          jours/heures/minutes/secondes
 *   getDeadline()                  → Date              obsolète : alias de getLaunchEnd()
 *
 *   Les deux écritures rejettent (WriteTimeoutError) si Firestore ne répond pas en
 *   WRITE_TIMEOUT_MS : l'écran affiche une erreur et laisse réessayer.
 *
 *   leadSchema, quizAnswersSchema  schémas Zod (zodResolver pour React Hook Form)
 *   LAUNCH_END_AT                  la fin du lancement (ISO, heure de Paris)
 *
 * Le compte à rebours ne dépend plus du visiteur : une seule date de fin de lancement
 * (79,99 € avant, 299,99 € après), inscrit ou non. Le navigateur (localStorage) ne
 * retient que l'id du lead, pour y ajouter les réponses au quiz.
 *
 * Les leads ne se relisent pas depuis le client : export par la console Firebase ou
 * un script admin (voir firestore.rules).
 */
import { db } from "../firebase";
import { createLead, updateLeadAnswers } from "./firestore";
import { getLaunchEnd, readStoredLead, writeStoredLead, type LeadValues, type QuizAnswers, type StoredLead } from "./lead";

export { LAUNCH_END_AT, QUIZ_QUESTION_IDS } from "./config";
export { getLaunchEnd, isLaunchOver, leadSchema, quizAnswersSchema, timeLeft, WriteTimeoutError } from "./lead";
export type { LeadValues, QuizAnswers, StoredLead, TimeLeft } from "./lead";

export async function registerLead(values: LeadValues): Promise<string> {
  const id = await createLead(db, values);
  writeStoredLead(id);
  return id;
}

export function saveQuizAnswers(leadId: string, answers: QuizAnswers): Promise<void> {
  return updateLeadAnswers(db, leadId, answers);
}

export function getStoredLead(): StoredLead | null {
  return readStoredLead();
}

/** @deprecated Gardé le temps que les écrans passent à getLaunchEnd(). */
export function getDeadline(): Date {
  return getLaunchEnd();
}
