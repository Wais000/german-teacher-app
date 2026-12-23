"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { LESSON_CONTENT } from "@/lib/lessonContent";
import Native from "@/components/Native";
import { useLanguage } from "@/components/LanguageProvider";

function ExampleCard({ ex }) {
  return (
    <div className="rounded-xl border border-ink-950/[0.07] bg-paper-card p-4">
      <p className="font-medium text-ink-950 mb-1">{ex.de}</p>
      <Native className="text-ink-950/60 text-sm mb-2">{ex.native}</Native>
      {(ex.note_de || ex.note_native) && (
        <div className="pt-2 border-t border-ink-950/[0.06] grid sm:grid-cols-2 gap-2">
          <p className="text-xs text-ink-950/50">{ex.note_de}</p>
          <Native className="text-xs text-ink-950/40">{ex.note_native}</Native>
        </div>
      )}
    </div>
  );
}

export default function LessonPage() {
  const { slug } = useParams();
  const { lang, language, content: { ui, lessons } } = useLanguage();
  const content = LESSON_CONTENT[slug];
  const native = lessons[slug];
  const [topic, setTopic] = useState(null);
  const [extra, setExtra] = useState([]);
  const [loadingExtra, setLoadingExtra] = useState(false);
  const [extraError, setExtraError] = useState("");
  const [chosen, setChosen] = useState(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    fetch(`/api/lessons/${slug}`)
      .then((r) => r.json())
      .then((d) => setTopic(d.topic))
      .catch(() => {});
  }, [slug]);

  // Generated examples are written in one language, so drop them on a switch.
  useEffect(() => setExtra([]), [slug, lang]);

  async function askForMore() {
    setLoadingExtra(true);
    setExtraError("");
    try {
      const res = await fetch(`/api/lessons/${slug}/examples`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ titleDe: topic?.title_de }),
      }).then((r) => r.json());
      if (res.error) setExtraError(res.error);
      else setExtra((e) => [...e, ...res.examples]);
    } catch (err) {
      setExtraError("Verbindung fehlgeschlagen.");
    }
    setLoadingExtra(false);
  }

  async function submitAnswer() {
    setChecked(true);
    const correct = chosen === content.exercise.answerIndex;
    await fetch(`/api/lessons/${slug}/attempt`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ correct }),
    });
  }

  if (!content) {
    return (
      <div>
        <p className="text-ink-950/60">Lektion nicht gefunden.</p>
        <Link href="/lessons" className="text-ember-600 text-sm">← Zurück zu allen Lektionen</Link>
      </div>
    );
  }

  const isCorrect = chosen === content.exercise.answerIndex;

  return (
    <div className="max-w-3xl">
      <Link href="/lessons" className="text-sm text-ink-950/40 hover:text-ink-950 mb-4 inline-block">← Alle Lektionen</Link>

      <h1 className="font-display text-2xl md:text-3xl font-semibold mb-1">{topic?.title_de || slug}</h1>
      <Native className="text-lg text-ink-950/45 mb-8">{native.title}</Native>

      {/* Rule */}
      <section className="mb-8">
        <div className="text-[11px] font-mono uppercase tracking-wide text-signal-nom mb-2">Regel · {ui.rule}</div>
        <div className="grid md:grid-cols-2 gap-4">
          <p className="text-ink-950/85 leading-relaxed">{content.rule_de}</p>
          <Native className="text-ink-950/75 leading-relaxed">{native.rule}</Native>
        </div>
      </section>

      {/* Comparison */}
      <section className="mb-8 rounded-xl bg-signal-dat/[0.06] border border-signal-dat/20 p-5">
        <div className="text-[11px] font-mono uppercase tracking-wide text-signal-dat mb-2">Vergleich mit {language.nameDe} · {ui.comparison}</div>
        <div className="grid md:grid-cols-2 gap-4">
          <p className="text-sm text-ink-950/80 leading-relaxed">{native.comparison_de}</p>
          <Native className="text-sm text-ink-950/70 leading-relaxed">{native.comparison}</Native>
        </div>
      </section>

      {/* Examples */}
      <section className="mb-8">
        <div className="text-[11px] font-mono uppercase tracking-wide text-signal-akk mb-3">Beispiele · {ui.examples}</div>
        <div className="space-y-2.5">
          {content.examples.map((ex, i) => (
            <ExampleCard key={i} ex={{ ...ex, native: native.examples[i][0], note_native: native.examples[i][1] }} />
          ))}
          {extra.map((ex, i) => (
            <ExampleCard key={`extra-${i}`} ex={ex} />
          ))}
        </div>

        <button
          onClick={askForMore}
          disabled={loadingExtra}
          className="mt-3 text-sm font-medium text-ember-600 hover:text-ember-500 disabled:opacity-50"
        >
          {loadingExtra ? "Generiere Beispiele…" : "+ 5 weitere Beispiele von der KI generieren"}
        </button>
        {extraError && <p dir="auto" className="text-xs text-signal-dat mt-2">{extraError}</p>}
      </section>

      {/* Exercise */}
      <section className="rounded-2xl border border-ink-950/[0.07] bg-paper-card shadow-card p-6">
        <div className="text-[11px] font-mono uppercase tracking-wide text-ink-950/40 mb-3">Übung · {ui.exercise}</div>
        <p className="font-display text-lg mb-5">{content.exercise.question}</p>
        <div className="grid grid-cols-2 gap-2.5 mb-4">
          {content.exercise.options.map((opt, i) => {
            let style = "border-ink-950/[0.08] hover:border-ink-950/20";
            if (checked && i === content.exercise.answerIndex) style = "border-signal-gen bg-signal-gen/10";
            else if (checked && i === chosen) style = "border-signal-dat bg-signal-dat/10";
            else if (!checked && chosen === i) style = "border-ember-400 bg-ember-50";
            return (
              <button
                key={i}
                disabled={checked}
                onClick={() => setChosen(i)}
                className={`px-4 py-2.5 rounded-xl border text-sm font-mono font-medium transition-colors ${style}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {!checked ? (
          <button
            disabled={chosen === null}
            onClick={submitAnswer}
            className="rounded-full bg-ink-950 text-paper px-5 py-2.5 text-sm font-medium disabled:opacity-30 hover:bg-ember-600 transition-colors"
          >
            Prüfen
          </button>
        ) : (
          <div className="animate-rise">
            <p className={`font-medium mb-2 ${isCorrect ? "text-signal-gen" : "text-signal-dat"}`}>
              {isCorrect ? "✓ Richtig!" : "✗ Nicht ganz."}
            </p>
            <div className="grid md:grid-cols-2 gap-3">
              <p className="text-sm text-ink-950/75">{content.exercise.explanation_de}</p>
              <Native className="text-sm text-ink-950/65">{native.explanation}</Native>
            </div>
            <button
              onClick={() => { setChecked(false); setChosen(null); }}
              className="text-sm text-ink-950/40 hover:text-ink-950 mt-4"
            >
              Nochmal versuchen
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
