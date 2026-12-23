"use client";
import { useEffect, useState } from "react";
import Native from "@/components/Native";
import { useLanguage } from "@/components/LanguageProvider";

export default function ProgressPage() {
  const { lang, content } = useLanguage();
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("/api/progress").then((r) => r.json()).then(setData);
  }, [lang]);

  if (!data) return <div className="text-ink-950/40 text-sm">Lädt…</div>;

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl font-semibold mb-1">Fortschritt</h1>
      <Native className="text-sm text-ink-950/40 mb-8">{content.ui.progressIntro}</Native>

      <section className="mb-10">
        <div className="text-[11px] font-mono uppercase tracking-wide text-signal-nom mb-3">Grammatik-Meisterung</div>
        <div className="space-y-2.5">
          {data.topics.map((t) => (
            <div key={t.slug} className="flex items-center gap-3">
              <span className="w-52 text-sm text-ink-950/75 truncate shrink-0">{t.title_de}</span>
              <div className="flex-1 h-2 rounded-full bg-ink-950/[0.06] overflow-hidden">
                <div className="h-full bg-signal-nom" style={{ width: `${t.mastery_score}%` }} />
              </div>
              <span className="text-xs font-mono text-ink-950/40 w-16 text-right">
                {t.mastery_score}% ({t.attempts})
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <div className="text-[11px] font-mono uppercase tracking-wide text-signal-dat mb-3">
          Fehlerdatenbank · {content.ui.mistakeBank}
        </div>
        {data.mistakes.length === 0 ? (
          <p className="text-sm text-ink-950/40">Noch keine wiederkehrenden Fehler erfasst — übe im Gespräch, damit hier Muster erscheinen.</p>
        ) : (
          <div className="space-y-2">
            {data.mistakes.map((m) => (
              <div key={m.id} className="rounded-xl border border-ink-950/[0.07] bg-paper-card p-4">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="case-chip" data-case="Dativ">{m.category}</span>
                  <span className="text-xs font-mono text-ink-950/35">×{m.occurrence_count}</span>
                </div>
                <p className="text-sm">
                  <span className="text-ink-950/45 line-through">{m.example_wrong}</span>{" "}
                  <span className="text-signal-gen font-medium">→ {m.example_correct}</span>
                </p>
                <p className="text-xs text-ink-950/55 mt-1">{m.description_de}</p>
                {/* Only shown if this explanation was written in the current language */}
                {m.lang === lang && <Native className="text-xs text-ink-950/40">{m.description_native}</Native>}
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <div className="text-[11px] font-mono uppercase tracking-wide text-ink-950/40 mb-3">Fahrplan</div>
        <ol className="space-y-2">
          {data.roadmap.map((p) => (
            <li
              key={p.phase_number}
              className={`flex items-start gap-4 rounded-xl border p-4 ${
                p.status === "active" ? "border-ember-400/50 bg-ember-50/60" : "border-ink-950/[0.06] bg-paper-card"
              }`}
            >
              <span className="font-mono text-xs mt-0.5 text-ink-950/40 w-6 shrink-0">
                {String(p.phase_number).padStart(2, "0")}
              </span>
              <div>
                <div className="font-medium text-ink-950">{p.title}</div>
                <div className="text-sm text-ink-950/55">{p.focus_areas}</div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
