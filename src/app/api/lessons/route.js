import { NextResponse } from "next/server";
import { db, ensureSchema } from "@/lib/db";

export async function GET() {
  await ensureSchema();
  const result = await db().execute(
    "SELECT slug, title_de, title_dari, category, cefr_level, sort_order, mastery_score, attempts, correct, last_reviewed_at FROM grammar_topics ORDER BY sort_order ASC"
  );
  return NextResponse.json({ topics: result.rows });
}
