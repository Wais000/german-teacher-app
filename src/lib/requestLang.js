import { cookies } from "next/headers";
import { DEFAULT_LANG, LANG_COOKIE, getLanguage } from "./languages";

// The learner's language for the current API request.
export function requestLang() {
  const code = cookies().get(LANG_COOKIE)?.value;
  return getLanguage(code) ? code : DEFAULT_LANG;
}
