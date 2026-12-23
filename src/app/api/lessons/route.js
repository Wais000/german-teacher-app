import { NextResponse } from "next/server";
import { currentUser, noUserResponse } from "@/lib/user";
import { db } from "@/lib/db";

// Always read live data; without this Next.js would freeze the GET response at build time.
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await currentUser();
  if (!user) return noUserResponse();
  const result = await db().execute({
    sql: `SELECT t.slug, t.title_de, t.category, t.cefr_level, t.sort_order,
                 COALESCE(p.mastery_score, 0) AS mastery_score, COALESCE(p.attempts, 0) AS attempts
          FROM grammar_topics t LEFT JOIN topic_progress p ON p.slug = t.slug AND p.user_id = ?
          ORDER BY t.sort_order ASC`,
    args: [user.id],
  });
  return NextResponse.json({ topics: result.rows });
}
