"use client";

import { Controller } from "react-hook-form";
import { Textarea } from "@/components/ui/textarea";
import { FormFieldWrapper } from "./form-field-wrapper";

/**
 * Multi-line text bound to React Hook Form.
 *
 *   <FormTextarea control={form.control} name="description" label="Description" maxLength={2000} />
 *
 * Pass maxLength to show a live character counter.
 */
export function FormTextarea({
  control,
  name,
  label,
  description,
  placeholder,
  required,
  disabled,
  rows = 4,
  maxLength,
  className,
  textareaClassName,
  ...textareaProps
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const length = (field.value ?? "").length;
        return (
          <FormFieldWrapper
            id={name}
            label={label}
            description={description}
            error={fieldState.error}
            required={required}
            disabled={disabled}
            className={className}
          >
            <Textarea
              {...textareaProps}
              {...field}
              id={name}
              value={field.value ?? ""}
              rows={rows}
              maxLength={maxLength}
              placeholder={placeholder}
              disabled={disabled}
              aria-invalid={fieldState.invalid}
              className={textareaClassName}
            />
            {maxLength && (
              <p className="text-right text-xs text-muted-foreground">
                {length}/{maxLength}
              </p>
            )}
          </FormFieldWrapper>
        );
      }}
    />
  );
}
