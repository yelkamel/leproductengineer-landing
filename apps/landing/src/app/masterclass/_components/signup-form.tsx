"use client";

import { buttonClass, Case } from "@lpe/ui";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { masterclass, ROUTES } from "@/content/masterclass";
import { leadSchema, registerLead } from "@/lib/masterclass";

const copy = masterclass.signup.form;
type FieldName = "email" | "firstName" | "phone" | "consent";

/** Les messages d'erreur viennent du module de contenu, pas du schéma. */
const messages: Record<FieldName, string> = {
  email: copy.email.invalid,
  firstName: copy.firstName.invalid,
  phone: copy.phone.invalid,
  consent: copy.consent.invalid,
};

export function SignupForm({ id = "inscription" }: { id?: string }) {
  const router = useRouter();
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<"idle" | "pending" | "error">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const parsed = leadSchema.safeParse({
      email: String(data.get("email") ?? ""),
      firstName: String(data.get("firstName") ?? ""),
      phone: String(data.get("phone") ?? ""),
      consent: data.get("consent") === "on",
    });
    if (!parsed.success) {
      const next: Partial<Record<FieldName, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as FieldName;
        next[field] ??= messages[field];
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setStatus("pending");
    try {
      await registerLead(parsed.data);
      router.push(ROUTES.quiz);
    } catch {
      setStatus("error");
    }
  }

  const field = (name: "email" | "firstName" | "phone", type: string, autoComplete: string) => {
    const c = copy[name];
    const error = errors[name];
    return (
      <div className="flex flex-col gap-1.5">
        <label htmlFor={`${id}-${name}`} className="bd-label">
          {c.label}
        </label>
        <input
          id={`${id}-${name}`}
          name={name}
          type={type}
          autoComplete={autoComplete}
          placeholder={c.placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-${name}-error` : undefined}
          className="bd-input"
        />
        {error && (
          <p id={`${id}-${name}-error`} className="text-sm font-medium text-error">
            {error}
          </p>
        )}
      </div>
    );
  };

  return (
    <Case act className="p-5 sm:p-6">
      <p className="bd-kicker">{copy.kicker}</p>
      <h2 className="bd-h2 mt-2">{copy.title}</h2>
      <p className="mt-2 text-sm text-ink-soft">{copy.subtitle}</p>
      {/* method="post" : si le script ne s'est pas chargé, l'envoi natif ne met ni e-mail ni téléphone dans l'URL. */}
      <form method="post" noValidate onSubmit={onSubmit} className="mt-5 flex flex-col gap-4">
        {field("firstName", "text", "given-name")}
        {field("email", "email", "email")}
        {field("phone", "tel", "tel")}
        <div className="flex flex-col gap-1.5">
          <label className="flex items-start gap-2.5 text-sm">
            <input
              name="consent"
              type="checkbox"
              className="bd-check"
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
            />
            {copy.consent.label}
          </label>
          {errors.consent && (
            <p id={`${id}-consent-error`} className="text-sm font-medium text-error">
              {errors.consent}
            </p>
          )}
        </div>
        <button type="submit" disabled={status === "pending"} className={buttonClass("primary", { className: "w-full" })}>
          {status === "pending" ? copy.pending : `${copy.submit} →`}
        </button>
        {status === "error" && (
          <p role="alert" className="rounded-[4px] border-2 border-error bg-error-pale px-3 py-2 text-sm font-medium text-error">
            {copy.error}
          </p>
        )}
        <p className="text-center text-sm text-ink-soft">{copy.fineprint}</p>
      </form>
    </Case>
  );
}
