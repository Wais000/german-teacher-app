import { NextResponse } from "next/server";
import { generatePracticeQuestions } from "@/lib/ai";
import { requestLang } from "@/lib/requestLang";

export async function POST(req) {
  try {
    const { category, sampleQuestion } = await req.json();
    const questions = await generatePracticeQuestions(category, sampleQuestion || "", requestLang());
    return NextResponse.json({ questions });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Konnte keine Übungsfragen generieren." }, { status: 500 });
  }
}
