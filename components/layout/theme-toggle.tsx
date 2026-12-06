"use client";

import { Moon, Sun } from "lucide-react";
import { useLayoutEffect, useSyncExternalStore } from "react";

import type { Locale } from "@/lib/i18n";
import { portfolioThemeKey } from "@/lib/portfolio-theme";

const themeChangeEvent = "estrato-theme-change";

function subscribe(onChange: () => void) {
  window.addEventListener(themeChangeEvent, onChange);
  return () => window.removeEventListener(themeChangeEvent, onChange);
}

function isDark() {
  return document.documentElement.dataset.theme === "dark";
}

function getServerSnapshot() {
  return false;
}

export function ThemeToggle({ locale }: { locale: Locale }) {
  const dark = useSyncExternalStore(subscribe, isDark, getServerSnapshot);
  const label = locale === "es" ? "Modo oscuro" : "Dark mode";

  useLayoutEffect(() => {
    // A client-side language switch can replace the root without running its inline script.
    const root = document.documentElement;
    if (root.dataset.theme) return;

    try {
      if (localStorage.getItem(portfolioThemeKey) === "dark") {
        root.dataset.theme = "dark";
        window.dispatchEvent(new Event(themeChangeEvent));
      }
    } catch {
      // Storage can be disabled.
    }
  }, [locale]);

  function toggleTheme() {
    const root = document.documentElement;
    const theme = isDark() ? "light" : "dark";
    root.dataset.theme = theme;
    try {
      localStorage.setItem(portfolioThemeKey, theme);
    } catch {
      // The toggle still works when storage is disabled.
    }
    window.dispatchEvent(new Event(themeChangeEvent));
  }

  return (
    <button
      aria-label={label}
      aria-pressed={dark}
      className="estrato-theme-toggle"
      onClick={toggleTheme}
      title={label}
      type="button"
    >
      <Moon aria-hidden="true" className="estrato-theme-moon" size={18} />
      <Sun aria-hidden="true" className="estrato-theme-sun" size={18} />
    </button>
  );
}
