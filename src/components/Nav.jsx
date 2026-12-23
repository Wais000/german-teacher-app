"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Native from "./Native";
import PersonalCode from "./PersonalCode";
import { useLanguage } from "./LanguageProvider";
import { LANGUAGES } from "@/lib/languages";
import { LANDING } from "@/lib/landing";

const ITEMS = [
  { href: "/", label: "Übersicht", icon: "◈" },
  { href: "/diagnostic", label: "Einstufungstest", icon: "◎" },
  { href: "/lessons", label: "Lektionen", icon: "⌘" },
  { href: "/analyze", label: "Satz-Analyse", icon: "⚡" },
  { href: "/vocabulary", label: "Wortschatz", icon: "◆" },
  { href: "/conversation", label: "Gespräch", icon: "◐" },
  { href: "/progress", label: "Fortschritt", icon: "▲" },
];

export default function Nav() {
  const pathname = usePathname();
  const { lang, content, code, changeLanguage, changing, openLanding } = useLanguage();

  return (
    <nav className="flex md:flex-col gap-1 md:w-60 shrink-0 md:h-screen md:sticky md:top-0 md:py-8 md:pr-4 overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-r border-ink-950/[0.06] bg-paper/80 backdrop-blur-sm px-3 md:px-0">
      <div className="hidden md:block px-3 mb-6">
        <div className="font-display text-xl font-semibold text-ink-950 leading-tight">
          Deutsch<span className="text-ember-500">·</span>Reaktivierung
        </div>
        <Native as="div" className="text-xs text-ink-950/50 mt-1">{content.ui.tagline}</Native>
      </div>
      {ITEMS.map((item) => {
        const active = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
              active
                ? "bg-ink-950 text-paper shadow-card"
                : "text-ink-950/70 hover:bg-ink-950/[0.05] hover:text-ink-950"
            }`}
          >
            <span className={`text-base ${active ? "text-ember-400" : "text-ink-950/30 group-hover:text-ember-500"}`}>
              {item.icon}
            </span>
            <span className="flex flex-col">
              <span>{item.label}</span>
            </span>
          </Link>
        );
      })}
      <button
        onClick={openLanding}
        className="group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap text-ink-950/70 hover:bg-ink-950/[0.05] hover:text-ink-950 transition-colors"
      >
        <span className="text-base text-ink-950/30 group-hover:text-ember-500">ⓘ</span>
        <span>Über die App</span>
      </button>
      <select
        value={lang}
        disabled={changing}
        onChange={(e) => changeLanguage(e.target.value)}
        aria-label={`Sprache wechseln / ${content.ui.changeLanguage}`}
        title={content.ui.changeLanguage}
        className="order-first md:order-none shrink-0 my-1.5 md:my-0 md:mt-4 md:mx-3 rounded-xl border border-ink-950/[0.1] bg-paper-card px-3 py-2 text-sm text-ink-950/70 disabled:opacity-50"
      >
        {LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>{l.name}</option>
        ))}
      </select>
      <div className="hidden md:block mt-4 mx-3">
        <Native as="div" className="text-xs text-ink-950/50 mb-1">{LANDING[lang].yourCode}</Native>
        <PersonalCode code={code} className="text-xs" />
      </div>
    </nav>
  );
}
