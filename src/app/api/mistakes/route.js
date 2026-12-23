import { NextResponse } from "next/server";
import { currentUser, noUserResponse } from "@/lib/user";
import { db } from "@/lib/db";

// Always read live data; without this Next.js would freeze the GET response at build time.
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await currentUser();
  if (!user) return noUserResponse();
  const result = await db().execute({
    sql: "SELECT * FROM mistakes WHERE user_id = ? ORDER BY occurrence_count DESC, last_seen_at DESC",
    args: [user.id],
  });
  return NextResponse.json({ mistakes: result.rows });
}
