"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/", label: "Übersicht", labelDari: "خلاصه", icon: "◈" },
  { href: "/diagnostic", label: "Einstufungstest", labelDari: "آزمون تعیین سطح", icon: "◎" },
  { href: "/lessons", label: "Lektionen", labelDari: "درس‌ها", icon: "⌘" },
  { href: "/analyze", label: "Satz-Analyse", labelDari: "تحلیل جمله", icon: "⚡" },
  { href: "/vocabulary", label: "Wortschatz", labelDari: "لغات", icon: "◆" },
  { href: "/conversation", label: "Gespräch", labelDari: "گفتگو", icon: "◐" },
  { href: "/progress", label: "Fortschritt", labelDari: "پیشرفت", icon: "▲" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <nav className="flex md:flex-col gap-1 md:w-60 shrink-0 md:h-screen md:sticky md:top-0 md:py-8 md:pr-4 overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-r border-ink-950/[0.06] bg-paper/80 backdrop-blur-sm px-3 md:px-0">
      <div className="hidden md:block px-3 mb-6">
        <div className="font-display text-xl font-semibold text-ink-950 leading-tight">
          Deutsch<span className="text-ember-500">·</span>Reaktivierung
        </div>
        <div className="dari text-xs text-ink-950/50 mt-1">فعال‌سازی دوباره آلمانی</div>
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
    </nav>
  );
}
