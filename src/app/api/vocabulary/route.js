import { NextResponse } from "next/server";
import { withAiLimit } from "@/lib/aiLimit";
import { currentUser, noUserResponse } from "@/lib/user";
import { db, recordActivity } from "@/lib/db";
import { enrichVocabulary } from "@/lib/ai";
import { requestLang } from "@/lib/requestLang";

// Always read live data; without this Next.js would freeze the GET response at build time.
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await currentUser();
  if (!user) return noUserResponse();
  const result = await db().execute({
    sql: `SELECT *, dari_meaning AS native_meaning, example_dari AS example_native
          FROM vocabulary WHERE user_id = ? AND lang = ? ORDER BY due_at ASC, created_at DESC`,
    args: [user.id, requestLang()],
  });
  return NextResponse.json({ vocabulary: result.rows });
}

export async function POST(req) {
  const user = await currentUser();
  if (!user) return noUserResponse();
  const body = await req.json();
  const client = db();
  const lang = requestLang();

  let entry;
  if (body.mode === "ai") {
    if (!body.word || !body.word.trim()) {
      return NextResponse.json({ error: "Bitte gib ein Wort ein." }, { status: 400 });
    }
    try {
      entry = await withAiLimit(user.id, () => enrichVocabulary(body.word.trim(), lang));
    } catch (err) {
      return NextResponse.json({ error: err.message }, { status: err.httpStatus || 500 });
    }
  } else {
    if (!body.word || !body.native_meaning) {
      return NextResponse.json({ error: "Wort und Bedeutung sind erforderlich." }, { status: 400 });
    }
    entry = body;
  }

  const result = await client.execute({
    sql: `INSERT INTO vocabulary (user_id, word, article, plural, dari_meaning, english_meaning, example_de, example_dari, collocations, level, lang)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      user.id,
      entry.word,
      entry.article || null,
      entry.plural || null,
      entry.native_meaning,
      entry.english_meaning || null,
      entry.example_de || null,
      entry.example_native || null,
      entry.collocations || null,
      entry.level || "B1",
      lang,
    ],
  });

  await recordActivity(user.id);

  return NextResponse.json({ id: Number(result.lastInsertRowid), entry });
}
