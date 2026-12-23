import { createClient } from "@libsql/client";

// Why libSQL instead of better-sqlite3:
// Vercel (and most free serverless hosts) run your API routes as short-lived,
// stateless functions with a READ-ONLY filesystem. A local .sqlite FILE cannot
// persist between requests there. libSQL (Turso) speaks the SQLite dialect
// over HTTP, so the exact same schema/queries work, but the data actually
// survives between requests. Locally (no TURSO_DATABASE_URL set) it falls
// back to a real file on disk, so `npm run dev` needs zero setup.

let _client;

export function db() {
  if (_client) return _client;

  const url = process.env.TURSO_DATABASE_URL || "file:./local.db";
  const authToken = process.env.TURSO_AUTH_TOKEN || undefined;

  _client = createClient({ url, authToken });
  return _client;
}

// The *_dari columns hold the learner's-language text. The name dates from when
// the app was Persian-only and is kept so existing databases still work; the
// `lang` column says which language a row is in (older rows are all 'fa').
const SCHEMA = `
CREATE TABLE IF NOT EXISTS grammar_topics (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  title_de TEXT NOT NULL,
  title_dari TEXT NOT NULL,
  category TEXT NOT NULL,
  cefr_level TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT UNIQUE NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS topic_progress (
  user_id INTEGER NOT NULL,
  slug TEXT NOT NULL,
  mastery_score INTEGER NOT NULL DEFAULT 0,
  attempts INTEGER NOT NULL DEFAULT 0,
  correct INTEGER NOT NULL DEFAULT 0,
  last_reviewed_at TEXT,
  PRIMARY KEY (user_id, slug)
);

CREATE TABLE IF NOT EXISTS vocabulary (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL DEFAULT 1,
  word TEXT NOT NULL,
  article TEXT,
  plural TEXT,
  dari_meaning TEXT NOT NULL,
  english_meaning TEXT,
  example_de TEXT,
  example_dari TEXT,
  collocations TEXT,
  level TEXT NOT NULL DEFAULT 'B1',
  lang TEXT NOT NULL DEFAULT 'fa',
  ease_factor REAL NOT NULL DEFAULT 2.5,
  interval_days INTEGER NOT NULL DEFAULT 0,
  repetitions INTEGER NOT NULL DEFAULT 0,
  due_at TEXT NOT NULL DEFAULT (datetime('now')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS mistakes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL DEFAULT 1,
  category TEXT NOT NULL,
  description_de TEXT NOT NULL,
  description_dari TEXT NOT NULL,
  example_wrong TEXT,
  example_correct TEXT,
  lang TEXT NOT NULL DEFAULT 'fa',
  occurrence_count INTEGER NOT NULL DEFAULT 1,
  first_seen_at TEXT NOT NULL DEFAULT (datetime('now')),
  last_seen_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS diagnostic_results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL DEFAULT 1,
  category TEXT NOT NULL,
  score REAL NOT NULL,
  max_score REAL NOT NULL,
  taken_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS roadmap_phases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL DEFAULT 1,
  phase_number INTEGER NOT NULL,
  title TEXT NOT NULL,
  focus_areas TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'locked',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS progress_snapshots (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  snapshot_date TEXT NOT NULL DEFAULT (date('now')),
  vocab_due INTEGER NOT NULL DEFAULT 0,
  vocab_learned INTEGER NOT NULL DEFAULT 0,
  streak_count INTEGER NOT NULL DEFAULT 0,
  UNIQUE(snapshot_date)
);

CREATE TABLE IF NOT EXISTS ai_usage (
  user_id INTEGER NOT NULL,
  usage_date TEXT NOT NULL,
  requests INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, usage_date)
);

CREATE TABLE IF NOT EXISTS user_activity (
  user_id INTEGER NOT NULL,
  activity_date TEXT NOT NULL,
  PRIMARY KEY (user_id, activity_date)
);

CREATE TABLE IF NOT EXISTS conversation_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL DEFAULT 1,
  mode TEXT NOT NULL,
  role TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
`;

const SEED_TOPICS = [
  ["nominativ-akkusativ-dativ-genitiv", "Die vier Kasus", "چهار حالت (کیس)", "cases", "B1", 1],
  ["artikel-system", "Artikel: der/die/das im System", "سیستم آرتیکل‌ها", "cases", "B1", 2],
  ["verben-mit-akkusativ-dativ", "Verben + Akkusativ / Dativ", "افعال با آکوزاتیف و داتیف", "verbs", "B1", 3],
  ["praepositionen", "Präpositionen (Wechselpräpositionen)", "حروف اضافه", "prepositions", "B1", 4],
  ["genitiv", "Genitiv", "جنیتیف (حالت ملکی)", "cases", "B2", 5],
  ["adjektivdeklination", "Adjektivdeklination", "صرف صفت", "morphology", "B2", 6],
  ["wortstellung", "Wortstellung: Haupt- und Nebensatz", "ترتیب کلمات", "syntax", "B1", 7],
  ["konjunktiv-2", "Konjunktiv II", "کنژنکتیف دوم (حالت فرضی)", "mood", "B2", 8],
  ["passiv", "Passiv", "مجهول", "voice", "B2", 9],
  ["relativsaetze", "Relativsätze", "جملات موصولی", "syntax", "B2", 10],
  ["verb-praeposition", "Verben mit festen Präpositionen", "افعال با حروف اضافه ثابت", "verbs", "B2", 11],
  ["konnektoren", "Konnektoren (B2)", "حروف ربط", "syntax", "B2", 12],
];

async function hasColumn(client, table, column) {
  const info = await client.execute(`PRAGMA table_info(${table})`);
  return info.rows.some((c) => c.name === column);
}

async function addColumn(client, table, column, definition) {
  if (await hasColumn(client, table, column)) return;
  try {
    await client.execute(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  } catch (err) {
    // A parallel server process may have added it in the meantime.
    if (!/duplicate column/i.test(err.message)) throw err;
  }
}

// Databases from before personal codes hold one shared learner's data. All of it
// goes to user 1, the first profile that gets created. Every step can safely run
// again; mistakes.user_id is added last and marks the upgrade as complete.
async function upgradeOldDatabase(client) {
  await addColumn(client, "vocabulary", "lang", "TEXT NOT NULL DEFAULT 'fa'");
  await addColumn(client, "mistakes", "lang", "TEXT NOT NULL DEFAULT 'fa'");
  if (await hasColumn(client, "mistakes", "user_id")) return;

  await client.execute(
    "INSERT OR IGNORE INTO user_activity (user_id, activity_date) SELECT 1, activity_date FROM activity_log"
  );
  await client.execute(
    `INSERT OR IGNORE INTO topic_progress (user_id, slug, mastery_score, attempts, correct, last_reviewed_at)
     SELECT 1, slug, mastery_score, attempts, correct, last_reviewed_at FROM grammar_topics WHERE attempts > 0`
  );
  for (const table of ["vocabulary", "diagnostic_results", "roadmap_phases", "conversation_log", "mistakes"]) {
    await addColumn(client, table, "user_id", "INTEGER NOT NULL DEFAULT 1");
  }
}

// Runs once per server process, however many requests arrive together.
let schemaReady;
export function ensureSchema() {
  schemaReady ??= createSchema().catch((err) => {
    schemaReady = null;
    throw err;
  });
  return schemaReady;
}

async function createSchema() {
  const client = db();
  const statements = SCHEMA.split(";").map((s) => s.trim()).filter(Boolean);
  for (const stmt of statements) {
    await client.execute(stmt + ";");
  }

  await upgradeOldDatabase(client);

  const existing = await client.execute("SELECT COUNT(*) as c FROM grammar_topics");
  const count = Number(existing.rows[0]?.c ?? 0);
  if (count === 0) {
    for (const [slug, title_de, title_dari, category, cefr_level, sort_order] of SEED_TOPICS) {
      await client.execute({
        sql: `INSERT INTO grammar_topics (slug, title_de, title_dari, category, cefr_level, sort_order) VALUES (?, ?, ?, ?, ?, ?)`,
        args: [slug, title_de, title_dari, category, cefr_level, sort_order],
      });
    }
  }
}

// Records "the learner did something today" so we can compute a simple,
// honest streak (consecutive calendar days with at least one activity).
export async function recordActivity(userId) {
  const client = db();
  await client.execute({
    sql: "INSERT INTO user_activity (user_id, activity_date) VALUES (?, date('now')) ON CONFLICT DO NOTHING",
    args: [userId],
  });
}

export async function computeStreak(userId) {
  const client = db();
  const result = await client.execute({
    sql: "SELECT activity_date FROM user_activity WHERE user_id = ? ORDER BY activity_date DESC LIMIT 400",
    args: [userId],
  });
  const dates = new Set(result.rows.map((r) => r.activity_date));
  let streak = 0;
  let cursor = new Date();
  for (;;) {
    const iso = cursor.toISOString().slice(0, 10);
    if (dates.has(iso)) {
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}
