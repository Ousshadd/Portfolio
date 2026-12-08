"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type Language = "FR" | "EN";

interface LanguageContextType {
  lang: Language;
  activeLang: Language;
  currentLang: "fr" | "en";
  setLang: (lang: Language) => void;
}

const DEFAULT_LANG: Language = "FR";
const STORAGE_KEY = "preferred_lang";

const LanguageContext = createContext<LanguageContextType>({
  lang: DEFAULT_LANG,
  activeLang: DEFAULT_LANG,
  currentLang: "fr",
  setLang: () => {},
});

const listeners = new Set<() => void>();
let clientLangCache: Language | null = null;

function parseLanguage(value: string | null | undefined): Language | null {
  const upper = value?.toUpperCase();
  return upper === "FR" || upper === "EN" ? upper : null;
}

function readUrlLanguage(): Language | null {
  if (typeof window === "undefined") return null;
  try {
    const urlParams = new URLSearchParams(window.location.search);
    return parseLanguage(urlParams.get("lang"));
  } catch {
    return null;
  }
}

function readStoredLanguage(): Language | null {
  if (typeof window === "undefined") return null;
  try {
    return parseLanguage(localStorage.getItem(STORAGE_KEY));
  } catch {
    return null;
  }
}

function getClientSnapshot(): Language {
  if (clientLangCache === null) {
    clientLangCache = readUrlLanguage() ?? readStoredLanguage() ?? DEFAULT_LANG;
  }
  return clientLangCache;
}

function getServerSnapshot(): Language {
  return DEFAULT_LANG;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const handleStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      clientLangCache = parseLanguage(event.newValue) ?? DEFAULT_LANG;
      listener();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  // Persist URL query param override to localStorage on mount
  useEffect(() => {
    const urlLang = readUrlLanguage();
    if (!urlLang) return;
    try {
      localStorage.setItem(STORAGE_KEY, urlLang);
    } catch {
      // localStorage may fail in constrained environments
    }
  }, []);

  const setLang = useCallback((newLang: Language) => {
    clientLangCache = newLang;
    try {
      if (typeof window !== "undefined") {
        localStorage.setItem(STORAGE_KEY, newLang);
      }
    } catch {
      // Ignore storage errors
    }
    listeners.forEach((listener) => listener());
  }, []);

  const value: LanguageContextType = {
    lang,
    activeLang: lang,
    currentLang: lang.toLowerCase() as "fr" | "en",
    setLang,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
