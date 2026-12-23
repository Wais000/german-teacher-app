"use client";
import { useState, useRef, useEffect } from "react";
import Native from "@/components/Native";
import { useLanguage } from "@/components/LanguageProvider";

const MODES = [
  { id: "conversation", label: "Gespräch", desc: "nur wichtige Fehler" },
  { id: "teacher", label: "Lehrer", desc: "jeder Fehler kurz erklärt" },
  { id: "intensive", label: "Intensiv", desc: "auch kleine Unnatürlichkeiten" },
];

function CorrectionCard({ c, lang }) {
  return (
    <div className="rounded-xl bg-signal-dat/[0.06] border border-signal-dat/20 p-3.5 mt-2">
      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
        <span className="case-chip" data-case="Dativ">{c.category}</span>
        <span className="text-sm text-ink-950/50 line-through">{c.wrong}</span>
        <span className="text-sm text-ink-950/30">→</span>
        <span className="text-sm font-medium text-signal-gen">{c.correct}</span>
      </div>
      <p className="text-xs text-ink-950/65">{c.explanation_de}</p>
      <Native lang={lang} className="text-xs text-ink-950/50">{c.explanation_native}</Native>
    </div>
  );
}

export default function ConversationPage() {
  const { lang, content } = useLanguage();
  const [mode, setMode] = useState("conversation");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function send() {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input.trim() };
    const history = messages.map((m) => ({ role: m.role, content: m.content }));
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/conversation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, history, message: userMsg.content }),
      }).then((r) => r.json());

      if (res.error) {
        setError(res.error);
      } else {
        setMessages((m) => [
          ...m,
          { role: "assistant", content: res.reply_de, lang, replyNative: res.reply_native, corrections: res.corrections, naturalUpgrade: res.natural_upgrade },
        ]);
      }
    } catch {
      setError("Verbindung fehlgeschlagen.");
    }
    setLoading(false);
  }

  return (
    <div className="max-w-2xl flex flex-col h-[calc(100vh-3rem)] md:h-[calc(100vh-5rem)]">
      <div className="mb-4">
        <h1 className="font-display text-2xl font-semibold mb-1">Gespräch üben</h1>
        <Native className="text-sm text-ink-950/40 mb-3">{content.ui.conversation}</Native>
        <div className="flex gap-2">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`flex-1 rounded-xl border px-3 py-2 text-left transition-colors ${
                mode === m.id ? "border-ember-400 bg-ember-50" : "border-ink-950/[0.08] hover:border-ink-950/20"
              }`}
            >
              <div className="text-sm font-medium">{m.label}</div>
              <div className="text-[11px] text-ink-950/40">{m.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-1 mb-3">
        {messages.length === 0 && (
          <div className="text-center py-16 text-ink-950/30">
            <div className="text-3xl mb-2">◐</div>
            <p className="text-sm">Schreib etwas auf Deutsch — irgendein Thema. Ich korrigiere und antworte.</p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
            <div className={`max-w-[85%] ${m.role === "user" ? "" : "w-full"}`}>
              <div
                className={`rounded-2xl px-4 py-2.5 text-sm ${
                  m.role === "user" ? "bg-ink-950 text-paper" : "bg-paper-card border border-ink-950/[0.07]"
                }`}
              >
                {m.content}
                <Native lang={m.lang} className="text-xs text-ink-950/40 mt-1 pt-1 border-t border-ink-950/[0.06]">{m.replyNative}</Native>
              </div>
              {m.naturalUpgrade && (
                <div className="mt-2 text-xs text-signal-gen bg-signal-gen/10 rounded-lg px-3 py-2">
                  Natürlicher: <span className="font-medium">{m.naturalUpgrade}</span>
                </div>
              )}
              {m.corrections?.map((c, j) => <CorrectionCard key={j} c={c} lang={m.lang} />)}
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="rounded-2xl px-4 py-2.5 bg-paper-card border border-ink-950/[0.07] text-sm text-ink-950/40">
              schreibt…
            </div>
          </div>
        )}
        {error && <p dir="auto" className="text-xs text-signal-dat">{error}</p>}
        <div ref={bottomRef} />
      </div>

      <div className="flex gap-2.5 shrink-0">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Schreib auf Deutsch…"
          className="flex-1 rounded-xl border border-ink-950/[0.1] bg-paper-card px-4 py-3 text-sm focus:border-ember-400 outline-none"
        />
        <button
          onClick={send}
          disabled={loading || !input.trim()}
          className="rounded-xl bg-ink-950 text-paper px-5 py-3 text-sm font-medium disabled:opacity-30 hover:bg-ember-600 transition-colors shrink-0"
        >
          Senden
        </button>
      </div>
    </div>
  );
}
