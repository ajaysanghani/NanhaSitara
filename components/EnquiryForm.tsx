"use client";

import { startTransition, useActionState, useEffect, useRef, useState } from "react";
import { submitEnquiry } from "@/app/(site)/get-involved/actions";
import { Icon } from "@/components/Icon";
import {
  enquiryForms,
  fieldDefs,
  getEnquiryForm,
  type EnquiryState,
  type EnquiryType,
  type FieldSpec,
} from "@/lib/enquiry";

type Props = {
  initialType?: EnquiryType;
  initialProgramme?: string;
  initialMessage?: string;
  from?: string;
  startedAt: number;
};

const idle: EnquiryState = { status: "idle" };

export function EnquiryForm({ initialType, initialProgramme, initialMessage, from, startedAt }: Props) {
  const [type, setType] = useState<EnquiryType | undefined>(initialType);
  const [state, formAction, pending] = useActionState(submitEnquiry, idle);
  const formRef = useRef<HTMLFormElement>(null);
  const form = getEnquiryForm(type);
  const errors = state.status === "error" ? state.errors : {};

  useEffect(() => {
    if (state.status !== "error") return;
    const target = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]') ?? formRef.current?.querySelector<HTMLElement>(".form-alert");
    target?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div className="panel form-success" role="status">
        <span className="icon-badge icon-badge-lg">
          <Icon name="heart" size={24} />
        </span>
        <h2>Thank you{state.name ? `, ${state.name}` : ""}!</h2>
        <p>We&apos;ve received your details and will get back to you within a few working days.</p>
        <a href="/" className="btn btn-secondary">
          Back to home
        </a>
      </div>
    );
  }

  // Submitting through startTransition stops React from clearing the form, so answers
  // survive a validation error. Without JavaScript the form still posts via `action`.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => formAction(data));
  }

  return (
    <form ref={formRef} action={formAction} onSubmit={handleSubmit} className="enquiry-form" noValidate>
      <fieldset className="role-picker">
        <legend className="field-label">I am a…</legend>
        <div className="role-options">
          {enquiryForms.map((f) => (
            <label key={f.type} className="role-option">
              <input
                type="radio"
                name="type"
                value={f.type}
                checked={type === f.type}
                onChange={() => setType(f.type)}
              />
              <span>{f.label}</span>
            </label>
          ))}
        </div>
        {errors.type ? <p className="field-error">{errors.type}</p> : null}
      </fieldset>

      {form ? (
        <div className="panel form-body">
          <div className="form-head">
            <h2>{form.cta}</h2>
            <p className="form-intro">{form.intro}</p>
          </div>

          {state.status === "error" ? (
            <p className="form-alert" role="alert" tabIndex={-1}>
              {state.message}
            </p>
          ) : null}

          <div className="form-grid">
            <Input name="name" label="Your name" required autoComplete="name" maxLength={120} error={errors.name} wide />
            <Input
              name="phone"
              label="Phone or WhatsApp"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              required={form.contact === "phone"}
              error={errors.phone}
            />
            <Input
              name="email"
              label="Email"
              type="email"
              autoComplete="email"
              required={form.contact === "email"}
              error={errors.email}
            />
            {form.contact === "either" ? <p className="field-hint field-wide">Give us at least one way to reach you.</p> : null}
          </div>

          <div className="form-grid" key={form.type}>
            {form.fields.map((spec) => (
              <Field key={spec.name} spec={spec} error={errors[spec.name]} initialProgramme={initialProgramme} initialMessage={initialMessage} />
            ))}
          </div>

          <div className="field">
            <label className="check-line">
              <input type="checkbox" name="consent" aria-invalid={errors.consent ? true : undefined} />
              <span>
                I agree that Nanha Sitara may store these details and contact me about this enquiry.
              </span>
            </label>
            {errors.consent ? <p className="field-error">{errors.consent}</p> : null}
          </div>

          <div className="hp" aria-hidden="true">
            <label>
              Leave this empty
              <input type="text" name="website" tabIndex={-1} autoComplete="off" />
            </label>
          </div>
          <input type="hidden" name="startedAt" value={startedAt} />
          {from ? <input type="hidden" name="from" value={from} /> : null}

          <button type="submit" className="btn btn-primary form-submit" disabled={pending}>
            {pending ? "Sending…" : "Send"} {pending ? null : <Icon name="arrowRight" size={18} />}
          </button>
        </div>
      ) : (
        <p className="field-hint">Choose an option above to see the right form.</p>
      )}
    </form>
  );
}

function Label({ htmlFor, label, required }: { htmlFor?: string; label: string; required?: boolean }) {
  const content = (
    <>
      {label} {required ? null : <span className="optional">(optional)</span>}
    </>
  );
  return htmlFor ? (
    <label htmlFor={htmlFor} className="field-label">
      {content}
    </label>
  ) : (
    <legend className="field-label">{content}</legend>
  );
}

function ErrorText({ id, error }: { id: string; error?: string }) {
  return error ? (
    <p id={id} className="field-error">
      {error}
    </p>
  ) : null;
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label: string;
  error?: string;
  wide?: boolean;
};

function Input({ name, label, error, wide, required, type = "text", ...rest }: InputProps) {
  const id = `f-${name}`;
  return (
    <div className={wide ? "field field-wide" : "field"}>
      <Label htmlFor={id} label={label} required={required} />
      <input
        id={id}
        name={name}
        type={type}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        {...rest}
      />
      <ErrorText id={`${id}-error`} error={error} />
    </div>
  );
}

type FieldProps = { spec: FieldSpec; error?: string; initialProgramme?: string; initialMessage?: string };

function Field({ spec, error, initialProgramme, initialMessage }: FieldProps) {
  const def = fieldDefs[spec.name];
  const label = spec.label ?? def.label;
  const id = `f-${spec.name}`;
  const errorId = `${id}-error`;
  const aria = {
    "aria-required": spec.required || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  };

  if (def.kind === "multi") {
    return (
      <fieldset className="field field-wide" aria-describedby={aria["aria-describedby"]}>
        <Label label={label} required={spec.required} />
        <div className="check-chips">
          {def.options?.map((o) => (
            <label key={o.value} className="check-chip">
              <input
                type="checkbox"
                name={spec.name}
                value={o.value}
                defaultChecked={spec.name === "programmes" && o.value === initialProgramme}
              />
              <span>{o.label}</span>
            </label>
          ))}
        </div>
        <ErrorText id={errorId} error={error} />
      </fieldset>
    );
  }

  if (def.kind === "checkbox") {
    return (
      <div className="field field-wide">
        <label className="check-line">
          <input type="checkbox" name={spec.name} />
          <span>{label}</span>
        </label>
      </div>
    );
  }

  return (
    <div className={def.kind === "textarea" ? "field field-wide" : "field"}>
      <Label htmlFor={id} label={label} required={spec.required} />
      {def.kind === "select" ? (
        <select id={id} name={spec.name} defaultValue="" {...aria}>
          <option value="">Choose…</option>
          {def.options?.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : def.kind === "textarea" ? (
        <textarea
          id={id}
          name={spec.name}
          rows={4}
          maxLength={2000}
          placeholder={spec.placeholder}
          defaultValue={spec.name === "message" ? initialMessage : undefined}
          {...aria}
        />
      ) : (
        <input
          id={id}
          name={spec.name}
          type={def.kind === "number" ? "number" : "text"}
          inputMode={def.kind === "number" ? "numeric" : undefined}
          min={def.kind === "number" ? 0 : undefined}
          maxLength={def.kind === "number" ? undefined : 200}
          placeholder={spec.placeholder}
          {...aria}
        />
      )}
      <ErrorText id={errorId} error={error} />
    </div>
  );
}
