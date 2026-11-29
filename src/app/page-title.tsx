import * as React from "react";

let appName = "";

/** Set once at start-up: titles then read "Page · App". */
export function setAppName(name: string): void {
  appName = name;
}

export function formatTitle(page?: string): string {
  if (!page) return appName;
  return appName ? `${page} · ${appName}` : page;
}

/** Sets the browser tab title while the component is shown. */
export function usePageTitle(page?: string): void {
  React.useEffect(() => {
    document.title = formatTitle(page);
  }, [page]);
}
