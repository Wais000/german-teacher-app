import { NextResponse } from "next/server";
import { converse } from "@/lib/ai";
import { db, ensureSchema, recordActivity } from "@/lib/db";

export async function POST(req) {
  try {
    const { mode, history, message } = await req.json();
    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Nachricht darf nicht leer sein." }, { status: 400 });
    }

    const result = await converse({ mode: mode || "conversation", history: history || [], message: message.trim() });

    await ensureSchema();
    const client = db();

    await client.execute({
      sql: "INSERT INTO conversation_log (mode, role, content) VALUES (?, 'user', ?)",
      args: [mode || "conversation", message.trim()],
    });
    await client.execute({
      sql: "INSERT INTO conversation_log (mode, role, content) VALUES (?, 'assistant', ?)",
      args: [mode || "conversation", result.reply_de],
    });

    for (const c of result.corrections || []) {
      const existing = await client.execute({
        sql: "SELECT id, occurrence_count FROM mistakes WHERE category = ? AND example_wrong = ?",
        args: [c.category, c.wrong],
      });
      if (existing.rows.length > 0) {
        await client.execute({
          sql: "UPDATE mistakes SET occurrence_count = occurrence_count + 1, last_seen_at = datetime('now') WHERE id = ?",
          args: [existing.rows[0].id],
        });
      } else {
        await client.execute({
          sql: `INSERT INTO mistakes (category, description_de, description_dari, example_wrong, example_correct)
                VALUES (?, ?, ?, ?, ?)`,
          args: [c.category, c.explanation_de, c.explanation_dari, c.wrong, c.correct],
        });
      }
    }

    await recordActivity();

    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: err.message || "Fehler im Gespräch." }, { status: 500 });
  }
}
