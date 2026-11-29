import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "../../lib/cn";

export const badgeVariants = cva(
  "inline-flex h-5 shrink-0 items-center gap-1 whitespace-nowrap rounded-xl border px-2 text-xs font-medium [&_svg]:size-3",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-transparent bg-secondary text-secondary-foreground",
        outline: "border-border text-foreground",
        destructive: "border-transparent bg-destructive/10 text-destructive",
        accent: "border-transparent bg-accent-soft text-accent-soft-foreground",
      },
      tone: {
        none: "",
        neutral: "border-[color-mix(in_srgb,var(--tone-neutral-fg)_28%,transparent)] bg-[var(--tone-neutral-bg)] text-[var(--tone-neutral-fg)]",
        success: "border-[color-mix(in_srgb,var(--tone-emerald-fg)_28%,transparent)] bg-[var(--tone-emerald-bg)] text-[var(--tone-emerald-fg)]",
        warning: "border-[color-mix(in_srgb,var(--tone-amber-fg)_28%,transparent)] bg-[var(--tone-amber-bg)] text-[var(--tone-amber-fg)]",
        danger: "border-[color-mix(in_srgb,var(--tone-red-fg)_28%,transparent)] bg-[var(--tone-red-bg)] text-[var(--tone-red-fg)]",
        info: "border-[color-mix(in_srgb,var(--tone-blue-fg)_28%,transparent)] bg-[var(--tone-blue-bg)] text-[var(--tone-blue-fg)]",
      },
    },
    defaultVariants: { variant: "default", tone: "none" },
  },
);

export type BadgeProps = React.ComponentProps<"span"> & VariantProps<typeof badgeVariants>;

/** A small label for a state or a count. With `tone`, the variant's colours give way to the tone pair. */
export function Badge({ className, variant, tone, ...props }: BadgeProps) {
  return (
    <span
      data-slot="badge"
      className={cn(badgeVariants({ variant: tone && tone !== "none" ? "outline" : variant, tone }), className)}
      {...props}
    />
  );
}
