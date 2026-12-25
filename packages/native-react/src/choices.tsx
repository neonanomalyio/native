import { useId, type ComponentPropsWithRef, type ReactNode } from "react";
import type { FieldProps } from "./fields.js";
import { IndeterminateInput } from "./indeterminate-input.js";
import { ids } from "./shared.js";

type ChoiceInputProps = Omit<ComponentPropsWithRef<"input">, "type" | "role" | "id" | "children">;

export type CheckboxProps = FieldProps &
  ChoiceInputProps & {
    /** Draws a dash, for "some of these are selected". */
    indeterminate?: boolean;
  };

/** An option that's on or off, in a form that gets sent. For one that takes effect at once, use Switch. */
export function Checkbox({ label, hint, error, invalidMessage, id: givenId, indeterminate, "aria-describedby": describedBy, ...props }: CheckboxProps) {
  const ownId = useId();
  const id = givenId ?? ownId;
  const message = error || invalidMessage;
  const input: ComponentPropsWithRef<"input"> = {
    type: "checkbox",
    ...props,
    id,
    "aria-describedby": ids(describedBy, hint && `${id}-hint`, error && `${id}-error`),
    "aria-invalid": error ? true : undefined,
  };
  const choice = (
    <label>
      {indeterminate === undefined ? <input {...input} /> : <IndeterminateInput {...input} indeterminate={indeterminate} />} {label}
    </label>
  );
  if (!hint && !message) return choice;
  return (
    <div>
      {choice}
      {hint && <small id={`${id}-hint`}>{hint}</small>}
      {message && (
        <small id={`${id}-error`} role="alert">
          {message}
        </small>
      )}
    </div>
  );
}

export type SwitchProps = ChoiceInputProps & { label: ReactNode; id?: string };

/** A setting that takes effect at once. In a form with a submit button, use Checkbox. */
export function Switch({ label, ...props }: SwitchProps) {
  return (
    <label>
      <input type="checkbox" role="switch" {...props} /> {label}
    </label>
  );
}

export type FieldsetProps = ComponentPropsWithRef<"fieldset"> & {
  /** Names the group. Keep it short, because some screen readers repeat it for each field. */
  legend: ReactNode;
};

/** Related fields or checkboxes under one name. */
export function Fieldset({ legend, children, ...props }: FieldsetProps) {
  return (
    <fieldset {...props}>
      <legend>{legend}</legend>
      {children}
    </fieldset>
  );
}

export type RadioOption<Value extends string = string> = { value: Value; label: ReactNode; disabled?: boolean };

export type RadioGroupProps<Value extends string = string> = {
  /** The question. */
  legend: ReactNode;
  /** The name the form sends the choice under. */
  name: string;
  options: readonly RadioOption<Value>[];
  /** The choice, when you keep the state. */
  value?: Value;
  defaultValue?: Value;
  onValueChange?: (value: Value) => void;
  required?: boolean;
  disabled?: boolean;
  hint?: ReactNode;
  error?: ReactNode;
  /** The id of the first choice, for an ErrorSummary to link to. */
  id?: string;
};

/** One choice from a few, all in view. For more than about five, use Select. */
export function RadioGroup<Value extends string>({
  legend,
  name,
  options,
  value,
  defaultValue,
  onValueChange,
  required,
  disabled,
  hint,
  error,
  id: givenId,
}: RadioGroupProps<Value>) {
  const ownId = useId();
  const id = givenId ?? ownId;
  return (
    <Fieldset legend={legend} disabled={disabled} aria-describedby={ids(hint && `${id}-hint`, error && `${id}-error`)}>
      {options.map((option, i) => (
        <label key={option.value}>
          <input
            type="radio"
            id={i ? undefined : id}
            name={name}
            value={option.value}
            {...(value === undefined ? { defaultChecked: option.value === defaultValue } : { checked: option.value === value })}
            onChange={onValueChange && (() => onValueChange(option.value))}
            readOnly={value !== undefined && !onValueChange ? true : undefined}
            required={required}
            disabled={option.disabled}
            aria-invalid={error ? true : undefined}
          />{" "}
          {option.label}
        </label>
      ))}
      {hint && <small id={`${id}-hint`}>{hint}</small>}
      {error && (
        <small id={`${id}-error`} role="alert">
          {error}
        </small>
      )}
    </Fieldset>
  );
}

export type RatingProps = Omit<RadioGroupProps, "name" | "options" | "value" | "defaultValue" | "onValueChange"> & {
  /** Starts with "rating", which is what draws the stars. */
  name?: `rating${string}`;
  max?: number;
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** The words for each star. */
  starLabel?: (stars: number) => string;
};

/** A choice drawn as stars. Needs `@neonanomaly/native/rating.css`. */
export function Rating({
  name = "rating",
  max = 5,
  value,
  defaultValue,
  onValueChange,
  starLabel = (n) => (n === 1 ? "1 star" : `${n} stars`),
  ...props
}: RatingProps) {
  return (
    <RadioGroup
      name={name}
      options={Array.from({ length: max }, (_, i) => ({ value: String(i + 1), label: starLabel(i + 1) }))}
      value={value?.toString()}
      defaultValue={defaultValue?.toString()}
      onValueChange={onValueChange && ((stars) => onValueChange(Number(stars)))}
      {...props}
    />
  );
}
