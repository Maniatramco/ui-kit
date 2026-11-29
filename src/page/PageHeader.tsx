import { AlertTriangle, CircleAlert, Inbox, Loader2 } from "lucide-react";
import * as React from "react";
import { cn } from "../lib/cn";
import { Button } from "../components/ui/button";
import { Skeleton } from "../components/ui/skeleton";

export type PageHeaderProps = {
  title: React.ReactNode;
  eyebrow?: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
};

/** The top of a page: optional eyebrow, the h1 title, a short description and the page's actions. */
export function PageHeader({ title, eyebrow, description, actions, className }: PageHeaderProps) {
  return (
    <header data-slot="page-header" className={cn("ui-page-header", className)}>
      <div className="ui-page-header__text">
        {eyebrow ? <span className="ui-eyebrow">{eyebrow}</span> : null}
        <h1 className="ui-page-title">{title}</h1>
        {description ? <p className="ui-page-description">{description}</p> : null}
      </div>
      {actions ? <div className="ui-page-actions">{actions}</div> : null}
    </header>
  );
}

export type PageStateKind = "loading" | "empty" | "error" | "partial";

export type PageStateProps = {
  kind: PageStateKind;
  title?: React.ReactNode;
  message?: React.ReactNode;
  /** The one action that fixes or fills the area, such as "Add documents" or "Try again". */
  action?: { label: string; onClick: () => void };
  /** For loading: show skeleton lines instead of a spinner. */
  skeleton?: boolean;
  className?: string;
};

const ICONS = { empty: Inbox, error: CircleAlert, partial: AlertTriangle, loading: Loader2 } as const;

/** The four states every screen shows: loading, empty, error and partial. */
export function PageState({ kind, title, message, action, skeleton, className }: PageStateProps) {
  if (kind === "loading" && skeleton) {
    return (
      <div data-slot="page-state" data-kind="loading" role="status" aria-label="Loading" className={cn("grid gap-3 py-6", className)}>
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    );
  }
  const Icon = ICONS[kind];
  return (
    <div
      data-slot="page-state"
      data-kind={kind}
      role={kind === "error" ? "alert" : "status"}
      className={cn("ui-page-state", className)}
    >
      <span className="ui-page-state__icon" aria-hidden>
        <Icon className={cn("size-5", kind === "loading" && "animate-spin motion-reduce:animate-none")} />
      </span>
      {title ? <p className="ui-page-state__title">{title}</p> : kind === "loading" ? <p className="ui-page-state__title">Loading</p> : null}
      {message ? <p className="ui-page-state__message">{message}</p> : null}
      {action ? (
        <Button variant={kind === "empty" ? "default" : "outline"} onClick={action.onClick}>
          {action.label}
        </Button>
      ) : null}
    </div>
  );
}
