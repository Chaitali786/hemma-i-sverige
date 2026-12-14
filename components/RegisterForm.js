"use client";

import { useActionState } from "react";
import { registerBusiness } from "@/app/suggest/actions";
import { CATEGORIES } from "@/lib/categories";

const initialState = { success: false, errors: {}, values: {} };


function FieldError({ id, messages }) {
  if (!messages?.length) return null;
  return (
    <p id={id} className="text-sm text-red-700">
      {messages[0]}
    </p>
  );
}

const inputClass = "rounded-lg border border-line px-3 py-2 aria-[invalid=true]:border-red-700";

export default function RegisterForm() {
  const [state, formAction, isPending] = useActionState(registerBusiness, initialState);
  const { errors, values } = state;

  if (state.success) {
    return (
      <div role="status" className="rounded-xl bg-brand-light/40 p-6">
        <p className="font-semibold text-brand-dark">Thank you! We received your information.</p>
        <p className="mt-2 text-muted">
          We will check the organisation number and contact the owner before publishing.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-5">
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="font-semibold">Business name</label>
        <input id="name" name="name" defaultValue={values.name}
          aria-invalid={!!errors.name} aria-describedby="name-error" className={inputClass} />
        <FieldError id="name-error" messages={errors.name} />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="category" className="font-semibold">Category</label>
        <select id="category" name="category" defaultValue={values.category ?? ""}
          aria-invalid={!!errors.category} aria-describedby="category-error" className={inputClass}>
          <option value="">Choose a category</option>
          {CATEGORIES.map((c) => (
            <option key={c.name} value={c.name}>{c.name}</option>
          ))}
        </select>
        <FieldError id="category-error" messages={errors.category} />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="area" className="font-semibold">Area</label>
        <input id="area" name="area" placeholder="e.g. Kista" defaultValue={values.area}
          aria-invalid={!!errors.area} aria-describedby="area-error" className={inputClass} />
        <FieldError id="area-error" messages={errors.area} />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="orgNumber" className="font-semibold">Organisation number</label>
        <input id="orgNumber" name="orgNumber" placeholder="XXXXXX-XXXX" inputMode="numeric"
          defaultValue={values.orgNumber}
          aria-invalid={!!errors.orgNumber} aria-describedby="orgNumber-error" className={inputClass} />
        <FieldError id="orgNumber-error" messages={errors.orgNumber} />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="languages" className="font-semibold">Languages spoken</label>
        <input id="languages" name="languages" placeholder="e.g. English, Hindi" defaultValue={values.languages}
          aria-invalid={!!errors.languages} aria-describedby="languages-error" className={inputClass} />
        <FieldError id="languages-error" messages={errors.languages} />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="contact" className="font-semibold">Phone or WhatsApp</label>
        <input id="contact" name="contact" type="tel" placeholder="+46 70 000 00 00" defaultValue={values.contact}
          aria-invalid={!!errors.contact} aria-describedby="contact-error" className={inputClass} />
        <FieldError id="contact-error" messages={errors.contact} />
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-start gap-3">
          <input id="ownerConsent" name="ownerConsent" type="checkbox" defaultChecked={values.ownerConsent}
            aria-invalid={!!errors.ownerConsent} aria-describedby="ownerConsent-error" className="mt-1 h-5 w-5" />
          <label htmlFor="ownerConsent">The owner knows about this and agrees to be listed.</label>
        </div>
        <FieldError id="ownerConsent-error" messages={errors.ownerConsent} />
      </div>

      <FieldError id="form-error" messages={errors.form} />

      <button type="submit" disabled={isPending}
        className="rounded-lg bg-brand-dark px-5 py-3 font-semibold text-white hover:bg-brand disabled:opacity-60">
        {isPending ? "Sending…" : "Send suggestion"}
      </button>
    </form>
  );
}