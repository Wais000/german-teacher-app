import { NextResponse } from "next/server";
import { analyzeSentence } from "@/lib/ai";
import { ensureSchema, recordActivity } from "@/lib/db";

export async function POST(req) {
  try {
    const { sentence } = await req.json();
    if (!sentence || !sentence.trim()) {
      return NextResponse.json({ error: "Bitte gib einen Satz ein." }, { status: 400 });
    }
    const result = await analyzeSentence(sentence.trim());

    await ensureSchema();
    await recordActivity();

    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: err.message || "Analyse fehlgeschlagen." }, { status: 500 });
  }
}
