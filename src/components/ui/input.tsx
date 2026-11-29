import * as React from "react";
import { cn } from "../../lib/cn";

export const fieldClass =
  "w-full min-w-0 rounded-xl border border-input bg-card px-3 text-sm text-foreground placeholder:text-text-faint outline-none transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20";

/** A single-line text field. Always give it a visible Label. */
export function Input({ className, type = "text", ...props }: React.ComponentProps<"input">) {
  return <input data-slot="input" type={type} className={cn(fieldClass, "h-9", className)} {...props} />;
}

/** A multi-line text field. */
export function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cn(fieldClass, "min-h-20 py-2 leading-relaxed", className)} {...props} />;
}

/** The visible label above a field. */
export function Label({ className, ...props }: React.ComponentProps<"label">) {
  return <label data-slot="label" className={cn("text-sm font-medium text-foreground", className)} {...props} />;
}

/** Help or an error under a field. Set `error` to read it in the danger tone. */
export function FieldHint({ className, error, ...props }: React.ComponentProps<"p"> & { error?: boolean }) {
  return (
    <p
      data-slot="field-hint"
      className={cn("text-[13px]", error ? "text-[var(--tone-red-fg)]" : "text-muted-foreground", className)}
      {...props}
    />
  );
}
