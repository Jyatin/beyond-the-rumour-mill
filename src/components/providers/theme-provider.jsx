"use client";

import * as React from "react";

const ThemeContext = React.createContext({
  theme: "light",
  resolvedTheme: "light",
  setTheme: () => null,
  themes: ["light", "dark"],
});

export function ThemeProvider({
  children,
  defaultTheme = "light",
  storageKey = "theme",
  attribute = "class",
}) {
  const [theme, setThemeState] = React.useState(() => {
    if (typeof window !== "undefined") {
      try {
        return localStorage.getItem(storageKey) || defaultTheme;
      } catch {
        return defaultTheme;
      }
    }
    return defaultTheme;
  });
  const resolvedTheme = React.useMemo(() => {
    if (theme === "system") {
      if (typeof window === "undefined") return defaultTheme;
      return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    return theme;
  }, [theme, defaultTheme]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const root = document.documentElement;
    const effective =
      theme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : theme;

    if (attribute === "class") {
      root.classList.remove("light", "dark");
      root.classList.add(effective);
    } else {
      root.setAttribute(attribute, effective);
    }
  }, [theme, attribute]);

  const setTheme = React.useCallback(
    (newTheme) => {
      setThemeState(newTheme);
      try {
        localStorage.setItem(storageKey, newTheme);
      } catch {}
    },
    [storageKey]
  );

  const value = React.useMemo(
    () => ({
      theme,
      resolvedTheme,
      setTheme,
      themes: ["light", "dark"],
    }),
    [theme, resolvedTheme, setTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return React.useContext(ThemeContext);
}
