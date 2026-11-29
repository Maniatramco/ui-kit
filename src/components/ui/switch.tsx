import { Switch as BaseSwitch } from "@base-ui/react/switch";
import * as React from "react";
import { cn } from "../../lib/cn";

/** On and off for a setting that applies at once. */
export function Switch({ className, ...props }: React.ComponentProps<typeof BaseSwitch.Root>) {
  return (
    <BaseSwitch.Root
      data-slot="switch"
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full bg-input p-0.5 outline-none transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/30 data-[checked]:bg-primary data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
        className,
      )}
      {...props}
    >
      <BaseSwitch.Thumb className="block size-5 rounded-full bg-card shadow-card transition-transform data-[checked]:translate-x-5 motion-reduce:transition-none" />
    </BaseSwitch.Root>
  );
}
