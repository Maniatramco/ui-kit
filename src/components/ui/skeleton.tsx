import * as React from "react";
import { cn } from "../../lib/cn";

/** A grey placeholder while content loads. Never leave an area blank. */
export function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="skeleton" aria-hidden className={cn("animate-pulse rounded-md bg-track motion-reduce:animate-none", className)} {...props} />;
}
