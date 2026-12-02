"use client";

import { Controller } from "react-hook-form";
import { Switch } from "@/components/ui/switch";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";

/**
 * On/off toggle bound to a boolean field. Label on the left, switch on the right.
 *
 *   <FormSwitch control={form.control} name="isFeatured" label="Featured product" description="Show on the home page" />
 */
export function FormSwitch({ control, name, label, description, disabled, className }) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field
          orientation="horizontal"
          data-invalid={fieldState.invalid}
          data-disabled={disabled || undefined}
          className={["justify-between rounded-lg border p-3", className ?? ""].join(" ")}
        >
          <FieldContent>
            {label && <FieldLabel htmlFor={name}>{label}</FieldLabel>}
            {description && <FieldDescription>{description}</FieldDescription>}
            {fieldState.error && <FieldError errors={[fieldState.error]} />}
          </FieldContent>
          <Switch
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
          />
        </Field>
      )}
    />
  );
}
