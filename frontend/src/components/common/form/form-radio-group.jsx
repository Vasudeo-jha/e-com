"use client";

import { Controller } from "react-hook-form";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";

/**
 * Pick one of a few options, e.g. payment method or address type.
 *
 *   <FormRadioGroup
 *     control={form.control}
 *     name="paymentMethod"
 *     label="Payment method"
 *     options={[
 *       { label: "Cash on delivery", value: "COD" },
 *       { label: "Pay online", value: "ONLINE", description: "UPI, cards, netbanking" },
 *     ]}
 *   />
 */
export function FormRadioGroup({
  control,
  name,
  label,
  description,
  options = [],
  required,
  disabled,
  className,
}) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <FieldSet data-invalid={fieldState.invalid} className={className}>
          {label && (
            <FieldLegend variant="label">
              {label}
              {required && <span className="text-destructive"> *</span>}
            </FieldLegend>
          )}
          {description && <FieldDescription>{description}</FieldDescription>}
          <RadioGroup
            name={field.name}
            value={field.value ?? ""}
            onValueChange={(value) => {
              field.onChange(value);
              field.onBlur();
            }}
            disabled={disabled}
            aria-invalid={fieldState.invalid}
          >
            {options.map((option) => {
              const id = `${name}-${option.value}`;
              return (
                <Field key={option.value} orientation="horizontal" data-disabled={disabled || option.disabled || undefined}>
                  <RadioGroupItem
                    id={id}
                    value={option.value}
                    disabled={option.disabled}
                    aria-invalid={fieldState.invalid}
                  />
                  <FieldContent>
                    <FieldLabel htmlFor={id} className="font-normal">
                      {option.label}
                    </FieldLabel>
                    {option.description && (
                      <FieldDescription>{option.description}</FieldDescription>
                    )}
                  </FieldContent>
                </Field>
              );
            })}
          </RadioGroup>
          {fieldState.error && <FieldError errors={[fieldState.error]} />}
        </FieldSet>
      )}
    />
  );
}
