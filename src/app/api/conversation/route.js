import { NextResponse } from "next/server";
import { withAiLimit } from "@/lib/aiLimit";
import { currentUser, noUserResponse } from "@/lib/user";
import { converse } from "@/lib/ai";
import { db, recordActivity } from "@/lib/db";
import { requestLang } from "@/lib/requestLang";

export async function POST(req) {
  try {
    const user = await currentUser();
    if (!user) return noUserResponse();
    const { mode, history, message } = await req.json();
    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Nachricht darf nicht leer sein." }, { status: 400 });
    }

    const lang = requestLang();
    const result = await withAiLimit(user.id, () =>
      converse({ mode: mode || "conversation", history: history || [], message: message.trim(), lang })
    );

    const client = db();

    await client.execute({
      sql: "INSERT INTO conversation_log (user_id, mode, role, content) VALUES (?, ?, 'user', ?)",
      args: [user.id, mode || "conversation", message.trim()],
    });
    await client.execute({
      sql: "INSERT INTO conversation_log (user_id, mode, role, content) VALUES (?, ?, 'assistant', ?)",
      args: [user.id, mode || "conversation", result.reply_de],
    });

    for (const c of result.corrections || []) {
      const existing = await client.execute({
        sql: "SELECT id, occurrence_count FROM mistakes WHERE user_id = ? AND category = ? AND example_wrong = ?",
        args: [user.id, c.category, c.wrong],
      });
      if (existing.rows.length > 0) {
        await client.execute({
          // Refresh the explanation too, so it is in the language the learner uses now.
          sql: `UPDATE mistakes SET occurrence_count = occurrence_count + 1, last_seen_at = datetime('now'),
                description_de = ?, description_dari = ?, lang = ? WHERE id = ?`,
          args: [c.explanation_de, c.explanation_native, lang, existing.rows[0].id],
        });
      } else {
        await client.execute({
          sql: `INSERT INTO mistakes (user_id, category, description_de, description_dari, example_wrong, example_correct, lang)
                VALUES (?, ?, ?, ?, ?, ?, ?)`,
          args: [user.id, c.category, c.explanation_de, c.explanation_native, c.wrong, c.correct, lang],
        });
      }
    }

    await recordActivity(user.id);

    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: err.message || "Fehler im Gespräch." }, { status: err.httpStatus || 500 });
  }
}
