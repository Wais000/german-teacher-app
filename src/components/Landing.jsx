"use client";
import { useState } from "react";
import { LANGUAGES, DEFAULT_LANG, getLanguage } from "@/lib/languages";
import { LANDING } from "@/lib/landing";
import PersonalCode from "./PersonalCode";

function List({ title, items, mark, markClass }) {
  return (
    <section className="rounded-2xl border border-ink-950/[0.07] bg-paper-card shadow-card p-5">
      <h2 className="font-semibold text-ink-950 mb-3">{title}</h2>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-sm text-ink-950/75">
            <span aria-hidden="true" className={markClass}>{mark}</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

// First-visit page: what the app does, what you need, and the language choice.
export default function Landing({ initialLang, code, onStart, starting }) {
  const [selected, setSelected] = useState(initialLang || DEFAULT_LANG);
  const [newCode, setNewCode] = useState("");
  const [codeOpen, setCodeOpen] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const busy = saving || starting;
  const language = getLanguage(selected);
  const text = LANDING[selected];
  // The display font has no Cyrillic or Arabic letters.
  const titleFont = ["ru", "fa", "ar"].includes(selected) ? "" : "font-display";

  // Without a code this creates a new profile, with one it opens that profile.
  async function openProfile(existingCode) {
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: existingCode }),
      });
      if (res.ok) {
        if (existingCode === undefined) setNewCode((await res.json()).code);
        else onStart(selected);
      } else {
        setError(res.status === 404 ? text.codeWrong : text.failed);
      }
    } catch {
      setError(text.failed);
    }
    setSaving(false);
  }

  if (newCode) {
    return (
      <main lang={selected} dir={language.dir} className="native min-h-screen flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md text-center rounded-2xl border border-ink-950/[0.07] bg-paper-card shadow-card p-8 animate-rise">
          <h1 className="text-xl font-semibold text-ink-950 mb-4">{text.yourCode}</h1>
          <PersonalCode code={newCode} className="text-2xl px-5 py-3 mb-4" />
          <p className="text-sm text-ink-950/65 mb-6">{text.codeHint}</p>
          <button
            disabled={busy}
            onClick={() => onStart(selected)}
            className="rounded-full bg-ink-950 text-paper px-8 py-3 font-medium hover:bg-ember-600 transition-colors disabled:opacity-50"
          >
            {text.next}
          </button>
        </div>
      </main>
    );
  }

  return (
    <main lang={selected} dir={language.dir} className="native min-h-screen flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-3xl animate-rise">
        <div dir="ltr" className="font-display text-lg font-semibold text-ink-950 text-center mb-6">
          Deutsch<span className="text-ember-500">·</span>Reaktivierung
        </div>

        <div className="text-center mb-8">
          <h1 className={`${titleFont} text-3xl md:text-4xl font-semibold text-ink-950 mb-3`}>{text.title}</h1>
          <p className="text-ink-950/65 max-w-xl mx-auto">{text.intro}</p>
        </div>

        <div className="grid md:grid-cols-2 gap-3 mb-8">
          <List title={text.featuresTitle} items={text.features} mark="✓" markClass="text-signal-gen" />
          <List title={text.needsTitle} items={text.needs} mark="•" markClass="text-ember-500" />
        </div>

        <h2 className="font-semibold text-ink-950 text-center mb-3">{text.choose}</h2>
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {LANGUAGES.map((l) => (
            <button
              key={l.code}
              lang={l.code}
              aria-pressed={selected === l.code}
              onClick={() => setSelected(l.code)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                selected === l.code
                  ? "border-ember-400 bg-ember-50 text-ink-950"
                  : "border-ink-950/[0.1] bg-paper-card text-ink-950/70 hover:border-ink-950/30"
              }`}
            >
              {l.name}
            </button>
          ))}
        </div>

        <div className="text-center">
          <button
            disabled={busy}
            onClick={() => (code ? onStart(selected) : openProfile())}
            className="rounded-full bg-ink-950 text-paper px-8 py-3 font-medium hover:bg-ember-600 transition-colors disabled:opacity-50"
          >
            {text.start}
          </button>

          {code && (
            <div className="mt-6 text-sm text-ink-950/65">
              {text.yourCode}: <PersonalCode code={code} className="text-sm mx-1" />
            </div>
          )}

          <div className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            <button onClick={() => setCodeOpen((o) => !o)} aria-expanded={codeOpen} className="text-ember-600 hover:text-ember-500 font-medium">
              {code ? text.otherCode : text.haveCode}
            </button>
            {code && (
              <button disabled={busy} onClick={() => openProfile()} className="text-ember-600 hover:text-ember-500 font-medium">
                {text.newPerson}
              </button>
            )}
          </div>

          {codeOpen && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                openProfile(codeInput);
              }}
              className="mt-3 flex justify-center gap-2"
            >
              <input
                dir="ltr"
                autoFocus
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                aria-label={text.yourCode}
                placeholder="XXXX-XXXX"
                autoComplete="off"
                className="w-40 rounded-xl border border-ink-950/[0.1] bg-paper-card px-4 py-2 font-mono uppercase text-center"
              />
              <button disabled={busy || !codeInput.trim()} className="rounded-xl bg-ink-950 text-paper px-4 py-2 text-sm font-medium disabled:opacity-40">
                {text.next}
              </button>
            </form>
          )}
          {error && <p role="alert" className="mt-3 text-sm text-signal-dat">{error}</p>}
        </div>
      </div>
    </main>
  );
}
