"use client";
import { useEffect, useState } from "react";
import CaseCircuit from "@/components/CaseCircuit";
import Native from "@/components/Native";
import { useLanguage } from "@/components/LanguageProvider";

const SUGGESTIONS = [
  "Ich gebe meinem Bruder das Geschenk.",
  "Wegen des schlechten Wetters bleiben wir zu Hause.",
  "Der Mann, dem ich geholfen habe, ist mein Nachbar.",
  "Ich freue mich auf das Wochenende.",
];

export default function AnalyzePage() {
  const { lang, content } = useLanguage();
  const [sentence, setSentence] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  // An analysis is written in one language, so drop it when the learner switches.
  useEffect(() => setData(null), [lang]);

  async function analyze(text) {
    const s = text ?? sentence;
    if (!s.trim()) return;
    setSentence(s);
    setLoading(true);
    setError("");
    setData(null);
    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sentence: s }),
      }).then((r) => r.json());
      if (res.error) setError(res.error);
      else setData(res);
    } catch {
      setError("Verbindung fehlgeschlagen.");
    }
    setLoading(false);
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl font-semibold mb-1">Satz-Analyse</h1>
      <Native className="text-sm text-ink-950/40 mb-6">{content.ui.analyzeIntro}</Native>

      <div className="flex flex-col sm:flex-row gap-2.5 mb-4">
        <input
          value={sentence}
          onChange={(e) => setSentence(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && analyze()}
          placeholder="z.B. Ich gebe dem Mann das Buch."
          className="flex-1 rounded-xl border border-ink-950/[0.1] bg-paper-card px-4 py-3 text-sm focus:border-ember-400 outline-none"
        />
        <button
          onClick={() => analyze()}
          disabled={loading || !sentence.trim()}
          className="rounded-xl bg-ink-950 text-paper px-5 py-3 text-sm font-medium disabled:opacity-30 hover:bg-ember-600 transition-colors shrink-0"
        >
          {loading ? "Analysiere…" : "Analysieren"}
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => analyze(s)}
            className="text-xs px-3 py-1.5 rounded-full bg-ink-950/[0.05] text-ink-950/60 hover:bg-ink-950/[0.08] transition-colors"
          >
            {s}
          </button>
        ))}
      </div>

      {error && (
        <div dir="auto" className="rounded-xl bg-signal-dat/10 border border-signal-dat/25 p-4 text-sm text-signal-dat mb-6">
          {error}
        </div>
      )}

      {data && <CaseCircuit data={data} />}

      {!data && !error && !loading && (
        <div className="text-center py-16 text-ink-950/30">
          <div className="text-3xl mb-2">⚡</div>
          <p className="text-sm">Gib oben einen Satz ein oder wähle ein Beispiel.</p>
        </div>
      )}
    </div>
  );
}
