import type { Firestore } from "firebase/firestore";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { WRITE_TIMEOUT_MS } from "./config";
import { createLead, updateLeadAnswers } from "./firestore";
import { WriteTimeoutError } from "./lead";

/* Firestore injoignable : le SDK accepte l'écriture et ne la confirme jamais. */
vi.mock("firebase/firestore", () => ({
  collection: vi.fn(() => ({})),
  doc: vi.fn(() => ({ id: "abcdefghij0123456789" })),
  serverTimestamp: vi.fn(() => "serverTimestamp"),
  setDoc: vi.fn(() => new Promise(() => {})),
  updateDoc: vi.fn(() => new Promise(() => {})),
}));

const db = {} as Firestore;
const lead = { email: "ada@example.com", firstName: "Ada", consent: true as const };

describe("writes when Firestore is unreachable", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("createLead rejects after WRITE_TIMEOUT_MS instead of hanging", async () => {
    const assertion = expect(createLead(db, lead)).rejects.toBeInstanceOf(WriteTimeoutError);
    await vi.advanceTimersByTimeAsync(WRITE_TIMEOUT_MS);
    await assertion;
  });

  it("updateLeadAnswers rejects after WRITE_TIMEOUT_MS instead of hanging", async () => {
    const assertion = expect(updateLeadAnswers(db, "abcdefghij0123456789", { q1: "a" })).rejects.toBeInstanceOf(
      WriteTimeoutError,
    );
    await vi.advanceTimersByTimeAsync(WRITE_TIMEOUT_MS);
    await assertion;
  });

  it("a skipped quiz writes nothing, so it cannot hang", async () => {
    await expect(updateLeadAnswers(db, "abcdefghij0123456789", {})).resolves.toBeUndefined();
  });
});
