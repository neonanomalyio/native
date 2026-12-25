import { useId, type ComponentPropsWithRef, type ReactNode } from "react";
import { ids } from "./shared.js";

export type FieldProps = {
  /** Always visible. A placeholder isn't a label. */
  label: ReactNode;
  /** Help shown under the field. */
  hint?: ReactNode;
  /** What the server or your own script rejected. It marks the field invalid. */
  error?: ReactNode;
  /** Shown when the browser's own checks fail: required, type, pattern and so on. */
  invalidMessage?: ReactNode;
  /** The field's id. Set it when something links to the field, like an ErrorSummary. */
  id?: string;
};

/** What Field gives your control, to tie it to its label, hint and error. */
export type FieldControl = {
  id: string;
  "aria-describedby": string | undefined;
  "aria-invalid": true | undefined;
};

/**
 * A label, hint and error around a control of your own. The other fields are built on it:
 *
 *     <Field label="Seats">{(control) => <input type="number" {...control} />}</Field>
 */
export function Field({
  label,
  hint,
  error,
  invalidMessage,
  id: givenId,
  "aria-describedby": describedBy,
  children,
}: FieldProps & { "aria-describedby"?: string; children: (control: FieldControl) => ReactNode }) {
  const ownId = useId();
  const id = givenId ?? ownId;
  const message = error || invalidMessage;
  return (
    <div>
      <label htmlFor={id}>{label}</label>
      {children({
        id,
        "aria-describedby": ids(describedBy, hint && `${id}-hint`, error && `${id}-error`),
        "aria-invalid": error ? true : undefined,
      })}
      {hint && <small id={`${id}-hint`}>{hint}</small>}
      {message && (
        <small id={`${id}-error`} role="alert">
          {message}
        </small>
      )}
    </div>
  );
}

/** Splits off the props that belong to Field. The rest go on the control. */
function split<P extends FieldProps & { "aria-describedby"?: string }>(props: P) {
  const { label, hint, error, invalidMessage, id, "aria-describedby": describedBy, ...control } = props;
  return [{ label, hint, error, invalidMessage, id, "aria-describedby": describedBy }, control] as const;
}

type InputProps = Omit<ComponentPropsWithRef<"input">, "type" | "id" | "children">;

export type TextFieldProps = FieldProps &
  InputProps & {
    type?: "text" | "email" | "password" | "search" | "tel" | "url" | "number" | "date" | "time" | "datetime-local";
  };

/** One line of text, or a number, date or time. */
export function TextField({ type = "text", ...props }: TextFieldProps) {
  const [field, input] = split(props);
  return <Field {...field}>{(control) => <input type={type} {...input} {...control} />}</Field>;
}

export type TextAreaProps = FieldProps & Omit<ComponentPropsWithRef<"textarea">, "id" | "children">;

/** Text that can run to several lines. The box grows with it. */
export function TextArea(props: TextAreaProps) {
  const [field, textarea] = split(props);
  return <Field {...field}>{(control) => <textarea {...textarea} {...control} />}</Field>;
}

export type SelectProps = FieldProps & Omit<ComponentPropsWithRef<"select">, "id">;

/** One choice from a list, or several with `multiple`. Its children are <option>s. */
export function Select(props: SelectProps) {
  const [field, select] = split(props);
  return <Field {...field}>{(control) => <select {...select} {...control} />}</Field>;
}

export type ComboboxProps = FieldProps &
  Omit<InputProps, "list"> & {
    /** Suggestions. People can still type something else. For a fixed list, use Select. */
    options: readonly string[];
  };

/** A text field with suggestions. */
export function Combobox({ options, ...props }: ComboboxProps) {
  const listId = useId();
  const [field, input] = split(props);
  return (
    <Field {...field}>
      {(control) => (
        <>
          <input {...input} {...control} list={listId} />
          <datalist id={listId}>
            {options.map((option) => (
              <option key={option} value={option} />
            ))}
          </datalist>
        </>
      )}
    </Field>
  );
}

export type SliderProps = FieldProps & InputProps;

/** A value picked by dragging, when the exact number doesn't matter much. */
export function Slider(props: SliderProps) {
  const [field, input] = split(props);
  return <Field {...field}>{(control) => <input type="range" {...input} {...control} />}</Field>;
}

export type ColorFieldProps = FieldProps & InputProps;

/** A color, from the system's own picker. */
export function ColorField(props: ColorFieldProps) {
  const [field, input] = split(props);
  return <Field {...field}>{(control) => <input type="color" {...input} {...control} />}</Field>;
}

export type FileFieldProps = FieldProps & Omit<InputProps, "value" | "defaultValue">;

/** A file to send. */
export function FileField(props: FileFieldProps) {
  const [field, input] = split(props);
  return <Field {...field}>{(control) => <input type="file" {...input} {...control} />}</Field>;
}
