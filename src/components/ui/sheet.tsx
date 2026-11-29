import { Dialog as BaseDialog } from "@base-ui/react/dialog";
import { X } from "lucide-react";
import * as React from "react";
import { cn } from "../../lib/cn";
import { overlayClass } from "./dialog";

export const Sheet = BaseDialog.Root;
export const SheetTrigger = BaseDialog.Trigger;
export const SheetClose = BaseDialog.Close;

const sideClass = {
  right: "inset-y-0 right-0 h-full w-[min(26rem,100vw)] border-l data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full",
  left: "inset-y-0 left-0 h-full w-[min(26rem,100vw)] border-r data-[starting-style]:-translate-x-full data-[ending-style]:-translate-x-full",
  bottom: "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-xl border-t data-[starting-style]:translate-y-full data-[ending-style]:translate-y-full",
} as const;

/** A panel that slides in from an edge. `bottom` is the phone bottom sheet. */
export function SheetContent({
  className,
  children,
  side = "right",
  ...props
}: React.ComponentProps<typeof BaseDialog.Popup> & { side?: keyof typeof sideClass }) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className={overlayClass} />
      <BaseDialog.Popup
        data-slot="sheet-content"
        data-side={side}
        className={cn(
          "fixed z-50 flex flex-col gap-4 overflow-y-auto border-card-border bg-popover p-5 text-popover-foreground shadow-float outline-none transition-transform duration-200 motion-reduce:transition-none",
          sideClass[side],
          className,
        )}
        {...props}
      >
        {side === "bottom" ? <span aria-hidden className="mx-auto -mt-2 h-1 w-10 rounded-full bg-track" /> : null}
        {children}
        <BaseDialog.Close
          aria-label="Close"
          className="absolute right-3 top-3 inline-flex size-8 cursor-pointer items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-muted hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/30"
        >
          <X className="size-4" />
        </BaseDialog.Close>
      </BaseDialog.Popup>
    </BaseDialog.Portal>
  );
}

export function SheetHeader({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="sheet-header" className={cn("grid gap-1 pr-8", className)} {...props} />;
}

export function SheetTitle({ className, ...props }: React.ComponentProps<typeof BaseDialog.Title>) {
  return <BaseDialog.Title data-slot="sheet-title" className={cn("m-0 text-lg font-semibold tracking-tight text-text-strong", className)} {...props} />;
}

export function SheetDescription({ className, ...props }: React.ComponentProps<typeof BaseDialog.Description>) {
  return <BaseDialog.Description data-slot="sheet-description" className={cn("m-0 text-sm text-muted-foreground", className)} {...props} />;
}
