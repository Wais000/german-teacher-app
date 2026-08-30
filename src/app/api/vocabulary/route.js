import { NextResponse } from "next/server";
import { db, ensureSchema, recordActivity } from "@/lib/db";
import { enrichVocabulary } from "@/lib/ai";

export async function GET() {
  await ensureSchema();
  const result = await db().execute("SELECT * FROM vocabulary ORDER BY due_at ASC, created_at DESC");
  return NextResponse.json({ vocabulary: result.rows });
}

export async function POST(req) {
  await ensureSchema();
  const body = await req.json();
  const client = db();

  let entry;
  if (body.mode === "ai") {
    if (!body.word || !body.word.trim()) {
      return NextResponse.json({ error: "Bitte gib ein Wort ein." }, { status: 400 });
    }
    try {
      entry = await enrichVocabulary(body.word.trim());
    } catch (err) {
      return NextResponse.json({ error: err.message }, { status: 500 });
    }
  } else {
    if (!body.word || !body.dari_meaning) {
      return NextResponse.json({ error: "Wort und Dari-Bedeutung sind erforderlich." }, { status: 400 });
    }
    entry = body;
  }

  const result = await client.execute({
    sql: `INSERT INTO vocabulary (word, article, plural, dari_meaning, english_meaning, example_de, example_dari, collocations, level)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    args: [
      entry.word,
      entry.article || null,
      entry.plural || null,
      entry.dari_meaning,
      entry.english_meaning || null,
      entry.example_de || null,
      entry.example_dari || null,
      entry.collocations || null,
      entry.level || "B1",
    ],
  });

  await recordActivity();

  return NextResponse.json({ id: Number(result.lastInsertRowid), entry });
}
