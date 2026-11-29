import * as React from "react";
import { Toaster as Sonner, toast } from "sonner";
import { useTheme } from "../../theme/theme";

export { toast };

/** Mount once near the root. Call `toast("Saved")`, `toast.error("…")` anywhere. */
export function Toaster(props: React.ComponentProps<typeof Sonner>) {
  const { resolved } = useTheme();
  return (
    <Sonner
      theme={resolved}
      position="bottom-right"
      toastOptions={{
        style: {
          background: "var(--popover)",
          color: "var(--popover-foreground)",
          border: "1px solid var(--card-border)",
          borderRadius: "var(--radius)",
          boxShadow: "var(--float-shadow)",
          fontFamily: "var(--font-ui)",
        },
      }}
      {...props}
    />
  );
}
