import { NextResponse } from "next/server";
import { currentUser, noUserResponse } from "@/lib/user";
import { db, recordActivity } from "@/lib/db";
import { applyReview } from "@/lib/sm2";

export async function POST(req, { params }) {
  const user = await currentUser();
  if (!user) return noUserResponse();
  const { grade } = await req.json(); // 0-3
  const client = db();

  const existing = await client.execute({
    sql: "SELECT ease_factor, interval_days, repetitions FROM vocabulary WHERE id = ? AND user_id = ?",
    args: [params.id, user.id],
  });
  if (existing.rows.length === 0) {
    return NextResponse.json({ error: "Word not found" }, { status: 404 });
  }

  const updated = applyReview(existing.rows[0], Number(grade));

  await client.execute({
    sql: "UPDATE vocabulary SET ease_factor = ?, interval_days = ?, repetitions = ?, due_at = ? WHERE id = ? AND user_id = ?",
    args: [updated.ease_factor, updated.interval_days, updated.repetitions, updated.due_at, params.id, user.id],
  });

  await recordActivity(user.id);

  return NextResponse.json(updated);
}
