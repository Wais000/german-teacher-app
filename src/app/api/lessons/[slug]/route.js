import { NextResponse } from "next/server";
import { db, ensureSchema } from "@/lib/db";

export async function GET(_req, { params }) {
  await ensureSchema();
  const result = await db().execute({
    sql: "SELECT * FROM grammar_topics WHERE slug = ?",
    args: [params.slug],
  });
  if (result.rows.length === 0) {
    return NextResponse.json({ error: "Topic not found" }, { status: 404 });
  }
  return NextResponse.json({ topic: result.rows[0] });
}
