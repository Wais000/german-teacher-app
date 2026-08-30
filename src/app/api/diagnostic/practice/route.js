import { NextResponse } from "next/server";
import { generatePracticeQuestions } from "@/lib/ai";

export async function POST(req) {
  try {
    const { category, sampleQuestion } = await req.json();
    const questions = await generatePracticeQuestions(category, sampleQuestion || "");
    return NextResponse.json({ questions });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Konnte keine Übungsfragen generieren." }, { status: 500 });
  }
}
