import { NextResponse } from "next/server";
import { db, ensureSchema, recordActivity } from "@/lib/db";

export async function POST(req, { params }) {
  await ensureSchema();
  const { correct } = await req.json();

  const client = db();
  const existing = await client.execute({
    sql: "SELECT attempts, correct FROM grammar_topics WHERE slug = ?",
    args: [params.slug],
  });
  if (existing.rows.length === 0) {
    return NextResponse.json({ error: "Topic not found" }, { status: 404 });
  }

  const attempts = Number(existing.rows[0].attempts) + 1;
  const correctCount = Number(existing.rows[0].correct) + (correct ? 1 : 0);
  const mastery = Math.round((correctCount / attempts) * 100);

  await client.execute({
    sql: "UPDATE grammar_topics SET attempts = ?, correct = ?, mastery_score = ?, last_reviewed_at = datetime('now') WHERE slug = ?",
    args: [attempts, correctCount, mastery, params.slug],
  });

  await recordActivity();

  return NextResponse.json({ attempts, correct: correctCount, mastery_score: mastery });
}
