"use client";

import { Controller } from "react-hook-form";
import { Checkbox } from "@/components/ui/checkbox";
import { FormFieldWrapper } from "./form-field-wrapper";

/**
 * Single checkbox bound to a boolean field.
 *
 *   <FormCheckbox control={form.control} name="isDefault" label="Set as default address" />
 */
export function FormCheckbox({ control, name, label, description, disabled, className }) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FormFieldWrapper
          id={name}
          label={label}
          description={description}
          error={fieldState.error}
          disabled={disabled}
          orientation="horizontal"
          className={className}
        >
          <Checkbox
            id={name}
            name={field.name}
            ref={field.ref}
            checked={!!field.value}
            onCheckedChange={(checked) => {
              field.onChange(checked);
              field.onBlur();
            }}
            disabled={disabled}
            aria-invalid={fieldState.invalid}
            className="order-first"
          />
        </FormFieldWrapper>
      )}
    />
  );
}
