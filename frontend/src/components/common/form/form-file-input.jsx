"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Controller } from "react-hook-form";
import { FileIcon, ImagePlus, X } from "lucide-react";
import { FormFieldWrapper } from "./form-field-wrapper";

/**
 * File / image picker with drag-and-drop and previews, bound to React Hook Form.
 *
 *   // Category image (single)
 *   <FormFileInput control={form.control} name="image" label="Image" accept="image/*" />
 *
 *   // Product images (multiple)
 *   <FormFileInput control={form.control} name="images" label="Images" accept="image/*" multiple maxFiles={8} maxSizeMB={5} />
 *
 * Form value:
 * - multiple=false → a File, an existing image URL string, or null
 * - multiple=true  → an array of Files and/or existing image URL strings
 * Existing URLs (edit mode) are previewed too. Put new Files into FormData to upload.
 * Files over maxSizeMB or beyond maxFiles are skipped with an error message.
 */
export function FormFileInput({
  control,
  name,
  label,
  description,
  accept = "image/*",
  multiple = false,
  maxFiles = 10,
  maxSizeMB = 5,
  required,
  disabled,
  className,
}) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [rejectMessage, setRejectMessage] = useState("");

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const items = toArray(field.value);
        const canAddMore = multiple ? items.length < maxFiles : true;

        const addFiles = (fileList) => {
          const incoming = Array.from(fileList ?? []);
          if (!incoming.length) return;

          const maxBytes = maxSizeMB * 1024 * 1024;
          const valid = incoming.filter((file) => file.size <= maxBytes);
          let message = valid.length < incoming.length ? `Files must be under ${maxSizeMB} MB.` : "";

          if (multiple) {
            const room = maxFiles - items.length;
            if (valid.length > room) message = `You can upload up to ${maxFiles} files.`;
            field.onChange([...items, ...valid.slice(0, Math.max(room, 0))]);
          } else if (valid[0]) {
            field.onChange(valid[0]);
          }
          setRejectMessage(message);
          field.onBlur();
        };

        const removeAt = (index) => {
          setRejectMessage("");
          if (multiple) field.onChange(items.filter((_, i) => i !== index));
          else field.onChange(null);
        };

        const error = fieldState.error ?? (rejectMessage ? { message: rejectMessage } : undefined);

        return (
          <FormFieldWrapper
            id={name}
            label={label}
            description={description ?? hint(accept, maxSizeMB, multiple, maxFiles)}
            error={error}
            required={required}
            disabled={disabled}
            className={className}
          >
            {canAddMore && (
              <div
                role="button"
                tabIndex={disabled ? -1 : 0}
                data-invalid={!!error}
                aria-disabled={disabled}
                onClick={() => !disabled && inputRef.current?.click()}
                onKeyDown={(e) => {
                  if (!disabled && (e.key === "Enter" || e.key === " ")) {
                    e.preventDefault();
                    inputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  if (!disabled) setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  if (!disabled) addFiles(e.dataTransfer.files);
                }}
                className={[
                  "flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-input px-4 py-6 text-center text-sm transition-colors outline-none",
                  "hover:bg-muted/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
                  "data-[invalid=true]:border-destructive aria-disabled:cursor-not-allowed aria-disabled:opacity-50",
                  dragging ? "border-primary bg-muted/50" : "",
                ].join(" ")}
              >
                <ImagePlus className="size-6 text-muted-foreground" />
                <span>
                  <span className="font-medium">Click to upload</span>
                  <span className="text-muted-foreground"> or drag and drop</span>
                </span>
              </div>
            )}

            <input
              ref={(el) => {
                inputRef.current = el;
                field.ref(el);
              }}
              id={name}
              type="file"
              className="sr-only"
              tabIndex={-1}
              accept={accept}
              multiple={multiple}
              disabled={disabled}
              onChange={(e) => {
                addFiles(e.target.files);
                e.target.value = ""; // allow picking the same file again
              }}
            />

            {items.length > 0 && (
              <ul className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {items.map((item, index) => (
                  <FilePreview
                    key={keyFor(item, index)}
                    item={item}
                    isPrimary={multiple && index === 0}
                    disabled={disabled}
                    onRemove={() => removeAt(index)}
                  />
                ))}
              </ul>
            )}
          </FormFieldWrapper>
        );
      }}
    />
  );
}

function FilePreview({ item, isPrimary, disabled, onRemove }) {
  const isFile = typeof File !== "undefined" && item instanceof File;
  const isImage = isFile ? item.type.startsWith("image/") : true;
  const objectUrl = useMemo(() => (isFile && isImage ? URL.createObjectURL(item) : null), [item, isFile, isImage]);

  useEffect(() => () => objectUrl && URL.revokeObjectURL(objectUrl), [objectUrl]);

  const src = isFile ? objectUrl : item;
  const fileName = isFile ? item.name : String(item).split("/").pop();

  return (
    <li className="group relative aspect-square overflow-hidden rounded-lg border bg-muted">
      {isImage && src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={fileName} className="size-full object-cover" />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-1 p-2 text-center">
          <FileIcon className="size-6 text-muted-foreground" />
          <span className="line-clamp-2 text-xs break-all">{fileName}</span>
        </div>
      )}
      {isPrimary && (
        <span className="absolute bottom-1 left-1 rounded bg-background/90 px-1.5 py-0.5 text-[10px] font-medium">
          Primary
        </span>
      )}
      {!disabled && (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${fileName}`}
          className="absolute top-1 right-1 flex size-6 items-center justify-center rounded-full bg-background/90 text-foreground shadow-sm hover:bg-destructive hover:text-white"
        >
          <X className="size-3.5" />
        </button>
      )}
    </li>
  );
}

function toArray(value) {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function keyFor(item, index) {
  if (typeof item === "string") return item;
  return `${item.name}-${item.size}-${item.lastModified}-${index}`;
}

function hint(accept, maxSizeMB, multiple, maxFiles) {
  const kind = accept === "image/*" ? "Images" : "Files";
  return multiple
    ? `${kind} up to ${maxSizeMB} MB each, max ${maxFiles}. The first one is the primary image.`
    : `${kind} up to ${maxSizeMB} MB.`;
}
