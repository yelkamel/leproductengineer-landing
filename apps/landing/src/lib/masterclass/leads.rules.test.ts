import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  type RulesTestEnvironment,
} from "@firebase/rules-unit-testing";
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
  type Firestore,
} from "firebase/firestore";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { createLead, updateLeadAnswers } from "./firestore";

/*
 * Règles de la collection leads, contre l'émulateur Firestore : npm run test:rules.
 * Les écritures « légitimes » passent par le vrai code du module (createLead,
 * updateLeadAnswers) ; les tentatives hostiles écrivent à la main.
 */

let env: RulesTestEnvironment;
let anon: Firestore;

const rules = readFileSync(fileURLToPath(new URL("../../../../../firestore.rules", import.meta.url)), "utf8");
const lead = { email: "ada@example.com", firstName: "Ada", consent: true as const };
const ref = (id: string) => doc(anon, "leads", id);
const ID = "abcdefghij0123456789";

beforeAll(async () => {
  env = await initializeTestEnvironment({ projectId: "demo-leproductengineer", firestore: { rules } });
});
afterAll(() => env.cleanup());
beforeEach(async () => {
  await env.clearFirestore();
  anon = env.unauthenticatedContext().firestore() as unknown as Firestore;
});

describe("leads: create", () => {
  it("lets an anonymous visitor register through the module", async () => {
    const id = await assertSucceeds(createLead(anon, { ...lead, phone: "+33 6 12 34 56 78" }));
    expect(id).toMatch(/^[A-Za-z0-9]{20}$/);
  });

  it("rejects a client-chosen signup time", async () => {
    await assertFails(setDoc(ref(ID), { ...lead, createdAt: Timestamp.fromMillis(0) }));
  });

  it("rejects missing consent, extra fields, bad types and sizes", async () => {
    const at = serverTimestamp();
    await assertFails(setDoc(ref(ID), { ...lead, consent: false, createdAt: at }));
    await assertFails(setDoc(ref(ID), { email: "ada@example.com", firstName: "Ada", createdAt: at }));
    await assertFails(setDoc(ref(ID), { ...lead, createdAt: at, isAdmin: true }));
    await assertFails(setDoc(ref(ID), { ...lead, email: "nope", createdAt: at }));
    await assertFails(setDoc(ref(ID), { ...lead, firstName: "a".repeat(61), createdAt: at }));
    await assertFails(setDoc(ref(ID), { ...lead, phone: 612345678, createdAt: at }));
    await assertFails(setDoc(ref(ID), { ...lead, createdAt: at, answers: { q1: "a" } }));
  });

  it("rejects a guessable, non-random id", async () => {
    await assertFails(setDoc(ref("admin"), { ...lead, createdAt: serverTimestamp() }));
  });
});

describe("leads: answers", () => {
  it("lets the visitor add then change 1 to 3 answers through the module", async () => {
    const id = await createLead(anon, lead);
    await assertSucceeds(updateLeadAnswers(anon, id, { q1: "Dev front" }));
    await assertSucceeds(updateLeadAnswers(anon, id, { q1: "Dev back", q2: "1 an", q3: "Lancer" }));
  });

  it("rejects touching anything but the answers", async () => {
    const id = await createLead(anon, lead);
    await assertFails(updateDoc(ref(id), { email: "evil@example.com" }));
    await assertFails(updateDoc(ref(id), { answers: { q1: "a" }, answersAt: serverTimestamp(), consent: false }));
  });

  it("rejects unknown questions, overlong answers and a client time", async () => {
    const id = await createLead(anon, lead);
    const at = serverTimestamp();
    await assertFails(updateDoc(ref(id), { answers: { q4: "a" }, answersAt: at }));
    await assertFails(updateDoc(ref(id), { answers: { q1: "a".repeat(301) }, answersAt: at }));
    await assertFails(updateDoc(ref(id), { answers: { q1: 42 }, answersAt: at }));
    await assertFails(updateDoc(ref(id), { answers: { q1: "a" }, answersAt: Timestamp.fromMillis(0) }));
  });

  it("cannot create a lead through an update", async () => {
    await assertFails(updateLeadAnswers(anon, ID, { q1: "a" }));
  });
});

describe("leads: no client read", () => {
  it("blocks get, list and delete, even with the lead id", async () => {
    const id = await createLead(anon, lead);
    await assertFails(getDoc(ref(id)));
    await assertFails(getDocs(collection(anon, "leads")));
    const signedIn = env.authenticatedContext("someone").firestore() as unknown as Firestore;
    await assertFails(getDoc(doc(signedIn, "leads", id)));
    await assertFails(getDocs(collection(signedIn, "leads")));
    await assertFails(deleteDoc(ref(id)));
  });
});
