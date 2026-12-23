// The languages German can be explained in. To add one: add it here and
// create the matching file in ./content/ (and register it in content/index.js).
export const LANGUAGES = [
  { code: "en", name: "English", nameDe: "Englisch", nameEn: "English", dir: "ltr" },
  { code: "fr", name: "Français", nameDe: "Französisch", nameEn: "French", dir: "ltr" },
  { code: "es", name: "Español", nameDe: "Spanisch", nameEn: "Spanish", dir: "ltr" },
  { code: "ru", name: "Русский", nameDe: "Russisch", nameEn: "Russian", dir: "ltr" },
  { code: "fa", name: "فارسی (Farsi)", nameDe: "Farsi", nameEn: "Farsi", dir: "rtl",
    aiNote: "Farsi means standard Iranian Persian. Use everyday Iranian vocabulary (ماشین, مدرسه, اتوبوس). Always call the language \"Farsi\" in German and \"فارسی\" in Farsi, never \"Dari\" or \"دری\", even if earlier messages do." },
  { code: "ar", name: "العربية", nameDe: "Arabisch", nameEn: "Arabic", dir: "rtl" },
  { code: "tr", name: "Türkçe", nameDe: "Türkisch", nameEn: "Turkish", dir: "ltr" },
];

export const LANG_COOKIE = "learner_lang";

// Preselected on the landing page and used when no language is saved yet.
export const DEFAULT_LANG = "en";

export function getLanguage(code) {
  return LANGUAGES.find((l) => l.code === code) || null;
}
