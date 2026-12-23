import { NextResponse } from "next/server";
import { withAiLimit } from "@/lib/aiLimit";
import { currentUser, noUserResponse } from "@/lib/user";
import { generatePracticeQuestions } from "@/lib/ai";
import { requestLang } from "@/lib/requestLang";

export async function POST(req) {
  try {
    const user = await currentUser();
    if (!user) return noUserResponse();
    const { category, sampleQuestion } = await req.json();
    const questions = await withAiLimit(user.id, () =>
      generatePracticeQuestions(category, sampleQuestion || "", requestLang())
    );
    return NextResponse.json({ questions });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Konnte keine Übungsfragen generieren." }, { status: err.httpStatus || 500 });
  }
}
