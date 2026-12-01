import { collection, doc, serverTimestamp, setDoc, updateDoc, type Firestore } from "firebase/firestore";
import { LEADS_COLLECTION } from "./config";
import {
  compactAnswers,
  leadSchema,
  quizAnswersSchema,
  withTimeout,
  type LeadValues,
  type QuizAnswers,
} from "./lead";

/*
 * Les écritures Firestore, la base en paramètre pour être testées contre l'émulateur
 * (src/lib/masterclass/leads.rules.test.ts).
 *
 * Modèle (voir firestore.rules) :
 *   leads/{leadId}  { email, firstName, phone?, consent: true, createdAt,
 *                     answers?: { q1?, q2?, q3? }, answersAt? }
 * Le client écrit mais ne relit jamais : l'id aléatoire (20 caractères) sert de clé
 * pour ajouter ses réponses, et ne donne accès à aucun autre lead.
 *
 * Chaque écriture rejette après WRITE_TIMEOUT_MS (WriteTimeoutError). Le SDK peut encore
 * l'envoyer plus tard : un visiteur qui réessaie peut donc laisser deux leads au même
 * e-mail, à dédoublonner à l'export.
 */

/** Crée le lead et renvoie son id. L'heure d'inscription est imposée par le serveur. */
export async function createLead(db: Firestore, values: LeadValues): Promise<string> {
  const { email, firstName, phone, consent } = leadSchema.parse(values);
  const ref = doc(collection(db, LEADS_COLLECTION));
  await withTimeout(
    setDoc(ref, {
      email,
      firstName,
      ...(phone ? { phone } : {}),
      consent,
      createdAt: serverTimestamp(),
    }),
  );
  return ref.id;
}

/** Enregistre les réponses au quiz. Aucune réponse : rien n'est écrit. */
export async function updateLeadAnswers(
  db: Firestore,
  leadId: string,
  answers: QuizAnswers,
): Promise<void> {
  const compact = compactAnswers(quizAnswersSchema.parse(answers));
  if (Object.keys(compact).length === 0) return;
  await withTimeout(
    updateDoc(doc(db, LEADS_COLLECTION, leadId), {
      answers: compact,
      answersAt: serverTimestamp(),
    }),
  );
}
