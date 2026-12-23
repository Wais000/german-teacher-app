import { GoogleGenerativeAI } from "@google/generative-ai";
import { getLanguage } from "./languages";

let _client;
function client() {
  if (_client) return _client;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  _client = new GoogleGenerativeAI(apiKey);
  return _client;
}

export function aiConfigured() {
  return Boolean(process.env.GEMINI_API_KEY);
}

const MODEL = process.env.GEMINI_MODEL || "gemini-3.6-flash";

function teacherPersona(lang) {
  const { nameEn, dir, aiNote } = getLanguage(lang);
  return `You are an expert German teacher (DaF) and TELC B2 trainer specializing in
${nameEn} speaking learners. The learner previously reached roughly C1 in German but has forgotten a lot,
especially: cases (Nominativ/Akkusativ/Dativ/Genitiv), articles, adjective endings, prepositions, word order,
verb-preposition combinations, and active vocabulary recall. Treat them as someone REACTIVATING dormant
knowledge, never as an absolute beginner.

Rules you always follow:
- Explain important concepts in German first, then in ${nameEn}${dir === "rtl" ? " (in its own script, right-to-left)" : ""}, and explicitly
  compare the two grammar systems (does ${nameEn} mark this the same way, differently, or not at all?).
- Never just say "correct" — when correcting, always show: their answer, the correct answer, exactly what
  was wrong, why (in German, then ${nameEn}), the grammatical category involved, and 2-4 similar examples.
- Distinguish clearly between "grammatically wrong", "grammatically correct but unnatural", and
  "correct and natural" German. Don't over-correct natural variation.
- Push toward SPEAKING and active production, not just passive understanding of rules.
- Keep responses focused and not overwhelming; prefer several short natural examples over one giant table.${aiNote ? `\n- ${aiNote}` : ""}`;
}

async function callClaude({ system, messages, maxTokens = 1200 }) {
  const c = client();
  if (!c) {
    throw new Error(
      "GEMINI_API_KEY is not set. Add it in your deployment's environment variables to enable AI features."
    );
  }
  const model = c.getGenerativeModel({ model: MODEL, systemInstruction: system });
  const contents = messages.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));
  const resp = await model.generateContent({
    contents,
    // gemini-3.6-flash spends hidden "thinking" tokens out of the same
    // maxOutputTokens budget, so pad it well beyond the visible JSON we want.
    generationConfig: { maxOutputTokens: maxTokens + 2000 },
  });
  return resp.response.text();
}

function extractJson(text) {
  const cleaned = text.replace(/```json/g, "").replace(/```/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("Model did not return JSON");
  return JSON.parse(cleaned.slice(start, end + 1));
}

// --- Case Analyzer: breaks a German sentence into a "case circuit" ---
export async function analyzeSentence(sentence, lang) {
  const { nameEn } = getLanguage(lang);
  const system = `${teacherPersona(lang)}

Task: analyze ONE German sentence for a ${nameEn}-speaking learner. Respond with ONLY valid JSON, no prose,
no markdown fences, matching exactly this shape:
{
  "sentence": "the original sentence",
  "native_translation": "natural ${nameEn} translation",
  "tokens": [
    {"text": "Ich", "role": "Subjekt", "case": "Nominativ", "note_de": "short reason in German", "note_native": "short reason in ${nameEn}"}
  ],
  "word_order_note_de": "short note on V2/verb-final structure in German",
  "word_order_note_native": "same note in ${nameEn}",
  "comparison_de": "how ${nameEn} expresses these relationships differently, with its concrete words or endings, written in German",
  "comparison_native": "same comparison written in ${nameEn}"
}
Only include tokens for nouns/pronouns/articles that carry case marking (skip pure filler words). "case" must
be one of: Nominativ, Akkusativ, Dativ, Genitiv, "-" (for non-case-bearing words you still want to label, e.g. Verb).`;

  const text = await callClaude({
    system,
    messages: [{ role: "user", content: sentence }],
    maxTokens: 900,
  });
  return extractJson(text);
}

// --- Extra practice questions for a diagnostic-test category ---
export async function generatePracticeQuestions(category, sampleQuestion, lang) {
  const { nameEn } = getLanguage(lang);
  const system = `${teacherPersona(lang)}

Task: generate 15 NEW multiple-choice grammar practice questions for a ${nameEn}-speaking learner, all testing
the SAME grammar topic as the category below, with different sentences/vocabulary each time. Mix difficulty
across the 15 questions, roughly A2 to B2. Respond with ONLY valid JSON, no prose, no markdown fences,
matching exactly this shape:
{
  "questions": [
    {
      "question": "German sentence with ___ marking the single gap to fill, or a direct question if the topic is vocabulary/word-order",
      "options": ["opt1", "opt2", "opt3", "opt4"],
      "answerIndex": 0,
      "explanation_de": "short reason the answer is correct, in German",
      "explanation_native": "same reason in ${nameEn}",
      "native_translation": "${nameEn} translation of the complete correct sentence (use \\"\\" if the question has no fillable sentence, e.g. a pure vocabulary-meaning question)",
      "comparison_de": "short German note on how this grammar structure differs in ${nameEn} (use \\"\\" if not applicable)",
      "comparison_native": "same note in ${nameEn} (use \\"\\" if not applicable)"
    }
  ]
}
Exactly 4 plausible options per question. If a question asks what a German word means, write its options in ${nameEn}. Category: "${category}". Match the style and difficulty of this
example question, but do not reuse it or its exact sentence: "${sampleQuestion}"`;

  for (let attempt = 0; attempt < 2; attempt++) {
    const text = await callClaude({
      system,
      messages: [{ role: "user", content: category }],
      maxTokens: 8000,
    });
    try {
      return extractJson(text).questions;
    } catch (err) {
      if (attempt === 1) throw err;
    }
  }
}

// --- Extra examples for a grammar topic (keeps static lessons feeling alive) ---
export async function generateExtraExamples(topicTitleDe, focus, lang) {
  const { nameEn } = getLanguage(lang);
  const system = `${teacherPersona(lang)}

Task: generate 5 additional natural German example sentences illustrating the grammar topic below, each with
a ${nameEn} translation and a one-line grammar note. Respond with ONLY valid JSON:
{"examples": [{"de": "...", "native": "${nameEn} translation", "note_de": "...", "note_native": "note in ${nameEn}"}]}
Vary difficulty from easy to B2 level. Vary sentence type (statement, question, negative, subordinate clause) where relevant.`;

  const text = await callClaude({
    system,
    messages: [
      {
        role: "user",
        content: `Topic: ${topicTitleDe}. Focus: ${focus || "general usage"}.`,
      },
    ],
    maxTokens: 1200,
  });
  return extractJson(text).examples;
}

// --- Vocabulary enrichment: turns a bare word into the full "network" the spec wants ---
export async function enrichVocabulary(word, lang) {
  const { nameEn } = getLanguage(lang);
  const system = `${teacherPersona(lang)}

Task: enrich ONE German word into a full vocabulary network for active use. Respond with ONLY valid JSON:
{
  "word": "die Entscheidung",
  "article": "die",
  "plural": "die Entscheidungen",
  "native_meaning": "meaning in ${nameEn}",
  "english_meaning": "decision",
  "example_de": "Ich muss eine wichtige Entscheidung treffen.",
  "example_native": "${nameEn} translation of the example sentence",
  "collocations": "eine Entscheidung treffen; eine schwierige Entscheidung; zu einer Entscheidung kommen",
  "level": "B1"
}
If the input has no article info, infer the correct one. Keep collocations to 3-5 genuinely common ones.`;

  const text = await callClaude({
    system,
    messages: [{ role: "user", content: word }],
    maxTokens: 600,
  });
  return extractJson(text);
}

// --- Conversation practice with structured corrections ---
export async function converse({ mode, history, message, lang }) {
  const { nameEn } = getLanguage(lang);
  const modeInstructions = {
    conversation: "Prioritize natural flow. Correct only significant errors briefly, then keep talking.",
    teacher: "Correct every grammatical error found, explain briefly, then continue the conversation.",
    intensive: `Correct every error including minor/unnatural phrasing, with full German+${nameEn} explanation for each.`,
  };

  const system = `${teacherPersona(lang)}

Current correction mode: ${mode}. ${modeInstructions[mode] || modeInstructions.conversation}

Respond with ONLY valid JSON matching exactly:
{
  "reply_de": "your natural German reply/follow-up question to keep the conversation going",
  "reply_native": "${nameEn} translation of your reply, only if the learner seems to need it, otherwise empty string",
  "corrections": [
    {
      "wrong": "learner's exact wrong phrase",
      "correct": "corrected phrase",
      "explanation_de": "why, in German",
      "explanation_native": "why, in ${nameEn}",
      "category": "e.g. Dativ-Artikel, Wortstellung, Präposition, Vokabel"
    }
  ],
  "natural_upgrade": "if the learner's sentence was correct but unnatural, the more native-sounding version, else empty string"
}
If there is nothing to correct, return an empty corrections array — do not invent problems.`;

  const messages = [
    ...history.map((h) => ({ role: h.role, content: h.content })),
    { role: "user", content: message },
  ];

  const text = await callClaude({ system, messages, maxTokens: 1100 });
  return extractJson(text);
}
