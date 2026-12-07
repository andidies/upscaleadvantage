"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { submitInquiry } from "@/app/actions/inquiry";
import type { Dictionary, ServiceKey } from "@/content/types";
import { serviceKeys } from "@/content/types";
import type { Locale } from "@/lib/i18n";
import {
  LIMITS,
  type InquiryField,
  type InquiryState,
  type InquiryValues,
} from "@/lib/inquiry/types";

type FormCopy = Dictionary["contact"]["form"];

export interface ContactFormProps {
  locale: Locale;
  copy: FormCopy;
  services: { key: ServiceKey; name: string }[];
  bookingHref?: string;
  contactEmail?: string;
  privacyHref?: string;
  privacyLabel: string;
}

const EMPTY: InquiryValues = {
  name: "",
  email: "",
  goal: "",
  website: "",
  service: "",
  language: "",
};

const FIELD_ORDER: InquiryField[] = ["name", "email", "goal", "website", "service", "language"];

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn--primary" disabled={pending} aria-disabled={pending}>
      {pending ? pendingLabel : label}
    </button>
  );
}

export function ContactForm({
  locale,
  copy,
  services,
  bookingHref,
  contactEmail,
  privacyHref,
  privacyLabel,
}: ContactFormProps) {
  const [state, formAction] = useActionState<InquiryState, FormData>(submitInquiry, {
    status: "idle",
  });
  const serviceRef = useRef<HTMLSelectElement>(null);
  const startedRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  // Preselect an allowlisted service from ?service=, and record when the form
  // became interactive (used as a basic anti-spam signal on the server).
  useEffect(() => {
    if (startedRef.current) startedRef.current.value = String(Date.now());
    const requested = new URLSearchParams(window.location.search).get("service");
    if (
      serviceRef.current &&
      requested &&
      (serviceKeys as readonly string[]).includes(requested)
    ) {
      serviceRef.current.value = requested;
    }
  }, []);

  // Move focus to the outcome so keyboard and screen-reader users hear it.
  useEffect(() => {
    if (state.status === "invalid") summaryRef.current?.focus();
    else if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "sent") {
    return (
      <div
        className="alert alert--success"
        role="status"
        tabIndex={-1}
        ref={statusRef}
      >
        <h3>{copy.success.heading}</h3>
        <p>{copy.success.body}</p>
        {bookingHref ? (
          <p>
            <a href={bookingHref}>{copy.success.bookLink}</a>
          </p>
        ) : null}
      </div>
    );
  }

  const values = "values" in state ? state.values : EMPTY;
  const errors = state.status === "invalid" ? state.errors : {};
  const errorText = (field: InquiryField) => {
    const key = errors[field];
    return key ? copy.errors[key] : undefined;
  };
  const describedBy = (field: InquiryField, hint?: boolean) =>
    [hint ? `${field}-hint` : null, errors[field] ? `${field}-error` : null]
      .filter(Boolean)
      .join(" ") || undefined;

  const tag = (required: boolean) => (
    <span className="field__tag"> ({required ? copy.required : copy.optional})</span>
  );

  // Resetting the form after an action restores defaultValue, so keying on the
  // returned values keeps the visitor's input after an error.
  const formKey = "values" in state ? JSON.stringify(state.values) : "initial";

  return (
    <>
      {state.status === "failed" || state.status === "unavailable" ? (
        <div
          className="alert alert--error"
          role="alert"
          tabIndex={-1}
          ref={statusRef}
          style={{ marginTop: "1.5rem" }}
        >
          <h3>{copy.failure.heading}</h3>
          <p>{copy.failure.body}</p>
          {bookingHref ? (
            <p>
              <a href={bookingHref}>{copy.failure.bookingAlternative}</a>
            </p>
          ) : null}
          {contactEmail ? (
            <p>
              {copy.failure.emailAlternative}{" "}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>.
            </p>
          ) : null}
        </div>
      ) : null}

      {state.status === "invalid" ? (
        <div
          className="alert alert--error"
          role="alert"
          tabIndex={-1}
          ref={summaryRef}
          style={{ marginTop: "1.5rem" }}
        >
          <h3>{copy.errors.summary}</h3>
          <ul>
            {FIELD_ORDER.filter((field) => errors[field]).map((field) => (
              <li key={field}>
                <a href={`#field-${field}`}>{errorText(field)}</a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      <form key={formKey} className="form" action={formAction} noValidate>
        <p className="field__hint">{copy.intro}</p>
        <input type="hidden" name="pageLocale" value={locale} />
        <input type="hidden" name="startedAt" defaultValue="" ref={startedRef} />
        <div className="hp-field" aria-hidden="true">
          <label htmlFor="field-fax">Fax</label>
          <input id="field-fax" name="fax" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="field-name">
              {copy.fields.name}
              {tag(true)}
            </label>
            <input
              id="field-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={LIMITS.name}
              defaultValue={values.name}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={describedBy("name")}
            />
            {errors.name ? (
              <p className="field__error" id="name-error">
                {errorText("name")}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="field-email">
              {copy.fields.email}
              {tag(true)}
            </label>
            <input
              id="field-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              required
              maxLength={LIMITS.email}
              defaultValue={values.email}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={describedBy("email")}
            />
            {errors.email ? (
              <p className="field__error" id="email-error">
                {errorText("email")}
              </p>
            ) : null}
          </div>
        </div>

        <div className="field">
          <label htmlFor="field-goal">
            {copy.fields.goal}
            {tag(true)}
          </label>
          <p className="field__hint" id="goal-hint">
            {copy.fields.goalHint}
          </p>
          <textarea
            id="field-goal"
            name="goal"
            required
            minLength={LIMITS.goalMin}
            maxLength={LIMITS.goal}
            rows={6}
            defaultValue={values.goal}
            aria-invalid={errors.goal ? true : undefined}
            aria-describedby={describedBy("goal", true)}
          />
          {errors.goal ? (
            <p className="field__error" id="goal-error">
              {errorText("goal")}
            </p>
          ) : null}
        </div>

        <div className="field">
          <label htmlFor="field-website">
            {copy.fields.website}
            {tag(false)}
          </label>
          <p className="field__hint" id="website-hint">
            {copy.fields.websiteHint}
          </p>
          <input
            id="field-website"
            name="website"
            type="text"
            inputMode="url"
            autoComplete="url"
            spellCheck={false}
            maxLength={LIMITS.website}
            defaultValue={values.website}
            aria-invalid={errors.website ? true : undefined}
            aria-describedby={describedBy("website", true)}
          />
          {errors.website ? (
            <p className="field__error" id="website-error">
              {errorText("website")}
            </p>
          ) : null}
        </div>

        <div className="field-row">
          <div className="field">
            <label htmlFor="field-service">
              {copy.fields.service}
              {tag(false)}
            </label>
            <select
              id="field-service"
              name="service"
              ref={serviceRef}
              defaultValue={values.service}
              aria-invalid={errors.service ? true : undefined}
              aria-describedby={describedBy("service")}
            >
              <option value="">{copy.fields.serviceNone}</option>
              {services.map((service) => (
                <option key={service.key} value={service.key}>
                  {service.name}
                </option>
              ))}
            </select>
            {errors.service ? (
              <p className="field__error" id="service-error">
                {errorText("service")}
              </p>
            ) : null}
          </div>

          <div className="field">
            <label htmlFor="field-language">
              {copy.fields.language}
              {tag(false)}
            </label>
            <select
              id="field-language"
              name="language"
              defaultValue={values.language}
              aria-invalid={errors.language ? true : undefined}
              aria-describedby={describedBy("language")}
            >
              <option value="">{copy.fields.languageNone}</option>
              <option value="en">{copy.fields.languageEn}</option>
              <option value="fr">{copy.fields.languageFr}</option>
            </select>
            {errors.language ? (
              <p className="field__error" id="language-error">
                {errorText("language")}
              </p>
            ) : null}
          </div>
        </div>

        <div className="form__footer">
          <SubmitButton label={copy.submit} pendingLabel={copy.submitting} />
          {privacyHref ? (
            <p className="form__privacy">
              {copy.privacyNote} <a href={privacyHref}>{privacyLabel}</a>
            </p>
          ) : null}
        </div>
      </form>
    </>
  );
}
