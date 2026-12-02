"use client";

import { useState } from "react";
import { Controller } from "react-hook-form";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "@/components/ui/input";
import { FormFieldWrapper } from "./form-field-wrapper";

/**
 * Text-like input bound to React Hook Form.
 * type: text | email | password | number | tel | url | search
 *
 *   <FormInput control={form.control} name="email" label="Email" type="email" required />
 *   <FormInput control={form.control} name="price" label="Price" type="number" prefix="₹" />
 *
 * - type="password" gets a show/hide toggle.
 * - type="number" stores a Number in the form (or "" when empty).
 * - prefix / suffix show small text or icons inside the box (₹, %, kg, ...).
 */
export function FormInput({
  control,
  name,
  label,
  description,
  type = "text",
  placeholder,
  required,
  disabled,
  prefix,
  suffix,
  className,
  inputClassName,
  ...inputProps
}) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === "password";
  const isNumber = type === "number";
  const inputType = isPassword && showPassword ? "text" : type;
  const hasRightSlot = isPassword || suffix;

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
          required={required}
          disabled={disabled}
          className={className}
        >
          <div className="relative">
            {prefix && (
              <span className="pointer-events-none absolute inset-y-0 left-2.5 flex items-center text-sm text-muted-foreground">
                {prefix}
              </span>
            )}
            <Input
              {...inputProps}
              id={name}
              name={field.name}
              ref={field.ref}
              type={inputType}
              placeholder={placeholder}
              disabled={disabled}
              aria-invalid={fieldState.invalid}
              value={field.value ?? ""}
              onBlur={field.onBlur}
              onChange={(e) => {
                const raw = e.target.value;
                field.onChange(isNumber ? (raw === "" ? "" : Number(raw)) : raw);
              }}
              className={[
                prefix ? "pl-7" : "",
                hasRightSlot ? "pr-9" : "",
                inputClassName ?? "",
              ].join(" ")}
            />
            {isPassword ? (
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                disabled={disabled}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute inset-y-0 right-0 flex w-9 items-center justify-center text-muted-foreground hover:text-foreground"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            ) : (
              suffix && (
                <span className="pointer-events-none absolute inset-y-0 right-2.5 flex items-center text-sm text-muted-foreground">
                  {suffix}
                </span>
              )
            )}
          </div>
        </FormFieldWrapper>
      )}
    />
  );
}
