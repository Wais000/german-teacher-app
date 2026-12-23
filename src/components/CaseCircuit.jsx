"use client";
import { useState } from "react";
import Native from "./Native";
import { useLanguage } from "./LanguageProvider";

function Node({ token, index, active, onToggle }) {
  const hasCase = token.case && token.case !== "-";
  return (
    <button
      onClick={() => onToggle(index)}
      className={`group relative flex flex-col items-center gap-1.5 px-1 py-1 rounded-lg transition-transform ${
        active ? "scale-[1.04]" : "hover:scale-[1.03]"
      }`}
    >
      <span
        className={`font-body text-[15px] md:text-base font-medium px-2.5 py-1 rounded-lg border transition-colors ${
          active ? "shadow-glow" : ""
        }`}
        style={{
          borderColor: hasCase ? "currentColor" : "transparent",
          color: hasCase
            ? { Nominativ: "#3B4C9E", Akkusativ: "#9C6C0B", Dativ: "#A83250", Genitiv: "#2E8B7C" }[token.case]
            : "#4B4E5C",
          background: hasCase ? "rgba(255,255,255,0.7)" : "transparent",
        }}
      >
        {token.text}
      </span>
      {hasCase ? (
        <span className="case-chip" data-case={token.case}>
          {token.case}
        </span>
      ) : (
        <span className="text-[10px] uppercase tracking-wide text-ink-950/30 font-mono">{token.role || ""}</span>
      )}
    </button>
  );
}

export default function CaseCircuit({ data }) {
  const [openIndex, setOpenIndex] = useState(null);
  const { language } = useLanguage();
  if (!data) return null;
  const { sentence, native_translation, tokens = [], word_order_note_de, word_order_note_native, comparison_de, comparison_native } = data;

  return (
    <div className="rounded-2xl border border-ink-950/[0.07] bg-paper-card shadow-card p-5 md:p-7 animate-rise">
      {/* Circuit row */}
      <div className="relative flex flex-wrap items-center gap-x-1 gap-y-3 pb-2">
        {tokens.map((t, i) => (
          <div key={i} className="flex items-center">
            {i > 0 && (
              <svg width="28" height="10" className="mx-0.5 text-ember-400/70 shrink-0" viewBox="0 0 28 10">
                <line
                  x1="0" y1="5" x2="24" y2="5"
                  stroke="currentColor" strokeWidth="2" strokeDasharray="4 3"
                  strokeLinecap="round"
                  className="animate-travel"
                  style={{ strokeDasharray: 24, strokeDashoffset: 0 }}
                />
                <polygon points="22,1 27,5 22,9" fill="currentColor" />
              </svg>
            )}
            <Node token={t} index={i} active={openIndex === i} onToggle={(idx) => setOpenIndex(openIndex === idx ? null : idx)} />
          </div>
        ))}
      </div>

      {/* Expanded note for the tapped token */}
      {openIndex !== null && tokens[openIndex] && (tokens[openIndex].note_de || tokens[openIndex].note_native) && (
        <div className="mt-2 mb-4 rounded-xl bg-ink-950/[0.035] p-4 grid md:grid-cols-2 gap-3 animate-rise">
          <p className="text-sm text-ink-950/80">
            <span className="font-mono text-[11px] text-ink-950/40 mr-1">DE</span>
            {tokens[openIndex].note_de}
          </p>
          <Native className="text-sm text-ink-950/80">{tokens[openIndex].note_native}</Native>
        </div>
      )}

      {/* Bridge down to the learner's language */}
      <div className="flex items-center gap-2 my-3 text-ink-950/25">
        <div className="flex-1 border-t border-dashed border-current" />
        <span className="text-xs font-mono">bridge</span>
        <div className="flex-1 border-t border-dashed border-current" />
      </div>

      <Native className="text-lg md:text-xl text-ink-950/90">{native_translation}</Native>

      {(word_order_note_de || comparison_de) && (
        <div className="mt-5 pt-5 border-t border-ink-950/[0.06] grid md:grid-cols-2 gap-4">
          {word_order_note_de && (
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wide text-signal-nom mb-1">Wortstellung</div>
              <p className="text-sm text-ink-950/75 mb-1.5">{word_order_note_de}</p>
              <Native className="text-sm text-ink-950/60">{word_order_note_native}</Native>
            </div>
          )}
          {comparison_de && (
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wide text-signal-dat mb-1">Vergleich mit {language.nameDe}</div>
              <p className="text-sm text-ink-950/75 mb-1.5">{comparison_de}</p>
              <Native className="text-sm text-ink-950/60">{comparison_native}</Native>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
