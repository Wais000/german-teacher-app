import { NextResponse } from "next/server";
import { currentUser, noUserResponse } from "@/lib/user";
import { db, recordActivity } from "@/lib/db";

export async function POST(req, { params }) {
  const user = await currentUser();
  if (!user) return noUserResponse();
  const { correct } = await req.json();

  const client = db();
  const existing = await client.execute({
    sql: `SELECT COALESCE(p.attempts, 0) AS attempts, COALESCE(p.correct, 0) AS correct
          FROM grammar_topics t LEFT JOIN topic_progress p ON p.slug = t.slug AND p.user_id = ?
          WHERE t.slug = ?`,
    args: [user.id, params.slug],
  });
  if (existing.rows.length === 0) {
    return NextResponse.json({ error: "Topic not found" }, { status: 404 });
  }

  const attempts = Number(existing.rows[0].attempts) + 1;
  const correctCount = Number(existing.rows[0].correct) + (correct ? 1 : 0);
  const mastery = Math.round((correctCount / attempts) * 100);

  await client.execute({
    sql: `INSERT INTO topic_progress (user_id, slug, attempts, correct, mastery_score, last_reviewed_at)
          VALUES (?, ?, ?, ?, ?, datetime('now'))
          ON CONFLICT(user_id, slug) DO UPDATE SET attempts = excluded.attempts, correct = excluded.correct,
            mastery_score = excluded.mastery_score, last_reviewed_at = excluded.last_reviewed_at`,
    args: [user.id, params.slug, attempts, correctCount, mastery],
  });

  await recordActivity(user.id);

  return NextResponse.json({ attempts, correct: correctCount, mastery_score: mastery });
}
