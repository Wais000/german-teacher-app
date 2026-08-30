import { NextResponse } from "next/server";
import { db, ensureSchema } from "@/lib/db";

export async function GET() {
  await ensureSchema();
  const result = await db().execute(
    "SELECT * FROM mistakes ORDER BY occurrence_count DESC, last_seen_at DESC"
  );
  return NextResponse.json({ mistakes: result.rows });
}
