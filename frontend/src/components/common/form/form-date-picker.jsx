"use client";

import { useState } from "react";
import { Controller } from "react-hook-form";
import { format, startOfToday } from "date-fns";
import { CalendarIcon, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { FormFieldWrapper } from "./form-field-wrapper";

/**
 * Date picker bound to React Hook Form. The form value is a JS Date (or null).
 *
 *   <FormDatePicker control={form.control} name="expiryDate" label="Expiry date" disablePast />
 *
 * - disablePast / disableFuture block dates before / after today. Prefer these over
 *   minDate={new Date()}: with Cache Components on, calling new Date() while a page
 *   renders breaks the prerender. "Today" is only computed once the calendar opens.
 * - minDate / maxDate block dates outside a fixed range.
 * - captionLayout="dropdown" gives month/year dropdowns (handy for birth dates).
 * - clearable shows an × to reset the value.
 * Send it to the API with date.toISOString().
 */
export function FormDatePicker({
  control,
  name,
  label,
  description,
  placeholder = "Pick a date",
  required,
  disabled,
  minDate,
  maxDate,
  disablePast,
  disableFuture,
  dateFormat = "dd MMM yyyy",
  captionLayout = "label",
  clearable = true,
  className,
}) {
  const [open, setOpen] = useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const value = field.value ? new Date(field.value) : null;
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
            <div className="relative">
              <Popover
                open={open}
                onOpenChange={(next) => {
                  setOpen(next);
                  if (!next) field.onBlur();
                }}
              >
                <PopoverTrigger
                  render={
                    <Button
                      id={name}
                      ref={field.ref}
                      type="button"
                      variant="outline"
                      disabled={disabled}
                      aria-invalid={fieldState.invalid}
                      className="w-full justify-start font-normal data-[empty=true]:text-muted-foreground"
                      data-empty={!value}
                    />
                  }
                >
                  <CalendarIcon />
                  {value ? format(value, dateFormat) : placeholder}
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <CalendarPanel
                    value={value}
                    captionLayout={captionLayout}
                    minDate={minDate}
                    maxDate={maxDate}
                    disablePast={disablePast}
                    disableFuture={disableFuture}
                    onSelect={(date) => {
                      field.onChange(date ?? null);
                      setOpen(false);
                    }}
                  />
                </PopoverContent>
              </Popover>
              {clearable && value && !disabled && (
                <button
                  type="button"
                  aria-label="Clear date"
                  onClick={() => field.onChange(null)}
                  className="absolute inset-y-0 right-0 flex w-8 items-center justify-center text-muted-foreground hover:text-foreground"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>
          </FormFieldWrapper>
        );
      }}
    />
  );
}

// Rendered only while the popover is open (on the client), so reading the
// current date here never runs during a server prerender.
function CalendarPanel({
  value,
  captionLayout,
  minDate,
  maxDate,
  disablePast,
  disableFuture,
  onSelect,
}) {
  const today = disablePast || disableFuture ? startOfToday() : null;
  const from = laterOf(minDate, disablePast ? today : undefined);
  const to = earlierOf(maxDate, disableFuture ? today : undefined);

  const disabled = [
    ...(from ? [{ before: from }] : []),
    ...(to ? [{ after: to }] : []),
  ];

  return (
    <Calendar
      mode="single"
      selected={value ?? undefined}
      defaultMonth={value ?? from ?? undefined}
      captionLayout={captionLayout}
      startMonth={from}
      endMonth={to}
      disabled={disabled}
      onSelect={onSelect}
    />
  );
}

function laterOf(a, b) {
  if (!a) return b;
  if (!b) return a;
  return a > b ? a : b;
}

function earlierOf(a, b) {
  if (!a) return b;
  if (!b) return a;
  return a < b ? a : b;
}
