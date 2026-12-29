"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { track } from "@/lib/naturetrails/analytics";
import { addDays, ageGroups, heardFrom, languages, pickupPreferences, todayInIndia, type EnquiryResponse } from "@/lib/naturetrails/form";
import type { AudienceId } from "@/lib/naturetrails/types";
import { PRESET_EVENT, WhatsAppLink, type FormPreset } from "./Actions";
import s from "./naturetrails.module.css";

type Option = { id: string; label: string };
type Props = {
  audiences: Option[];
  pickups: Option[];
  variants: { id: string; name: string; pickupId: string | null }[];
  initialPickup?: string;
  from: string;
  closedWeekdays: number[];
  whatsappNumber: string | null;
};

const orgLabel: Partial<Record<AudienceId, string>> = {
  school: "School name",
  college: "College or club name",
  society: "Housing society name",
  group: "Company or group name",
};

const weekday = (date: string) => new Date(`${date}T00:00:00Z`).getUTCDay();
const dayName = (n: number) => ["Sundays", "Mondays", "Tuesdays", "Wednesdays", "Thursdays", "Fridays", "Saturdays"][n];

export function BookingForm({ audiences, pickups, variants, initialPickup, from, closedWeekdays, whatsappNumber }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const openedAt = useRef(0);
  const started = useRef(false);
  const [audience, setAudience] = useState("");
  const [pickup, setPickup] = useState(initialPickup ?? "");
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState("");
  const [children, setChildren] = useState("");
  const [range, setRange] = useState<{ min: string; max: string }>();
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<EnquiryResponse>();

  useEffect(() => {
    openedAt.current = Date.now();
    const today = todayInIndia();
    setRange({ min: addDays(today, 1), max: addDays(today, 366) });

    const apply = (preset: FormPreset) => {
      if (preset.audience && audiences.some((a) => a.id === preset.audience)) setAudience(preset.audience);
      if (preset.pickup && pickups.some((p) => p.id === preset.pickup)) setPickup(preset.pickup);
      if (preset.date && /^\d{4}-\d{2}-\d{2}$/.test(preset.date)) setDate(preset.date);
    };
    // Links can open the form with choices made: ?for=school&date=2027-02-07#book
    const query = new URLSearchParams(window.location.search);
    apply({
      audience: (query.get("for") as AudienceId | null) ?? undefined,
      pickup: query.get("pickup") ?? undefined,
      date: query.get("date") ?? undefined,
    });
    const onPreset = (e: Event) => apply((e as CustomEvent<FormPreset>).detail);
    window.addEventListener(PRESET_EVENT, onPreset);
    return () => window.removeEventListener(PRESET_EVENT, onPreset);
  }, [audiences, pickups]);

  useEffect(() => {
    if (!result) return;
    if (result.ok) {
      doneRef.current?.focus();
      return;
    }
    const form = formRef.current;
    const invalid = form?.querySelector<HTMLElement>('[aria-invalid="true"]');
    const details = invalid?.closest("details");
    if (details) details.open = true;
    (invalid ?? form?.querySelector<HTMLElement>(".form-alert"))?.focus();
  }, [result]);

  if (result?.ok) {
    return (
      <div className="panel form-success" ref={doneRef} tabIndex={-1} role="status">
        <span className="icon-badge icon-badge-lg">
          <Icon name="leaf" size={24} />
        </span>
        <h3 className={s.doneTitle}>Your enquiry has been received</h3>
        <p>
          Thank you for your interest in NanhaSitara Nature Trails! Our team will connect with you to
          discuss availability and confirm your experience.
        </p>
        <p className={s.reference}>
          Your reference: <strong>{result.reference}</strong>
        </p>
        <p>Please keep it handy. Your place is booked only once we confirm it with you.</p>
      </div>
    );
  }

  const errors = result && !result.ok ? (result.errors ?? {}) : {};
  const total = (Number(adults) || 0) + (Number(children) || 0);
  const org = orgLabel[audience as AudienceId];
  const isVisitor = audience === "international";
  const closed = date ? closedWeekdays.find((d) => d === weekday(date)) : undefined;
  const offered = variants.filter((v) => !v.pickupId || v.pickupId === pickup);

  function onStart() {
    if (started.current) return;
    started.current = true;
    track("trails_form_start");
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const data = new FormData(event.currentTarget);
    const body: Record<string, unknown> = Object.fromEntries(data);
    body.ageGroups = data.getAll("ageGroups");
    body.adults = adults || 0;
    body.children = children || 0;
    body.privacyConsent = data.get("privacyConsent") === "on";
    body.contactConsent = data.get("contactConsent") === "on";
    body.elapsedMs = Date.now() - openedAt.current;
    body.from = from;

    setPending(true);
    track("trails_form_submit", { audience: audience || "none", location: pickup || "none" });
    let next: EnquiryResponse;
    try {
      const res = await fetch("/api/nature-trails/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      next = (await res.json()) as EnquiryResponse;
    } catch {
      next = { ok: false, retry: true, message: "We couldn't reach our server. Nothing you typed is lost. Please check your connection and try again." };
    }
    if (next.ok) track("trails_enquiry_received", { audience, location: pickup });
    else track("trails_form_error", { kind: next.errors ? "fields" : "server" });
    setResult(next);
    setPending(false);
  }

  const canRetry = result && !result.ok && result.retry;

  return (
    <form ref={formRef} className={`enquiry-form ${s.form}`} onSubmit={onSubmit} onFocus={onStart} noValidate aria-label="Nature trail enquiry">
      <div className="panel form-body">
        <fieldset className={`role-picker ${s.block}`} aria-describedby={errors.audience ? "e-audience" : undefined}>
          <legend className="field-label">Who is coming?</legend>
          <div className={`role-options ${s.audienceOptions}`}>
            {audiences.map((a) => (
              <label key={a.id} className="role-option">
                <input
                  type="radio"
                  name="audience"
                  value={a.id}
                  checked={audience === a.id}
                  aria-invalid={errors.audience ? true : undefined}
                  onChange={() => {
                    setAudience(a.id);
                    track("trails_audience_select", { audience: a.id, from: "form" });
                  }}
                />
                <span>{a.label}</span>
              </label>
            ))}
          </div>
          <ErrorText id="e-audience" error={errors.audience} />
        </fieldset>

        <fieldset className={`role-picker ${s.block}`} aria-describedby={errors.pickup ? "e-pickup" : undefined}>
          <legend className="field-label">Where would you like to start?</legend>
          <div className={`role-options ${s.pickupOptions}`}>
            {pickups.map((p) => (
              <label key={p.id} className="role-option">
                <input
                  type="radio"
                  name="pickup"
                  value={p.id}
                  checked={pickup === p.id}
                  aria-invalid={errors.pickup ? true : undefined}
                  onChange={() => setPickup(p.id)}
                />
                <span>{p.label}</span>
              </label>
            ))}
          </div>
          <ErrorText id="e-pickup" error={errors.pickup} />
        </fieldset>

        <div className="form-grid">
          <Field name="preferredDate" label="Preferred date" required error={errors.preferredDate} hint={closed !== undefined ? `The park is usually closed on ${dayName(closed)}. Another day will be easier.` : undefined}>
            {(p) => <input {...p} type="date" min={range?.min} max={range?.max} value={date} onChange={(e) => setDate(e.target.value)} />}
          </Field>
          <Field name="alternativeDate" label="Another date that works" error={errors.alternativeDate}>
            {(p) => <input {...p} type="date" min={range?.min} max={range?.max} />}
          </Field>
          <Field name="adults" label="Adults" required error={errors.adults}>
            {(p) => <input {...p} type="number" inputMode="numeric" min={0} max={2000} value={adults} onChange={(e) => setAdults(e.target.value)} />}
          </Field>
          <Field name="children" label="Children" error={errors.children}>
            {(p) => <input {...p} type="number" inputMode="numeric" min={0} max={2000} value={children} onChange={(e) => setChildren(e.target.value)} />}
          </Field>
          <p className={`field-hint field-wide ${s.total}`} aria-live="polite">
            {total > 0 ? `${total} ${total === 1 ? "person" : "people"} in all. A rough count is fine.` : "A rough count is fine for now."}
          </p>
          {Number(children) > 0 ? (
            <fieldset className="field field-wide">
              <legend className="field-label">
                Children&apos;s ages <span className="optional">(optional)</span>
              </legend>
              <div className="check-chips">
                {ageGroups.map((g) => (
                  <label key={g} className="check-chip">
                    <input type="checkbox" name="ageGroups" value={g} />
                    <span>{g}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ) : null}
        </div>

        <div className="form-grid">
          <Field name="name" label="Your name" required error={errors.name} wide>
            {(p) => <input {...p} type="text" autoComplete="name" maxLength={120} />}
          </Field>
          <Field name="mobile" label="Mobile or WhatsApp" error={errors.mobile} plain>
            {(p) => <input {...p} type="tel" inputMode="tel" autoComplete="tel" maxLength={24} />}
          </Field>
          <Field name="email" label="Email" error={errors.email} plain>
            {(p) => <input {...p} type="email" autoComplete="email" maxLength={200} />}
          </Field>
          <p className="field-hint field-wide">Give us at least one way to reach you.</p>
          {org ? (
            <Field name="organisation" label={org} required={audience !== "group"} error={errors.organisation}>
              {(p) => <input {...p} type="text" autoComplete="organization" maxLength={200} />}
            </Field>
          ) : null}
          {org ? (
            <Field name="contactPerson" label="Contact person, if not you" error={errors.contactPerson}>
              {(p) => <input {...p} type="text" maxLength={120} />}
            </Field>
          ) : null}
          {isVisitor ? (
            <Field name="country" label="Country" required error={errors.country}>
              {(p) => <input {...p} type="text" autoComplete="country-name" maxLength={80} />}
            </Field>
          ) : null}
          {isVisitor ? (
            <Field name="languageSupport" label="Language support you'd like" error={errors.languageSupport} hint="We'll check with our guides and tell you what is possible.">
              {(p) => <input {...p} type="text" maxLength={300} />}
            </Field>
          ) : null}
        </div>

        <details className={s.more}>
          <summary>
            Add more details <span className="optional">(optional)</span>
            <Icon name="chevronDown" size={20} />
          </summary>
          <div className="form-grid">
            <Field name="variant" label="Kind of walk" error={errors.variant}>
              {(p) => (
                <select {...p} key={pickup} defaultValue="">
                  <option value="">No preference</option>
                  {offered.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <Choice name="pickupPreference" label="Pickup" options={pickupPreferences} error={errors.pickupPreference} />
            <Choice name="language" label="Language to contact you in" options={languages} error={errors.language} />
            {!isVisitor ? (
              <Field name="languageSupport" label="Language support on the walk" error={errors.languageSupport}>
                {(p) => <input {...p} type="text" maxLength={300} />}
              </Field>
            ) : null}
            <Field name="specialRequirements" label="Access, diet or other needs" error={errors.specialRequirements} wide>
              {(p) => <textarea {...p} rows={2} maxLength={1500} />}
            </Field>
            <Field name="comments" label="Anything else we should know?" error={errors.comments} wide>
              {(p) => <textarea {...p} rows={3} maxLength={1500} />}
            </Field>
            <Choice name="heardFrom" label="How did you hear about us?" options={heardFrom} error={errors.heardFrom} />
          </div>
        </details>

        <div className={s.consents}>
          <Consent name="privacyConsent" error={errors.privacyConsent}>
            I agree that NanhaSitara may store these details to handle this enquiry.
          </Consent>
          <Consent name="contactConsent" error={errors.contactConsent}>
            NanhaSitara may contact me by phone, WhatsApp or email about this booking.
          </Consent>
        </div>

        <div className="hp" aria-hidden="true">
          <label>
            Leave this empty
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {result && !result.ok ? (
          <p className="form-alert" role="alert" tabIndex={-1}>
            {result.message}
          </p>
        ) : null}

        <div className={s.submitRow}>
          <button type="submit" className="btn btn-primary" disabled={pending}>
            {pending ? "Sending…" : canRetry ? "Try again" : "Send my enquiry"} {pending ? null : <Icon name="arrowRight" size={18} />}
          </button>
          {whatsappNumber ? (
            <WhatsAppLink number={whatsappNumber} message="Hello NanhaSitara, I'd like to know about the Nature Trails." className="btn btn-secondary" place="form" />
          ) : null}
        </div>
        <p className="field-hint">This is an enquiry. Dates depend on availability, and nothing is booked or charged until we confirm with you.</p>
      </div>
    </form>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  return error ? (
    <p id={id} className="field-error">
      {error}
    </p>
  ) : null;
}

type InputProps = { id: string; name: string; "aria-required"?: true; "aria-invalid"?: true; "aria-describedby"?: string };
type FieldProps = {
  name: string;
  label: string;
  required?: boolean;
  /** Leaves out "(optional)", for fields where a hint explains the rule. */
  plain?: boolean;
  wide?: boolean;
  error?: string;
  hint?: string;
  children: (props: InputProps) => React.ReactNode;
};

function Field({ name, label, required, plain, wide, error, hint, children }: FieldProps) {
  const id = `nt-${name}`;
  const describedBy = [error ? `${id}-error` : "", hint ? `${id}-hint` : ""].filter(Boolean).join(" ");
  return (
    <div className={wide ? "field field-wide" : "field"}>
      <label htmlFor={id} className="field-label">
        {label} {required || plain ? null : <span className="optional">(optional)</span>}
      </label>
      {children({
        id,
        name,
        "aria-required": required || undefined,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": describedBy || undefined,
      })}
      {hint ? (
        <p id={`${id}-hint`} className="field-hint" role="status">
          {hint}
        </p>
      ) : null}
      <ErrorText id={`${id}-error`} error={error} />
    </div>
  );
}

function Choice({ name, label, options, error }: { name: string; label: string; options: readonly string[]; error?: string }) {
  return (
    <Field name={name} label={label} error={error}>
      {(p) => (
        <select {...p} defaultValue="">
          <option value="">Choose…</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      )}
    </Field>
  );
}

function Consent({ name, error, children }: { name: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="field">
      <label className="check-line">
        <input type="checkbox" name={name} aria-invalid={error ? true : undefined} aria-describedby={error ? `nt-${name}-error` : undefined} />
        <span>{children}</span>
      </label>
      <ErrorText id={`nt-${name}-error`} error={error} />
    </div>
  );
}
