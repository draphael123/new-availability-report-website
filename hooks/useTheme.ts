"use client";

import { useState, useEffect, useCallback } from "react";

type Theme = "dark" | "light";
const THEME_KEY = "fountain-theme";

export function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [isLoaded, setIsLoaded] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(THEME_KEY) as Theme | null;
      if (stored && (stored === "dark" || stored === "light")) {
        setTheme(stored);
      } else {
        // Check system preference
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        setTheme(prefersDark ? "dark" : "light");
      }
    } catch (e) {
      console.error("Error loading theme:", e);
    }
    setIsLoaded(true);
  }, []);

  // Apply theme to document
  useEffect(() => {
    if (isLoaded) {
      document.documentElement.classList.remove("dark", "light");
      document.documentElement.classList.add(theme);
      try {
        localStorage.setItem(THEME_KEY, theme);
      } catch (e) {
        console.error("Error saving theme:", e);
      }
    }
  }, [theme, isLoaded]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const setDark = useCallback(() => setTheme("dark"), []);
  const setLight = useCallback(() => setTheme("light"), []);

  return {
    theme,
    toggleTheme,
    setDark,
    setLight,
    isDark: theme === "dark",
    isLight: theme === "light",
    isLoaded,
  };
}

