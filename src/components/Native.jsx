"use client";
import { getLanguage } from "@/lib/languages";
import { useLanguage } from "./LanguageProvider";

// Text in the learner's own language, with the right direction and font.
// Pass `lang` for text that was created in a language other than the current one.
export default function Native({ as: Tag = "p", lang, className = "", children }) {
  const current = useLanguage();
  const language = getLanguage(lang) || current.language;
  if (!children) return null;
  return (
    <Tag lang={language.code} dir={language.dir} className={`native ${className}`}>
      {children}
    </Tag>
  );
}
