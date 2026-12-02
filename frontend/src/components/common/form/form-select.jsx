"use client";

import { Controller } from "react-hook-form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FormFieldWrapper } from "./form-field-wrapper";

/**
 * Dropdown bound to React Hook Form.
 *
 *   <FormSelect
 *     control={form.control}
 *     name="categoryId"
 *     label="Category"
 *     placeholder="Select a category"
 *     options={categories.map((c) => ({ label: c.name, value: c.id }))}
 *   />
 *
 * options: [{ label, value, disabled? }]. An empty selection is stored as "".
 */
export function FormSelect({
  control,
  name,
  label,
  description,
  options = [],
  placeholder = "Select an option",
  required,
  disabled,
  className,
  triggerClassName,
}) {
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
          <Select
            name={field.name}
            items={options}
            value={field.value === "" || field.value === undefined ? null : field.value}
            onValueChange={(value) => field.onChange(value ?? "")}
            onOpenChange={(open) => !open && field.onBlur()}
            disabled={disabled}
          >
            <SelectTrigger
              id={name}
              ref={field.ref}
              aria-invalid={fieldState.invalid}
              className={["w-full", triggerClassName ?? ""].join(" ")}
            >
              <SelectValue placeholder={placeholder} />
            </SelectTrigger>
            <SelectContent>
              {options.length === 0 ? (
                <p className="px-2 py-1.5 text-sm text-muted-foreground">No options</p>
              ) : (
                options.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                    disabled={option.disabled}
                  >
                    {option.label}
                  </SelectItem>
                ))
              )}
            </SelectContent>
          </Select>
        </FormFieldWrapper>
      )}
    />
  );
}
