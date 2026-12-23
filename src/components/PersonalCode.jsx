"use client";
import { useState } from "react";

export default function PersonalCode({ code, className = "" }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard access can be blocked; the code is still visible to write down.
    }
  }

  return (
    <button
      dir="ltr"
      onClick={copy}
      title="Kopieren / Copy"
      className={`rounded-xl border border-dashed border-ember-400 bg-ember-50 px-3 py-1.5 font-mono font-semibold text-ink-950 ${className}`}
    >
      {code} <span aria-hidden="true" className="text-ember-600">{copied ? "✓" : "⧉"}</span>
    </button>
  );
}
