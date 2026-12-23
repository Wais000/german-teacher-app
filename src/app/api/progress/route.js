import { NextResponse } from "next/server";
import { currentUser, noUserResponse } from "@/lib/user";
import { db, computeStreak } from "@/lib/db";
import { requestLang } from "@/lib/requestLang";

// Always read live data; without this Next.js would freeze the GET response at build time.
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await currentUser();
  if (!user) return noUserResponse();
  const client = db();
  const lang = requestLang();

  const topics = await client.execute({
    sql: `SELECT t.slug, t.title_de, t.category,
                 COALESCE(p.mastery_score, 0) AS mastery_score, COALESCE(p.attempts, 0) AS attempts
          FROM grammar_topics t LEFT JOIN topic_progress p ON p.slug = t.slug AND p.user_id = ?
          ORDER BY t.sort_order ASC`,
    args: [user.id],
  });
  const vocabDue = await client.execute({
    sql: "SELECT COUNT(*) as c FROM vocabulary WHERE user_id = ? AND lang = ? AND due_at <= datetime('now')",
    args: [user.id, lang],
  });
  const vocabTotal = await client.execute({
    sql: "SELECT COUNT(*) as c FROM vocabulary WHERE user_id = ? AND lang = ?",
    args: [user.id, lang],
  });
  const vocabLearned = await client.execute({
    sql: "SELECT COUNT(*) as c FROM vocabulary WHERE user_id = ? AND lang = ? AND repetitions >= 2",
    args: [user.id, lang],
  });
  const mistakes = await client.execute({
    sql: "SELECT *, description_dari AS description_native FROM mistakes WHERE user_id = ? ORDER BY occurrence_count DESC, last_seen_at DESC LIMIT 8",
    args: [user.id],
  });
  const roadmap = await client.execute({
    sql: "SELECT * FROM roadmap_phases WHERE user_id = ? ORDER BY phase_number ASC",
    args: [user.id],
  });
  const streak = await computeStreak(user.id);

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
