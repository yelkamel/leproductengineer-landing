import { afterEach, describe, expect, it, vi } from "vitest";
import { LAUNCH_END_AT, STORAGE_KEY } from "./config";
import {
  compactAnswers,
  getLaunchEnd,
  isLaunchOver,
  leadSchema,
  quizAnswersSchema,
  readStoredLead,
  timeLeft,
  withTimeout,
  WriteTimeoutError,
  writeStoredLead,
} from "./lead";

const valid = { email: "Ada@Example.com ", firstName: " Ada ", consent: true as const };
const LEAD_ID = "abcdefghij0123456789";

function memoryStorage(initial: Record<string, string> = {}) {
  const data = new Map(Object.entries(initial));
  return {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => void data.set(k, v),
  };
}

describe("leadSchema", () => {
  it("accepts a lead without phone and normalises e-mail and first name", () => {
    const r = leadSchema.safeParse(valid);
    expect(r.success).toBe(true);
    expect(r.data).toEqual({ email: "ada@example.com", firstName: "Ada", consent: true });
  });

  it("accepts an empty or valid phone, rejects a malformed one", () => {
    expect(leadSchema.safeParse({ ...valid, phone: "" }).success).toBe(true);
    expect(leadSchema.safeParse({ ...valid, phone: "+33 6 12 34 56 78" }).success).toBe(true);
    const r = leadSchema.safeParse({ ...valid, phone: "call me" });
    expect(r.success).toBe(false);
    expect(r.error?.issues[0]?.path).toEqual(["phone"]);
  });

  it("requires consent, a first name and a valid e-mail", () => {
    expect(leadSchema.safeParse({ ...valid, consent: false }).error?.issues[0]?.path).toEqual(["consent"]);
    expect(leadSchema.safeParse({ ...valid, firstName: "  " }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("enforces the same size limits as firestore.rules", () => {
    expect(leadSchema.safeParse({ ...valid, firstName: "a".repeat(61) }).success).toBe(false);
    expect(leadSchema.safeParse({ ...valid, email: `${"a".repeat(250)}@x.fr` }).success).toBe(false);
  });
});

describe("quizAnswersSchema", () => {
  it("accepts 0 to 3 answers", () => {
    expect(quizAnswersSchema.safeParse({}).success).toBe(true);
    expect(quizAnswersSchema.safeParse({ q1: "a", q2: "b", q3: "c" }).success).toBe(true);
  });

  it("rejects unknown questions and overlong answers", () => {
    expect(quizAnswersSchema.safeParse({ q4: "a" }).success).toBe(false);
    expect(quizAnswersSchema.safeParse({ q1: "a".repeat(301) }).success).toBe(false);
  });

  it("compactAnswers drops skipped questions", () => {
    expect(compactAnswers({ q1: "a", q2: undefined })).toEqual({ q1: "a" });
  });
});

describe("getLaunchEnd / isLaunchOver / timeLeft", () => {
  const end = getLaunchEnd();

  it("is the single LAUNCH_END_AT date, Paris time, the same for everyone", () => {
    expect(end.getTime()).toBe(Date.parse(LAUNCH_END_AT));
    expect(Number.isNaN(end.getTime())).toBe(false);
    expect(LAUNCH_END_AT).toMatch(/[+-]0[12]:00$/);
  });

  it("is not over before the end, over from the end onwards", () => {
    expect(isLaunchOver(new Date(end.getTime() - 1))).toBe(false);
    expect(isLaunchOver(end)).toBe(true);
    expect(isLaunchOver(new Date(end.getTime() + 86_400_000))).toBe(true);
  });

  it("reads a Paris winter date correctly", () => {
    const parisEnd = new Date("2026-12-15T23:59:59+01:00");
    expect(isLaunchOver(new Date("2026-12-15T22:59:58Z"), parisEnd)).toBe(false);
    expect(isLaunchOver(new Date("2026-12-15T22:59:59Z"), parisEnd)).toBe(true);
  });

  it("splits the remaining time", () => {
    const deadline = new Date(Date.UTC(2026, 10, 24, 12, 0, 0));
    const now = Date.UTC(2026, 10, 22, 12, 0, 0) + 3_723_000; // 1 h 2 min 3 s après J-2
    expect(timeLeft(deadline, now)).toEqual({
      totalMs: 2 * 86_400_000 - 3_723_000,
      days: 1,
      hours: 22,
      minutes: 57,
      seconds: 57,
      expired: false,
    });
  });

  it("never goes below zero once expired", () => {
    expect(timeLeft(end, end.getTime() + 5000)).toMatchObject({ totalMs: 0, expired: true });
  });
});

describe("stored lead", () => {
  it("round-trips the id and signup time", () => {
    const storage = memoryStorage();
    writeStoredLead(LEAD_ID, 1000, storage);
    expect(readStoredLead(storage)).toEqual({ id: LEAD_ID, signedUpAt: 1000 });
  });

  it("keeps the first signup time when the visitor registers again", () => {
    const storage = memoryStorage();
    writeStoredLead(LEAD_ID, 1000, storage);
    const second = writeStoredLead("ZYXWVUTSRQ9876543210", 9000, storage);
    expect(second).toEqual({ id: "ZYXWVUTSRQ9876543210", signedUpAt: 1000 });
  });

  it("ignores missing, corrupt or tampered data", () => {
    expect(readStoredLead(null)).toBeNull();
    expect(readStoredLead(memoryStorage())).toBeNull();
    expect(readStoredLead(memoryStorage({ [STORAGE_KEY]: "{oops" }))).toBeNull();
    expect(readStoredLead(memoryStorage({ [STORAGE_KEY]: '{"id":"x","signedUpAt":1}' }))).toBeNull();
  });

  it("survives a storage that throws", () => {
    const broken = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => {
        throw new Error("blocked");
      },
    };
    expect(readStoredLead(broken)).toBeNull();
    expect(writeStoredLead(LEAD_ID, 1000, broken)).toEqual({ id: LEAD_ID, signedUpAt: 1000 });
  });
});

describe("withTimeout", () => {
  afterEach(() => vi.useRealTimers());

  it("rejects with WriteTimeoutError when the write never settles", async () => {
    vi.useFakeTimers();
    const pending = withTimeout(new Promise(() => {}), 1000);
    const assertion = expect(pending).rejects.toBeInstanceOf(WriteTimeoutError);
    await vi.advanceTimersByTimeAsync(1000);
    await assertion;
  });

  it("passes through a write that settles in time, success or failure", async () => {
    await expect(withTimeout(Promise.resolve("ok"), 1000)).resolves.toBe("ok");
    await expect(withTimeout(Promise.reject(new Error("permission-denied")), 1000)).rejects.toThrow(
      "permission-denied",
    );
  });
});
