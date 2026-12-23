import { NextResponse } from "next/server";
import { currentUser, noUserResponse } from "@/lib/user";
import { db, recordActivity } from "@/lib/db";

// Always read live data; without this Next.js would freeze the GET response at build time.
export const dynamic = "force-dynamic";

const PHASE_TEMPLATE = [
  { number: 1, title: "B1-Grammatik reaktivieren" },
  { number: 2, title: "Kasus-Automatisierung" },
  { number: 3, title: "B1 → B2 Grammatik" },
  { number: 4, title: "B2 Wortschatz & Kollokationen" },
  { number: 5, title: "B2 Sprechen" },
  { number: 6, title: "TELC B2 Fertigkeiten" },
  { number: 7, title: "B2 → C1 Reaktivierung" },
];

export async function GET() {
  const user = await currentUser();
  if (!user) return noUserResponse();
  const client = db();
  const roadmap = await client.execute({
    sql: "SELECT * FROM roadmap_phases WHERE user_id = ? ORDER BY phase_number ASC",
    args: [user.id],
  });
  const results = await client.execute({
    sql: "SELECT category, score, max_score, taken_at FROM diagnostic_results WHERE user_id = ? ORDER BY taken_at DESC LIMIT 30",
    args: [user.id],
  });
  return NextResponse.json({ roadmap: roadmap.rows, results: results.rows });
}

export async function POST(req) {
  const user = await currentUser();
  if (!user) return noUserResponse();
  const { categoryScores } = await req.json(); // [{category, score, maxScore}]
  const client = db();

  for (const c of categoryScores) {
    await client.execute({
      sql: "INSERT INTO diagnostic_results (user_id, category, score, max_score) VALUES (?, ?, ?, ?)",
      args: [user.id, c.category, c.score, c.maxScore],
    });
  }

  // Rank categories by weakness (lowest % first) to decide the roadmap focus order.
  const ranked = [...categoryScores].sort((a, b) => a.score / a.maxScore - b.score / b.maxScore);
  const weakest = ranked.slice(0, 3).map((c) => c.category);
  const strongest = ranked.slice(-2).map((c) => c.category);

  await client.execute({ sql: "DELETE FROM roadmap_phases WHERE user_id = ?", args: [user.id] });
  for (const phase of PHASE_TEMPLATE) {
    let focus = "";
    if (phase.number === 1) focus = weakest.join(", ") || "Grundlagen wiederholen";
    else if (phase.number === 2) focus = "Nominativ/Akkusativ/Dativ/Genitiv in Produktion";
    else if (phase.number === 3) focus = "Konjunktiv II, Passiv, Relativsätze, Genitiv";
    else if (phase.number === 4) focus = "aktiver Wortschatz, Kollokationen";
    else if (phase.number === 5) focus = "freies Sprechen, Alltag & Beruf";
    else if (phase.number === 6) focus = "Lesen, Hören, Schreiben, Sprechen (TELC)";
    else focus = `Vertiefung: ${strongest.join(", ") || "alle Bereiche"}`;

    await client.execute({
      sql: "INSERT INTO roadmap_phases (user_id, phase_number, title, focus_areas, status) VALUES (?, ?, ?, ?, ?)",
      args: [user.id, phase.number, phase.title, focus, phase.number === 1 ? "active" : "locked"],
    });
  }

  await recordActivity(user.id);

  const roadmap = await client.execute({
    sql: "SELECT * FROM roadmap_phases WHERE user_id = ? ORDER BY phase_number ASC",
    args: [user.id],
  });
  return NextResponse.json({ weakest, strongest, roadmap: roadmap.rows });
}
