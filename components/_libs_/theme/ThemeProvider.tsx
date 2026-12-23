"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  ThemeProvider as StyledThemeProvider,
  createGlobalStyle,
} from "styled-components";
import { GlobalStyles } from "./GlobalStyles";
import { CHANGE_EVENT, STORAGE_KEY } from "./constants";
import type { ThemeContextValue, ThemeFlag } from "./types";
let inMemoryMode: ThemeFlag = false;

function getSnapshot(): ThemeFlag {
  try {
    const savedMode = window.localStorage.getItem(STORAGE_KEY);
    if (savedMode === "false" || savedMode === "light") {
      inMemoryMode = false;
    } else if (savedMode === "true" || savedMode === "dark") {
      inMemoryMode = true;
    }
  } catch {
    // Keep using the in-memory selection when browser storage is unavailable.
  }
  return inMemoryMode;
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

function setSnapshot(isDark: ThemeFlag) {
  inMemoryMode = isDark;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(isDark));
  } catch {
    // Keep the in-memory selection when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const GlobalThemeStyle = createGlobalStyle`
  :root {
    color-scheme: ${({ theme }) => (theme?.isDark ? "dark" : "light")};
  }
`;

type ThemeProviderProps = {
  children: ReactNode;
  mode?: ThemeFlag;
  onModeChange?: (mode: ThemeFlag) => void;
};

export function ThemeProvider({
  children,
  mode,
  onModeChange,
}: ThemeProviderProps) {
  const storedMode = useSyncExternalStore(
    subscribe,
    getSnapshot,
    (): ThemeFlag => false,
  );
  const isDark = mode ?? storedMode;

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? "dark" : "light";
  }, [isDark]);

  const toggle = useCallback(() => {
    const nextMode = !isDark;
    if (onModeChange) {
      onModeChange(nextMode);
      return;
    }
    setSnapshot(nextMode);
  }, [isDark, onModeChange]);

  return (
    <ThemeContext.Provider value={{ isDark, toggle }}>
      <StyledThemeProvider theme={{ isDark }}>
        <GlobalStyles />
        <GlobalThemeStyle />
        {children}
      </StyledThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useThemeMode() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useThemeMode must be used within ThemeProvider");
  }
  return context;
}
