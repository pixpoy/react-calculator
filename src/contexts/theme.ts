import { createContext } from "react";

export type Theme = "light" | "dark";

export type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function resolveInitialTheme(
  storedValue: string | null,
  prefersDark: boolean
): Theme {
  if (storedValue === "light" || storedValue === "dark") {
    return storedValue;
  }
  return prefersDark ? "dark" : "light";
}
