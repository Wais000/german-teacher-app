import { NextResponse } from "next/server";
import { generateExtraExamples } from "@/lib/ai";
import { LESSON_CONTENT } from "@/lib/lessonContent";

export async function POST(req, { params }) {
  try {
    const { titleDe, titleDari, focus } = await req.json();
    const slug = params.slug;
    const fallbackTitle = LESSON_CONTENT[slug]?.rule_de?.slice(0, 40) || slug;
    const examples = await generateExtraExamples(titleDe || fallbackTitle, titleDari || "", focus);
    return NextResponse.json({ examples });
  } catch (err) {
    return NextResponse.json({ error: err.message || "Konnte keine Beispiele generieren." }, { status: 500 });
  }
}
