"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DIAGNOSTIC_QUESTIONS } from "@/lib/diagnosticQuestions";
import Native from "@/components/Native";
import { useLanguage } from "@/components/LanguageProvider";

// Adds the learner's-language side to a built-in question, giving it the same
// shape as the AI-generated practice questions.
function localizeQuestion(q, native) {
  return {
    ...q,
    options: native.options || q.options,
    explanation_native: native.explanation,
    native_translation: native.translation,
    comparison_de: native.comparison_de,
    comparison_native: native.comparison,
  };
}

function fullSentenceParts(q) {
  const template = q.question.replace(/\s*\([^)]*\)\s*$/, "");
  if (!template.includes("___")) return null;
  const answerRaw = q.options[q.answerIndex];
  const answer = answerRaw.startsWith("-") ? answerRaw.slice(1) : answerRaw;
  const [before, after] = template.split("___");
  return { before, answer, after };
}

function QuestionCard({ q, chosen, checked, onChoose }) {
  const isCorrect = chosen === q.answerIndex;
  const parts = checked ? fullSentenceParts(q) : null;
  return (
    <div className="rounded-2xl bg-paper-card border border-ink-950/[0.07] shadow-card p-6 md:p-8 animate-rise">
      <div className="case-chip mb-4" data-case="Dativ" style={{ background: "rgba(14,17,32,0.06)", color: "#4B4E5C" }}>
        {q.category}
      </div>
      <p className="font-display text-xl mb-6">{q.question}</p>
      <div className="space-y-2.5">
        {q.options.map((opt, i) => {
          let style = "border-ink-950/[0.08] hover:border-ink-950/20 text-ink-950/80";
          if (checked && i === q.answerIndex) style = "border-signal-gen bg-signal-gen/10 text-ink-950";
          else if (checked && i === chosen) style = "border-signal-dat bg-signal-dat/10 text-ink-950";
          else if (!checked && chosen === i) style = "border-ember-400 bg-ember-50 text-ink-950";
          return (
            <button
              key={i}
              disabled={checked}
              onClick={() => onChoose(i)}
              className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {checked && (
        <div className="mt-4 pt-4 border-t border-ink-950/[0.06] animate-rise">
          <p className={`font-medium mb-2 ${isCorrect ? "text-signal-gen" : "text-signal-dat"}`}>
            {isCorrect ? "✓ Richtig!" : `✗ Nicht ganz. Richtig: ${q.options[q.answerIndex]}`}
          </p>
          {parts && (
            <>
              <p className="font-display text-base text-ink-950/90 mb-1">
                {parts.before}
                <span className="text-signal-gen font-semibold underline decoration-2 underline-offset-2">
                  {parts.answer}
                </span>
                {parts.after}
              </p>
              <Native className="text-base text-ink-950/70 mb-3">{q.native_translation}</Native>
              {q.comparison_native && (
                <div className={`grid ${q.comparison_de ? "md:grid-cols-2" : ""} gap-3 mb-3 pb-3 border-b border-ink-950/[0.06]`}>
                  {q.comparison_de && <p className="text-xs text-ink-950/55 leading-relaxed">{q.comparison_de}</p>}
                  <Native className="text-xs text-ink-950/50 leading-relaxed">{q.comparison_native}</Native>
                </div>
              )}
            </>
          )}
          <div className="grid md:grid-cols-2 gap-3">
            <p className="text-sm text-ink-950/75">{q.explanation_de}</p>
            <Native className="text-sm text-ink-950/65">{q.explanation_native}</Native>
          </div>
        </div>
      )}
    </div>
  );
}

function PracticeView({ category, questions, loading, error, step, answers, checkedIds, onChoose, onCheck, onPrev, onNext, onClose }) {
  const checked = Boolean(checkedIds[step]);
  const q = questions?.[step];
  const isLast = questions && step === questions.length - 1;

  return (
    <div className="max-w-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-semibold">Zusätzliche Übung</h1>
          <p className="text-sm text-ink-950/40">{category}</p>
        </div>
        <button
          onClick={onClose}
          className="text-sm font-medium text-ink-950/50 hover:text-ink-950 px-3 py-1.5 rounded-full border border-ink-950/[0.08]"
        >
          ✕ Schließen
        </button>
      </div>

      {loading && (
        <div className="rounded-2xl bg-paper-card border border-ink-950/[0.07] shadow-card p-8 text-center">
          <div className="mx-auto mb-4 h-8 w-8 rounded-full border-2 border-ink-950/15 border-t-ember-500 animate-spin" />
          <p className="text-ink-950/60 font-medium">Generiere 15 Übungsfragen zu „{category}"…</p>
          <p className="text-xs text-ink-950/40 mt-1">Das kann bis zu 30 Sekunden dauern.</p>
        </div>
      )}

      {!loading && error && (
        <div className="rounded-2xl bg-paper-card border border-ink-950/[0.07] shadow-card p-6">
          <p dir="auto" className="text-sm text-signal-dat mb-4">{error}</p>
          <button
            onClick={onClose}
            className="rounded-full bg-ink-950 text-paper px-5 py-2.5 text-sm font-medium hover:bg-ember-600 transition-colors"
          >
            Zurück zum Test
          </button>
        </div>
      )}

      {!loading && !error && q && (
        <>
          <div className="h-1.5 rounded-full bg-ink-950/[0.06] mb-6 overflow-hidden">
            <div
              className="h-full bg-signal-nom transition-all duration-300"
              style={{ width: `${((step + 1) / questions.length) * 100}%` }}
            />
          </div>
          <p className="text-xs font-mono text-ink-950/40 mb-3">Übung {step + 1} / {questions.length}</p>

          <QuestionCard key={step} q={q} chosen={answers[step]} checked={checked} onChoose={onChoose} />

          <div className="flex justify-between mt-6">
            <button
              disabled={step === 0}
              onClick={onPrev}
              className="text-sm text-ink-950/50 disabled:opacity-30 px-3 py-2"
            >
              ← Zurück
            </button>
            {!checked ? (
              <button
                disabled={answers[step] === undefined}
                onClick={onCheck}
                className="rounded-full bg-ink-950 text-paper px-5 py-2.5 text-sm font-medium disabled:opacity-30 hover:bg-ember-600 transition-colors"
              >
                Prüfen
              </button>
            ) : !isLast ? (
              <button
                onClick={onNext}
                className="rounded-full bg-ink-950 text-paper px-5 py-2.5 text-sm font-medium hover:bg-ember-600 transition-colors"
              >
                Weiter →
              </button>
            ) : (
              <button
                onClick={onClose}
                className="rounded-full bg-ink-950 text-paper px-5 py-2.5 text-sm font-medium hover:bg-ember-600 transition-colors"
              >
                Übung beenden
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default function DiagnosticPage() {
  const router = useRouter();
  const { lang, content } = useLanguage();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [checkedIds, setCheckedIds] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const [practiceOpen, setPracticeOpen] = useState(false);
  const [practiceCategory, setPracticeCategory] = useState("");
  const [practiceQuestions, setPracticeQuestions] = useState(null);
  const [practiceLoading, setPracticeLoading] = useState(false);
  const [practiceError, setPracticeError] = useState("");
  const [practiceStep, setPracticeStep] = useState(0);
  const [practiceAnswers, setPracticeAnswers] = useState({});
  const [practiceCheckedIds, setPracticeCheckedIds] = useState({});

  // Practice questions are generated in one language, so close them on a switch.
  useEffect(() => setPracticeOpen(false), [lang]);

  const baseQuestion = DIAGNOSTIC_QUESTIONS[step];
  const q = localizeQuestion(baseQuestion, content.diagnostic[baseQuestion.id]);
  const isLast = step === DIAGNOSTIC_QUESTIONS.length - 1;
  const checked = Boolean(checkedIds[q.id]);

  function choose(optionIndex) {
    if (checked) return;
    setAnswers((a) => ({ ...a, [q.id]: optionIndex }));
  }

  function check() {
    setCheckedIds((c) => ({ ...c, [q.id]: true }));
  }

  async function openPractice() {
    setPracticeOpen(true);
    setPracticeCategory(q.category);
    setPracticeQuestions(null);
    setPracticeError("");
    setPracticeLoading(true);
    setPracticeStep(0);
    setPracticeAnswers({});
    setPracticeCheckedIds({});
    try {
      const res = await fetch("/api/diagnostic/practice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category: q.category, sampleQuestion: q.question }),
      }).then((r) => r.json());
      if (res.error) setPracticeError(res.error);
      else setPracticeQuestions(res.questions);
    } catch (err) {
      setPracticeError("Verbindung fehlgeschlagen.");
    }
    setPracticeLoading(false);
  }

  function closePractice() {
    setPracticeOpen(false);
  }

  function practiceChoose(i) {
    if (practiceCheckedIds[practiceStep]) return;
    setPracticeAnswers((a) => ({ ...a, [practiceStep]: i }));
  }

  function practiceCheck() {
    setPracticeCheckedIds((c) => ({ ...c, [practiceStep]: true }));
  }

  async function finish() {
    setSubmitting(true);
    const byCategory = {};
    for (const question of DIAGNOSTIC_QUESTIONS) {
      const chosen = answers[question.id];
      const correct = chosen === question.answerIndex;
      if (!byCategory[question.category]) byCategory[question.category] = { score: 0, maxScore: 0 };
      byCategory[question.category].maxScore += 1;
      if (correct) byCategory[question.category].score += 1;
    }
    const categoryScores = Object.entries(byCategory).map(([category, v]) => ({ category, ...v }));

    const res = await fetch("/api/diagnostic", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ categoryScores }),
    }).then((r) => r.json());

    setResult({ categoryScores, ...res });
    setSubmitting(false);
  }

  if (practiceOpen) {
    return (
      <PracticeView
        category={practiceCategory}
        questions={practiceQuestions}
        loading={practiceLoading}
        error={practiceError}
        step={practiceStep}
        answers={practiceAnswers}
        checkedIds={practiceCheckedIds}
        onChoose={practiceChoose}
        onCheck={practiceCheck}
        onPrev={() => setPracticeStep((s) => s - 1)}
        onNext={() => setPracticeStep((s) => s + 1)}
        onClose={closePractice}
      />
    );
  }

  if (result) {
    const total = result.categoryScores.reduce((s, c) => s + c.score, 0);
    const max = result.categoryScores.reduce((s, c) => s + c.maxScore, 0);
    return (
      <div className="max-w-2xl">
        <h1 className="font-display text-2xl font-semibold mb-1">Ergebnis</h1>
        <Native className="text-sm text-ink-950/40 mb-6">{content.ui.result}</Native>

        <div className="rounded-2xl bg-paper-card border border-ink-950/[0.07] shadow-card p-6 mb-6">
          <div className="font-display text-3xl font-semibold text-ember-500 mb-1">
            {total}/{max}
          </div>
          <p className="text-ink-950/60 text-sm">Deine wichtigsten Schwerpunkte für Phase 1:</p>
          <div className="flex flex-wrap gap-2 mt-3">
            {result.weakest?.map((w) => (
              <span key={w} className="case-chip" data-case="Dativ">{w}</span>
            ))}
          </div>
        </div>

        <div className="space-y-2 mb-8">
          {result.categoryScores.map((c) => (
            <div key={c.category} className="flex items-center gap-3">
              <span className="w-32 text-sm text-ink-950/70 shrink-0">{c.category}</span>
              <div className="flex-1 h-2 rounded-full bg-ink-950/[0.06] overflow-hidden">
                <div
                  className="h-full bg-ember-400"
                  style={{ width: `${(c.score / c.maxScore) * 100}%` }}
                />
              </div>
              <span className="text-xs font-mono text-ink-950/40 w-8 text-right">{c.score}/{c.maxScore}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => router.push("/")}
          className="rounded-full bg-ink-950 text-paper px-5 py-2.5 text-sm font-medium hover:bg-ember-600 transition-colors"
        >
          Zum persönlichen Fahrplan →
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-display text-2xl font-semibold">Einstufungstest</h1>
        <span className="text-xs font-mono text-ink-950/40">
          {step + 1} / {DIAGNOSTIC_QUESTIONS.length}
        </span>
      </div>

      <div className="h-1.5 rounded-full bg-ink-950/[0.06] mb-8 overflow-hidden">
        <div
          className="h-full bg-signal-nom transition-all duration-300"
          style={{ width: `${((step + 1) / DIAGNOSTIC_QUESTIONS.length) * 100}%` }}
        />
      </div>

      <QuestionCard key={q.id} q={q} chosen={answers[q.id]} checked={checked} onChoose={choose} />

      <div className="flex items-center justify-between mt-6">
        <button
          disabled={step === 0}
          onClick={() => setStep((s) => s - 1)}
          className="text-sm text-ink-950/50 disabled:opacity-30 px-3 py-2"
        >
          ← Zurück
        </button>
        {checked && (
          <button
            onClick={openPractice}
            className="text-sm font-medium text-ember-600 hover:text-ember-500 px-3 py-2"
          >
            🔁 Mehr üben: {q.category}
          </button>
        )}
        {!checked ? (
          <button
            disabled={answers[q.id] === undefined}
            onClick={check}
            className="rounded-full bg-ink-950 text-paper px-5 py-2.5 text-sm font-medium disabled:opacity-30 hover:bg-ember-600 transition-colors"
          >
            Prüfen
          </button>
        ) : !isLast ? (
          <button
            onClick={() => setStep((s) => s + 1)}
            className="rounded-full bg-ink-950 text-paper px-5 py-2.5 text-sm font-medium hover:bg-ember-600 transition-colors"
          >
            Weiter →
          </button>
        ) : (
          <button
            disabled={submitting}
            onClick={finish}
            className="rounded-full bg-ink-950 text-paper px-5 py-2.5 text-sm font-medium disabled:opacity-30 hover:bg-ember-600 transition-colors"
          >
            {submitting ? "Wird ausgewertet…" : "Test abschließen"}
          </button>
        )}
      </div>
    </div>
  );
}
