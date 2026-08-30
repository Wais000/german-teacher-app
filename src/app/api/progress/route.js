import { NextResponse } from "next/server";
import { db, ensureSchema, computeStreak } from "@/lib/db";

export async function GET() {
  await ensureSchema();
  const client = db();

  const topics = await client.execute(
    "SELECT slug, title_de, title_dari, category, mastery_score, attempts FROM grammar_topics ORDER BY sort_order ASC"
  );
  const vocabDue = await client.execute(
    "SELECT COUNT(*) as c FROM vocabulary WHERE due_at <= datetime('now')"
  );
  const vocabTotal = await client.execute("SELECT COUNT(*) as c FROM vocabulary");
  const vocabLearned = await client.execute("SELECT COUNT(*) as c FROM vocabulary WHERE repetitions >= 2");
  const mistakes = await client.execute(
    "SELECT * FROM mistakes ORDER BY occurrence_count DESC, last_seen_at DESC LIMIT 8"
  );
  const roadmap = await client.execute("SELECT * FROM roadmap_phases ORDER BY phase_number ASC");
  const streak = await computeStreak();

  return NextResponse.json({
    topics: topics.rows,
    vocabDue: Number(vocabDue.rows[0]?.c ?? 0),
    vocabTotal: Number(vocabTotal.rows[0]?.c ?? 0),
    vocabLearned: Number(vocabLearned.rows[0]?.c ?? 0),
    mistakes: mistakes.rows,
    roadmap: roadmap.rows,
    streak,
  });
}
