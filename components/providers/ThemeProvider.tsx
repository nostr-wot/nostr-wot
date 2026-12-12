"use client";

import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useState, useSyncExternalStore } from "react";

import { useIsClient, useMediaQuery } from "@/hooks/useBrowserState";

type Theme = "system" | "light" | "dark";

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: "light" | "dark";
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

const readServerPreference = () => null;

function readPreference(): Theme | null {
  try {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
    if (savedTheme === "system" && localStorage.getItem("theme-manual") === "true") return savedTheme;
  } catch {}
  return null;
}

function subscribeToPreference(notify: () => void) {
  window.addEventListener("storage", notify);
  return () => window.removeEventListener("storage", notify);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreference] = useState<Theme | null>(null);
  const saved = useSyncExternalStore(subscribeToPreference, readPreference, readServerPreference);
  const pathname = usePathname();
  const theme: Theme = preference ?? saved ?? (/(^|\/)labs(\/|$)/.test(pathname) ? "dark" : "system");
  const mounted = useIsClient();
  const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
  const resolvedTheme = mounted && (theme === "dark" || (theme === "system" && prefersDark))
    ? "dark"
    : "light";

  const setTheme = (value: Theme) => {
    setPreference(value);
    try { localStorage.setItem("theme", value); localStorage.setItem("theme-manual", "true"); } catch {}
  };

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(resolvedTheme);
  }, [resolvedTheme, mounted]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
