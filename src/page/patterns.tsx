import * as React from "react";
import { cn } from "../lib/cn";

export type Tone = "success" | "warning" | "danger" | "info" | "neutral";

const BASE_TONES: Record<string, Tone> = {
  failed: "danger",
  failure: "danger",
  error: "danger",
  blocked: "danger",
  critical: "danger",
  "needs attention": "danger",
  attention: "danger",
  "awaiting approval": "warning",
  waiting: "warning",
  scheduled: "warning",
  "due soon": "warning",
  pending: "warning",
  partial: "warning",
  open: "warning",
  complete: "success",
  completed: "success",
  passed: "success",
  active: "success",
  ready: "success",
  done: "success",
  current: "success",
  connected: "success",
  disabled: "neutral",
  archived: "neutral",
  draft: "neutral",
  "not started": "neutral",
};

const extraTones: Record<string, Tone> = {};

/** Teach Status an app's own words, such as { reindexing: "info" }. */
export function addStatusTones(words: Record<string, Tone>): void {
  for (const [word, tone] of Object.entries(words)) extraTones[word.trim().toLowerCase()] = tone;
}

/** The tone for a status word. Unknown words read as info. */
export function statusTone(word: string): Tone {
  const key = word.trim().toLowerCase();
  return extraTones[key] ?? BASE_TONES[key] ?? "info";
}

export type StatusProps = React.ComponentProps<"span"> & { children: string; tone?: Tone };

/** A status word in the right tone. Pass `tone` only when the word is unusual. */
export function Status({ children, tone, className, ...props }: StatusProps) {
  return (
    <span data-slot="status" data-tone={tone ?? statusTone(children)} className={cn("ui-status", className)} {...props}>
      {children}
    </span>
  );
}

export type ProgressProps = { value: number; tone?: Exclude<Tone, "neutral">; label?: string; className?: string };

/** A thin progress bar. Pair it with a text count ("7 of 12 documents"). */
export function Progress({ value, tone = "info", label, className }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));
  return (
    <div
      data-slot="progress"
      data-tone={tone}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped)}
      aria-label={label}
      className={cn("ui-progress", className)}
    >
      <div className="ui-progress__bar" style={{ width: `${clamped}%` }} />
    </div>
  );
}

export type PanelProps = Omit<React.ComponentProps<"section">, "title"> & {
  title: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
};

/** A titled section on a card. */
export function Panel({ title, description, actions, className, children, ...props }: PanelProps) {
  return (
    <section data-slot="panel" className={cn("ui-card ui-panel", className)} {...props}>
      <div className="ui-panel__header">
        <div className="grid gap-0.5">
          <h2 className="ui-panel__title">{title}</h2>
          {description ? <p className="ui-panel__description">{description}</p> : null}
        </div>
        {actions ? <div className="ui-page-actions">{actions}</div> : null}
      </div>
      {children}
    </section>
  );
}

/** A number with its label. */
export function Metric({ value, label, className }: { value: React.ReactNode; label: React.ReactNode; className?: string }) {
  return (
    <div data-slot="metric" className={cn("ui-metric", className)}>
      <span className="ui-metric__value">{value}</span>
      <span className="ui-metric__label">{label}</span>
    </div>
  );
}
