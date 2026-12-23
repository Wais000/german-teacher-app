import ar from "./ar";
import en from "./en";
import es from "./es";
import fa from "./fa";
import fr from "./fr";
import ru from "./ru";
import tr from "./tr";

// Import this on the server only (root layout, API routes), so the browser downloads
// just the one language the learner picked.
const CONTENT = { ar, en, es, fa, fr, ru, tr };

export function getContent(lang) {
  return CONTENT[lang] || null;
}
