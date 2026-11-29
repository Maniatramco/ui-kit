import { ChevronDown } from "lucide-react";
import * as React from "react";
import { cn } from "../../lib/cn";
import { fieldClass } from "./input";

/** The browser's own select, styled like Input. Best on phones and for short lists. `className` sizes the whole control. */
export function NativeSelect({ className, children, ...props }: React.ComponentProps<"select">) {
  return (
    <span data-slot="native-select" className={cn("relative inline-flex w-full", className)}>
      <select className={cn(fieldClass, "h-9 cursor-pointer appearance-none pr-8")} {...props}>
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
    </span>
  );
}
