"use client";
import { createContext, useContext, useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LANG_COOKIE, getLanguage } from "@/lib/languages";
import Landing from "./Landing";

const LanguageContext = createContext(null);

// { lang, language, content, code, changeLanguage, changing, openLanding }
export function useLanguage() {
  return useContext(LanguageContext);
}

export default function LanguageProvider({ lang, content, code, children }) {
  const router = useRouter();
  const [changing, startTransition] = useTransition();
  // Entering the app at "/" always starts on the landing page. This state lives
  // as long as the tab is not reloaded, so "Übersicht" in the menu still works.
  const pathname = usePathname();
  const [landingOpen, setLandingOpen] = useState(pathname === "/");
  // On entry the landing page is always in English; from the menu it keeps the current language.
  const [openedFromMenu, setOpenedFromMenu] = useState(false);

  // The cookie is the single source of truth: the root layout reads it and
  // sends back the matching content, API routes read it for AI answers.
  function changeLanguage(code) {
    document.cookie = `${LANG_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => {
      router.refresh();
      setLandingOpen(false);
    });
  }

  function openLanding() {
    setOpenedFromMenu(true);
    setLandingOpen(true);
  }

  // Also shown on any page if no language or profile is saved yet, or when opened from the menu.
  if (!lang || !code || landingOpen) {
    return <Landing initialLang={openedFromMenu ? lang : null} code={code} onStart={changeLanguage} starting={changing} />;
  }

  return (
    <LanguageContext.Provider value={{ lang, language: getLanguage(lang), content, code, changeLanguage, changing, openLanding }}>
      {children}
    </LanguageContext.Provider>
  );
}
