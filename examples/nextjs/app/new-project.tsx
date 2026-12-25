"use client";

// The form posts to a Server Action. Before hydration it's a normal POST and the server
// renders the result; after hydration React submits it without a reload. Same HTML either way.
import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { createProject, type FormState } from "./actions";
import { frameworks } from "../lib/projects";

const initial: FormState = { values: {}, errors: {} };

/** Label, control, hint and error, tied together with aria-describedby. */
function Field({ id, label, hint, error, children }: {
  id: string; label: string; hint?: string; error?: string;
  children: (attrs: { id: string; name: string; "aria-describedby"?: string; "aria-invalid"?: true }) => ReactNode;
}) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      {children({ id, name: id, "aria-describedby": describedBy, "aria-invalid": error ? true : undefined })}
      {hint && <small id={`${id}-hint`}>{hint}</small>}
      {error && <small id={`${id}-error`} role="alert">{error}</small>}
    </div>
  );
}

export function NewProject() {
  const [state, action, pending] = useActionState(createProject, initial);
  const { values, errors } = state;
  const problems = Object.entries(errors);

  // autoFocus covers the page the server renders. This covers a submit without a reload.
  const summary = useRef<HTMLDivElement>(null);
  useEffect(() => summary.current?.focus(), [state]);

  return (
    <form action={action} noValidate aria-busy={pending || undefined}>
      {problems.length > 0 && (
        <div ref={summary} role="group" aria-labelledby="errors" tabIndex={-1} autoFocus>
          <p id="errors" role="alert">
            {problems.length === 1 ? "There is 1 problem" : `There are ${problems.length} problems`} with the form.
          </p>
          <ul>
            {problems.map(([id, error]) => (
              <li key={id}>
                <a href={`#${id}`}>{error}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {state.saved && <p role="status">Created {state.saved}.</p>}
      <Field id="name" label="Name" error={errors.name}>
        {(a) => <input {...a} required autoComplete="off" defaultValue={values.name} key={values.name} />}
      </Field>
      <Field id="slug" label="URL" hint="Lowercase letters, numbers and dashes. You get slug.acme.app." error={errors.slug}>
        {(a) => <input {...a} required pattern="[a-z0-9\-]{2,32}" defaultValue={values.slug} key={values.slug} />}
      </Field>
      <Field id="framework" label="Framework" error={errors.framework}>
        {(a) => (
          <select {...a} required defaultValue={values.framework ?? ""} key={values.framework}>
            <option value="">Choose a framework</option>
            {frameworks.map((f) => (
              <option key={f}>{f}</option>
            ))}
          </select>
        )}
      </Field>
      <fieldset>
        <legend>Visibility</legend>
        <label>
          <input type="radio" name="visibility" value="private" defaultChecked={values.visibility !== "public"} /> Private
        </label>
        <label>
          <input type="radio" name="visibility" value="public" defaultChecked={values.visibility === "public"} /> Public
        </label>
      </fieldset>
      <button disabled={pending}>{pending ? "Creating…" : "Create project"}</button>
    </form>
  );
}
