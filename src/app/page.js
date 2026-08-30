"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import CaseCircuit from "@/components/CaseCircuit";

const DEMO_ANALYSIS = {
  sentence: "Ich gebe dem Mann das Buch.",
  dari_translation: "من کتاب را به مرد می‌دهم.",
  tokens: [
    { text: "Ich", case: "Nominativ", note_de: "Subjekt: wer handelt?", note_dari: "فاعل: چه کسی عمل می‌کند؟" },
    { text: "gebe", case: "-", role: "Verb" },
    { text: "dem Mann", case: "Dativ", note_de: "geben + Dativ: wem?", note_dari: "geben با داتیف: به چه کسی؟" },
    { text: "das Buch", case: "Akkusativ", note_de: "geben + Akkusativ: was?", note_dari: "geben با آکوزاتیف: چه چیزی؟" },
  ],
  word_order_note_de: "Verb an Position 2, dann Dativ vor Akkusativ (Person vor Sache).",
  word_order_note_dari: "فعل در جایگاه دوم، سپس داتیف قبل از آکوزاتیف (شخص قبل از چیز).",
  dari_comparison_de: "Dari markiert das Objekt mit را, ohne den Artikel selbst zu verändern.",
  dari_comparison_dari: "دری مفعول را با «را» نشان می‌دهد، بدون اینکه خودِ آرتیکل تغییر کند.",
};

function StatCard({ label, labelDari, value, accent }) {
  return (
    <div className="rounded-2xl border border-ink-950/[0.07] bg-paper-card shadow-card p-5">
      <div className="text-3xl font-display font-semibold" style={{ color: accent }}>{value}</div>
      <div className="text-sm text-ink-950/60 mt-1">{label}</div>
      <div className="dari text-xs text-ink-950/35">{labelDari}</div>
    </div>
  );
}

export default function Dashboard() {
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
  }, []);

  const avgMastery =
    progress?.topics?.length
      ? Math.round(progress.topics.reduce((s, t) => s + t.mastery_score, 0) / progress.topics.length)
      : 0;

  return (
    <div className="max-w-4xl">
      {/* Hero */}
      <div className="mb-10">
        <div className="dari text-ember-600 text-sm mb-1">فعال‌سازی دوباره زبان آلمانی</div>
        <h1 className="font-display text-3xl md:text-4xl font-semibold text-ink-950 leading-tight mb-3">
          Du lernst Deutsch nicht neu — du aktivierst es wieder.
        </h1>
        <p className="text-ink-950/60 max-w-xl">
          Jeder deutsche Satz hat eine unsichtbare Schaltung aus Fällen. Wir machen sie sichtbar — und trainieren,
          bis du sie beim Sprechen nicht mehr denken musst, sondern automatisch triffst.
        </p>
      </div>

      <CaseCircuit data={DEMO_ANALYSIS} />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-8">
        <StatCard label="Tage in Folge" labelDari="روزهای پیاپی" value={loading ? "–" : progress?.streak ?? 0} accent="#D4A017" />
        <StatCard label="Ø Grammatik-Meisterung" labelDari="میانگین تسلط دستوری" value={loading ? "–" : `${avgMastery}%`} accent="#3B4C9E" />
        <StatCard label="Wörter fällig" labelDari="لغات سررسیده" value={loading ? "–" : progress?.vocabDue ?? 0} accent="#A83250" />
        <StatCard label="Wörter aktiv gelernt" labelDari="لغات فعال‌شده" value={loading ? "–" : progress?.vocabLearned ?? 0} accent="#2E8B7C" />
      </div>

      {/* Roadmap or CTA */}
      <div className="mt-10">
        <h2 className="font-display text-xl font-semibold mb-1">Dein Fahrplan</h2>
        <p className="dari text-sm text-ink-950/40 mb-4">نقشه راه شما</p>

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
          <p className="dari text-sm text-ink-950/40 mb-4">خطاهای تکرارشونده</p>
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
          <div className="dari text-xs text-ink-950/40">تحلیل جمله</div>
        </Link>
        <Link href="/conversation" className="rounded-xl border border-ink-950/[0.07] bg-paper-card p-4 hover:border-ember-400/50 hover:shadow-card transition-all">
          <div className="text-signal-dat mb-1">◐</div>
          <div className="font-medium">Jetzt sprechen üben</div>
          <div className="dari text-xs text-ink-950/40">تمرین گفتگو</div>
        </Link>
        <Link href="/vocabulary" className="rounded-xl border border-ink-950/[0.07] bg-paper-card p-4 hover:border-ember-400/50 hover:shadow-card transition-all">
          <div className="text-signal-gen mb-1">◆</div>
          <div className="font-medium">Wortschatz wiederholen</div>
          <div className="dari text-xs text-ink-950/40">مرور لغات</div>
        </Link>
      </div>
    </div>
  );
}
