"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Native from "@/components/Native";
import { useLanguage } from "@/components/LanguageProvider";

export default function LessonsPage() {
  const { content } = useLanguage();
  const [topics, setTopics] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/lessons")
      .then((r) => r.json())
      .then((d) => {
        setTopics(d.topics || []);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-3xl">
      <h1 className="font-display text-2xl font-semibold mb-1">Lektionen</h1>
      <Native className="text-sm text-ink-950/40 mb-8">{content.ui.lessonsIntro}</Native>

      <div className="grid gap-3">
        {loading &&
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-20 rounded-xl bg-ink-950/[0.04] animate-pulse" />
          ))}

        {!loading &&
          topics.map((t) => (
            <Link
              key={t.slug}
              href={`/lessons/${t.slug}`}
              className="flex items-center justify-between gap-4 rounded-xl border border-ink-950/[0.07] bg-paper-card p-4 md:p-5 hover:border-ember-400/50 hover:shadow-card transition-all"
            >
              <div>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="font-mono text-[10px] uppercase tracking-wide text-ink-950/35">{t.cefr_level}</span>
                  <span className="text-[10px] uppercase tracking-wide text-ink-950/25">{t.category}</span>
                </div>
                <div className="font-medium text-ink-950">{t.title_de}</div>
                <Native as="div" className="text-sm text-ink-950/45">{content.lessons[t.slug]?.title}</Native>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <div className="w-20 h-1.5 rounded-full bg-ink-950/[0.06] overflow-hidden">
                  <div className="h-full bg-signal-nom" style={{ width: `${t.mastery_score}%` }} />
                </div>
                <span className="text-xs font-mono text-ink-950/40">{t.mastery_score}%</span>
              </div>
            </Link>
          ))}
      </div>
    </div>
  );
}
