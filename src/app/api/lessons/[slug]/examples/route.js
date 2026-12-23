import { NextResponse } from "next/server";
import { generateExtraExamples } from "@/lib/ai";
import { LESSON_CONTENT } from "@/lib/lessonContent";
import { requestLang } from "@/lib/requestLang";

export async function POST(req, { params }) {
  try {
    const { titleDe, focus } = await req.json();
    const slug = params.slug;
    const fallbackTitle = LESSON_CONTENT[slug]?.rule_de?.slice(0, 40) || slug;
    const examples = await generateExtraExamples(titleDe || fallbackTitle, focus, requestLang());
    return NextResponse.json({ examples });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Konnte keine Beispiele generieren." }, { status: 500 });
  }
}
