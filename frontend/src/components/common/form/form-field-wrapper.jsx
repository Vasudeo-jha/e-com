"use client";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

/**
 * Shared layout for every form control: label, control, help text, error.
 * Used internally by the Form* components; you rarely need it directly.
 */
export function FormFieldWrapper({
  id,
  label,
  description,
  error,
  required,
  disabled,
  orientation = "vertical",
  className,
  children,
}) {
  return (
    <Field
      orientation={orientation}
      data-invalid={!!error}
      data-disabled={disabled || undefined}
      className={className}
    >
      {label && (
        <FieldLabel htmlFor={id}>
          {label}
          {required && <span className="text-destructive">*</span>}
        </FieldLabel>
      )}
      {children}
      {description && <FieldDescription>{description}</FieldDescription>}
      {error && <FieldError errors={[error]} />}
    </Field>
  );
}
