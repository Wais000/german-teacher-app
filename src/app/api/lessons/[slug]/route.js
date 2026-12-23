import { NextResponse } from "next/server";
import { currentUser, noUserResponse } from "@/lib/user";
import { db } from "@/lib/db";

export async function GET(_req, { params }) {
  const user = await currentUser();
  if (!user) return noUserResponse();
  const result = await db().execute({
    sql: `SELECT t.slug, t.title_de, t.category, t.cefr_level,
                 COALESCE(p.mastery_score, 0) AS mastery_score, COALESCE(p.attempts, 0) AS attempts
          FROM grammar_topics t LEFT JOIN topic_progress p ON p.slug = t.slug AND p.user_id = ?
          WHERE t.slug = ?`,
    args: [user.id, params.slug],
  });
  if (result.rows.length === 0) {
    return NextResponse.json({ error: "Topic not found" }, { status: 404 });
  }
  return NextResponse.json({ topic: result.rows[0] });
}
