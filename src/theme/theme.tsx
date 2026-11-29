import * as React from "react";

export type ThemePreference = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

/** Where the person's choice is kept. theme-boot.js reads the same key before the first paint. */
export const THEME_STORAGE_KEY = "ui-kit-theme";
export const THEMES: readonly ThemePreference[] = ["system", "light", "dark"];

function readStored(): ThemePreference {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" || value === "system" ? value : "system";
  } catch {
    return "system";
  }
}

function systemTheme(): ResolvedTheme {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** "system" follows the device; anything else is used as it is. */
export function resolveTheme(preference: ThemePreference, system: ResolvedTheme = systemTheme()): ResolvedTheme {
  return preference === "system" ? system : preference;
}

/** Put a theme on <html>: data-theme plus the .dark class for dark themes. */
export function applyTheme(theme: ResolvedTheme, root: HTMLElement = document.documentElement): void {
  root.dataset.theme = theme;
  root.classList.toggle("dark", theme === "dark");
}

/** Apply the stored theme now. For apps that cannot load theme-boot.js first in <head>. */
export function initializeTheme(): ResolvedTheme {
  const theme = resolveTheme(readStored());
  applyTheme(theme);
  return theme;
}

type ThemeContextValue = {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  setPreference: (preference: ThemePreference) => void;
};

const ThemeContext = React.createContext<ThemeContextValue>({
  preference: "system",
  resolved: "light",
  setPreference: () => {},
});

/** Holds the theme choice, keeps <html> in step and follows the device when the choice is "system". */
export function ThemeProvider({ children, defaultPreference }: { children: React.ReactNode; defaultPreference?: ThemePreference }) {
  const [preference, setPreferenceState] = React.useState<ThemePreference>(defaultPreference ?? "system");
  const [system, setSystem] = React.useState<ResolvedTheme>("light");

  React.useEffect(() => {
    if (!defaultPreference) setPreferenceState(readStored());
    setSystem(systemTheme());
    const media = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!media) return;
    const onChange = () => setSystem(media.matches ? "dark" : "light");
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [defaultPreference]);

  const resolved = resolveTheme(preference, system);

  React.useEffect(() => {
    applyTheme(resolved);
  }, [resolved]);

  const setPreference = React.useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Private windows may refuse storage; the choice still applies for this visit.
    }
  }, []);

  const value = React.useMemo(() => ({ preference, resolved, setPreference }), [preference, resolved, setPreference]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  return React.useContext(ThemeContext);
}
