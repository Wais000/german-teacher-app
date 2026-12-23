"use client";
import { useEffect, useState } from "react";
import Native from "@/components/Native";
import { useLanguage } from "@/components/LanguageProvider";

function AddWordForm({ onAdded }) {
  const { language, content } = useLanguage();
  const [word, setWord] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit() {
    if (!word.trim()) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/vocabulary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode: "ai", word: word.trim() }),
      }).then((r) => r.json());
      if (res.error) setError(res.error);
      else {
        setWord("");
        onAdded();
      }
    } catch {
      setError("Verbindung fehlgeschlagen.");
    }
    setLoading(false);
  }

  return (
    <div className="rounded-2xl border border-ink-950/[0.07] bg-paper-card shadow-card p-5 mb-8">
      <div className="text-[11px] font-mono uppercase tracking-wide text-ink-950/40 mb-3">
        Neues Wort hinzufügen · {content.ui.addWord}
      </div>
      <div className="flex gap-2.5">
        <input
          value={word}
          onChange={(e) => setWord(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="z.B. Entscheidung, vermeiden, gegenüber…"
          className="flex-1 rounded-xl border border-ink-950/[0.1] px-4 py-2.5 text-sm focus:border-ember-400 outline-none"
        />
        <button
          onClick={submit}
          disabled={loading}
          className="rounded-xl bg-ink-950 text-paper px-4 py-2.5 text-sm font-medium disabled:opacity-40 hover:bg-ember-600 transition-colors shrink-0"
        >
          {loading ? "…" : "+ KI-Anreicherung"}
        </button>
      </div>
      <p className="text-xs text-ink-950/35 mt-2">
        Die KI ergänzt automatisch Artikel, Plural, Bedeutung auf {language.nameDe}, Beispielsatz und typische Kollokationen.
      </p>
      {error && <p dir="auto" className="text-xs text-signal-dat mt-2">{error}</p>}
    </div>
  );
}

function ReviewCard({ item, onReview }) {
  const [flipped, setFlipped] = useState(false);
  const collocations = (item.collocations || "").split(";").map((c) => c.trim()).filter(Boolean);

  return (
    <div className="rounded-2xl border border-ink-950/[0.07] bg-paper-card shadow-card p-6 md:p-8 max-w-lg mx-auto animate-rise">
      <div className="text-center mb-6 min-h-[7rem] flex flex-col justify-center">
        <p className="font-display text-2xl font-semibold text-ink-950">
          {item.article ? `${item.article} ` : ""}
          {item.word}
        </p>
        {item.plural && <p className="text-xs text-ink-950/35 mt-1 font-mono">Pl. {item.plural}</p>}

        {!flipped ? (
          <button onClick={() => setFlipped(true)} className="text-ember-600 text-sm font-medium mt-4">
            Antwort zeigen
          </button>
        ) : (
          <div className="mt-4 space-y-3 animate-rise">
            <Native className="text-xl text-ink-950/85">{item.native_meaning}</Native>
            {item.example_de && (
              <div className="pt-3 border-t border-ink-950/[0.07]">
                <p className="text-sm text-ink-950/70">{item.example_de}</p>
                <Native className="text-sm text-ink-950/50">{item.example_native}</Native>
              </div>
            )}
            {collocations.length > 0 && (
              <div className="flex flex-wrap gap-1.5 justify-center pt-1">
                {collocations.map((c, i) => (
                  <span key={i} className="text-xs px-2.5 py-1 rounded-full bg-ink-950/[0.05] text-ink-950/60">
                    {c}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {flipped && (
        <div className="grid grid-cols-4 gap-2">
          <button onClick={() => onReview(0)} className="rounded-lg py-2.5 text-xs font-medium bg-signal-dat/10 text-signal-dat hover:bg-signal-dat/20 transition-colors">Nochmal</button>
          <button onClick={() => onReview(1)} className="rounded-lg py-2.5 text-xs font-medium bg-signal-akk/10 text-signal-akk hover:bg-signal-akk/20 transition-colors">Schwer</button>
          <button onClick={() => onReview(2)} className="rounded-lg py-2.5 text-xs font-medium bg-signal-nom/10 text-signal-nom hover:bg-signal-nom/20 transition-colors">Gut</button>
          <button onClick={() => onReview(3)} className="rounded-lg py-2.5 text-xs font-medium bg-signal-gen/10 text-signal-gen hover:bg-signal-gen/20 transition-colors">Leicht</button>
        </div>
      )}
    </div>
  );
}

export default function VocabularyPage() {
  const { lang, content } = useLanguage();
  const [vocab, setVocab] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reviewIndex, setReviewIndex] = useState(0);

  function load() {
    setLoading(true);
    fetch("/api/vocabulary")
      .then((r) => r.json())
      .then((d) => {
        setVocab(d.vocabulary || []);
        setReviewIndex(0);
        setLoading(false);
      });
  }

  // Meanings are saved per language, so the list follows the chosen language.
  useEffect(load, [lang]);

  const now = Date.now();
  const due = vocab.filter((v) => new Date(v.due_at).getTime() <= now);

  async function handleReview(grade) {
    const item = due[reviewIndex];
    await fetch(`/api/vocabulary/${item.id}/review`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ grade }),
    });
    if (reviewIndex + 1 < due.length) setReviewIndex((i) => i + 1);
    else load();
  }

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl font-semibold mb-1">Wortschatz</h1>
      <Native className="text-sm text-ink-950/40 mb-6">{content.ui.vocabularyIntro}</Native>

      <AddWordForm onAdded={load} />

      {!loading && due.length > 0 && (
        <div className="mb-10">
          <div className="text-[11px] font-mono uppercase tracking-wide text-ember-600 mb-3">
            Heute fällig · {due.length} {due.length === 1 ? "Wort" : "Wörter"}
          </div>
          <ReviewCard item={due[reviewIndex]} onReview={handleReview} />
        </div>
      )}

      {!loading && due.length === 0 && vocab.length > 0 && (
        <div className="text-center py-8 text-ink-950/40 text-sm mb-10">
          Alles wiederholt für heute. Komm morgen wieder. ✓
        </div>
      )}

      <div>
        <div className="text-[11px] font-mono uppercase tracking-wide text-ink-950/40 mb-3">
          Alle Wörter ({vocab.length})
        </div>
        <div className="grid sm:grid-cols-2 gap-2.5">
          {vocab.map((v) => (
            <div key={v.id} className="rounded-xl border border-ink-950/[0.07] bg-paper-card p-3.5">
              <p className="font-medium text-sm">{v.article ? `${v.article} ` : ""}{v.word}</p>
              <Native className="text-sm text-ink-950/50">{v.native_meaning}</Native>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
