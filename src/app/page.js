"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import CaseCircuit from "@/components/CaseCircuit";
import Native from "@/components/Native";
import { useLanguage } from "@/components/LanguageProvider";

function demoAnalysis(demo) {
  return {
    sentence: "Ich gebe dem Mann das Buch.",
    native_translation: demo.translation,
    tokens: [
      { text: "Ich", case: "Nominativ", note_de: "Subjekt: wer handelt?", note_native: demo.subject },
      { text: "gebe", case: "-", role: "Verb" },
      { text: "dem Mann", case: "Dativ", note_de: "geben + Dativ: wem?", note_native: demo.dative },
      { text: "das Buch", case: "Akkusativ", note_de: "geben + Akkusativ: was?", note_native: demo.accusative },
    ],
    word_order_note_de: "Verb an Position 2, dann Dativ vor Akkusativ (Person vor Sache).",
    word_order_note_native: demo.wordOrder,
    comparison_de: demo.comparison_de,
    comparison_native: demo.comparison,
  };
}

function StatCard({ label, labelNative, value, accent }) {
  return (
    <div className="rounded-2xl border border-ink-950/[0.07] bg-paper-card shadow-card p-5">
      <div className="text-3xl font-display font-semibold" style={{ color: accent }}>{value}</div>
      <div className="text-sm text-ink-950/60 mt-1">{label}</div>
      <Native as="div" className="text-xs text-ink-950/35">{labelNative}</Native>
    </div>
  );
}

export default function Dashboard() {
  const { lang, content } = useLanguage();
  const { ui } = content;
  const [progress, setProgress] = useState(null);
  const [roadmap, setRoadmap] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/progress")
      .then((r) => r.json())
      .then((d) => {
        setProgress(d);
        setRoadmap(d.roadmap || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [lang]);

  const avgMastery =
    progress?.topics?.length
      ? Math.round(progress.topics.reduce((s, t) => s + t.mastery_score, 0) / progress.topics.length)
      : 0;

  return (
    <div className="max-w-4xl">
      {/* Hero */}
      <div className="mb-10">
        <Native as="div" className="text-ember-600 text-sm mb-1">{ui.tagline}</Native>
        <h1 className="font-display text-3xl md:text-4xl font-semibold text-ink-950 leading-tight mb-3">
          Du lernst Deutsch nicht neu — du aktivierst es wieder.
        </h1>
        <p className="text-ink-950/60 max-w-xl">
          Jeder deutsche Satz hat eine unsichtbare Schaltung aus Fällen. Wir machen sie sichtbar — und trainieren,
          bis du sie beim Sprechen nicht mehr denken musst, sondern automatisch triffst.
        </p>
      </div>

      <CaseCircuit data={demoAnalysis(content.demo)} />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
        <StatCard label="Tage in Folge" labelNative={ui.streak} value={loading ? "–" : progress?.streak ?? 0} accent="#D4A017" />
        <StatCard label="Ø Grammatik-Meisterung" labelNative={ui.mastery} value={loading ? "–" : `${avgMastery}%`} accent="#3B4C9E" />
        <StatCard label="Wörter fällig" labelNative={ui.wordsDue} value={loading ? "–" : progress?.vocabDue ?? 0} accent="#A83250" />
        <StatCard label="Wörter aktiv gelernt" labelNative={ui.wordsLearned} value={loading ? "–" : progress?.vocabLearned ?? 0} accent="#2E8B7C" />
      </div>

      {/* Roadmap or CTA */}
      <div className="mt-10">
        <h2 className="font-display text-xl font-semibold mb-1">Dein Fahrplan</h2>
        <Native className="text-sm text-ink-950/40 mb-4">{ui.roadmap}</Native>

        {!loading && roadmap.length === 0 && (
          <div className="rounded-2xl border border-dashed border-ink-950/15 p-6 text-center">
            <p className="text-ink-950/70 mb-3">
              Noch kein Einstufungstest gemacht. Er dauert ~10 Minuten und zeigt genau, wo wir anfangen sollten.
            </p>
            <Link href="/diagnostic" className="inline-block rounded-full bg-ink-950 text-paper px-5 py-2.5 text-sm font-medium hover:bg-ember-600 transition-colors">
              Einstufungstest starten
            </Link>
          </div>
        )}

        {roadmap.length > 0 && (
          <ol className="space-y-2">
            {roadmap.map((p) => (
              <li
                key={p.phase_number}
                className={`flex items-start gap-4 rounded-xl border p-4 ${
                  p.status === "active" ? "border-ember-400/50 bg-ember-50/60" : "border-ink-950/[0.06] bg-paper-card"
                }`}
              >
                <span className="font-mono text-xs mt-0.5 text-ink-950/40 w-6 shrink-0">{String(p.phase_number).padStart(2, "0")}</span>
                <div>
                  <div className="font-medium text-ink-950">{p.title}</div>
                  <div className="text-sm text-ink-950/55">{p.focus_areas}</div>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* Recurring mistakes */}
      {progress?.mistakes?.length > 0 && (
        <div className="mt-10">
          <h2 className="font-display text-xl font-semibold mb-1">Wiederkehrende Fehler</h2>
          <Native className="text-sm text-ink-950/40 mb-4">{ui.recurringMistakes}</Native>
          <div className="space-y-2">
            {progress.mistakes.slice(0, 5).map((m) => (
              <div key={m.id} className="flex items-center justify-between rounded-xl bg-paper-card border border-ink-950/[0.06] p-4">
                <div>
                  <span className="case-chip mr-2" data-case="Dativ" style={{ background: "rgba(14,17,32,0.06)", color: "#4B4E5C" }}>{m.category}</span>
                  <span className="text-sm text-ink-950/70">{m.example_wrong} → <span className="text-signal-gen">{m.example_correct}</span></span>
                </div>
                <span className="text-xs font-mono text-ink-950/35">×{m.occurrence_count}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quick actions */}
      <div className="mt-10 grid sm:grid-cols-3 gap-3">
        <Link href="/analyze" className="rounded-xl border border-ink-950/[0.07] bg-paper-card p-4 hover:border-ember-400/50 hover:shadow-card transition-all">
          <div className="text-ember-500 mb-1">⚡</div>
          <div className="font-medium">Satz analysieren</div>
          <Native as="div" className="text-xs text-ink-950/40">{ui.analyze}</Native>
        </Link>
        <Link href="/conversation" className="rounded-xl border border-ink-950/[0.07] bg-paper-card p-4 hover:border-ember-400/50 hover:shadow-card transition-all">
          <div className="text-signal-dat mb-1">◐</div>
          <div className="font-medium">Jetzt sprechen üben</div>
          <Native as="div" className="text-xs text-ink-950/40">{ui.conversation}</Native>
        </Link>
        <Link href="/vocabulary" className="rounded-xl border border-ink-950/[0.07] bg-paper-card p-4 hover:border-ember-400/50 hover:shadow-card transition-all">
          <div className="text-signal-gen mb-1">◆</div>
          <div className="font-medium">Wortschatz wiederholen</div>
          <Native as="div" className="text-xs text-ink-950/40">{ui.reviewVocabulary}</Native>
        </Link>
      </div>
    </div>
  );
}
