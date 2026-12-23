import { NextResponse } from "next/server";
import { withAiLimit } from "@/lib/aiLimit";
import { currentUser, noUserResponse } from "@/lib/user";
import { analyzeSentence } from "@/lib/ai";
import { recordActivity } from "@/lib/db";
import { requestLang } from "@/lib/requestLang";

export async function POST(req) {
  try {
    const user = await currentUser();
    if (!user) return noUserResponse();
    const { sentence } = await req.json();
    if (!sentence || !sentence.trim()) {
      return NextResponse.json({ error: "Bitte gib einen Satz ein." }, { status: 400 });
    }
    const result = await withAiLimit(user.id, () => analyzeSentence(sentence.trim(), requestLang()));

    await recordActivity(user.id);

    return NextResponse.json(result);
  } catch (err) {
    return NextResponse.json({ error: err.message || "Analyse fehlgeschlagen." }, { status: err.httpStatus || 500 });
  }
}
