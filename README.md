# Deutsch Reaktivierung — dein persönlicher B2/TELC-Trainer

A single Next.js app (frontend + backend API routes together) built to reactivate
forgotten German for a learner who previously reached ~C1, with explanations in
the learner's own language (English, French, Spanish, Russian, Farsi,
Arabic or Turkish). It is
one project, so it deploys as **one free Vercel project** — no separate backend
host needed.

---

## 1. What's inside

| Screen | What it does |
|---|---|
| **Übersicht** (Dashboard) | Streak, average grammar mastery, vocab due, your personalized roadmap, recurring mistakes. |
| **Einstufungstest** (Diagnostic) | 18 quick questions across cases, articles, prepositions, word order, Konjunktiv II, passive, relative clauses, connectors, vocabulary. Builds your personal 7-phase roadmap. |
| **Lektionen** (Lessons) | 12 grammar topics (the B1 reactivation + B2 curriculum). Each has: the rule in German *and* your language, a structural comparison of the two, examples, an "ask AI for 5 more examples" button, and a quick check exercise. |
| **Satz-Analyse** (Case Analyzer) | Type ANY German sentence → AI breaks it into a color-coded "case circuit" (Nominativ/Akkusativ/Dativ/Genitiv), explains word order, and compares the structure to your language. This is the core tool for building automatic case intuition. |
| **Wortschatz** (Vocabulary) | Add a word → AI fills in article, plural, meaning in your language, example sentence, and common collocations. Review with spaced repetition (Again/Hard/Good/Easy), like Anki. |
| **Gespräch** (Conversation) | Chat in German in one of three correction modes (Conversation / Teacher / Intensive). Every real mistake is shown as wrong → correct with an explanation in German and your language, and logged into your personal error database so recurring mistakes surface automatically. |
| **Fortschritt** (Progress) | Full mastery-per-topic view, your complete error database, and your roadmap. |

Everything is bilingual by design: German explanation first (so you start
thinking in German), then your own language, then an explicit comparison of how the two
grammar systems differ — matching how the app was specified to teach.

### Languages

Opening the app at `/` shows a landing page that explains it and asks which language
you want explanations in (English is preselected on the first visit). The choice is stored in
a cookie (`learner_lang`) and can be changed any time in the navigation. Grammar
progress and mistakes are shared between languages; vocabulary is listed per
language, because the saved meanings are written in it.

To add a language: add it to `src/lib/languages.js`, create
`src/lib/content/<code>.js` with the same shape as the others, and register it in
`src/lib/content/index.js`, and add its landing texts to `src/lib/landing.js`.

### Personal codes instead of accounts

There is no login, email or password. "Start learning" creates a profile with a
random code such as `K7QM-4XTP`, remembered in a cookie (`learner_code`). Typing
the code on another device opens the same progress. Whoever has a code can open
that profile, and a lost code cannot be recovered.

When upgrading an older database, its existing progress goes to the first profile
that is created, so open the deployed app yourself before sharing the link.

### Daily AI limit

Each profile can make 20 AI requests per day (set `AI_DAILY_LIMIT` to change it).
The count resets at midnight UTC, and failed requests are not counted.

---

## 2. Run it locally (2 minutes)

```bash
npm install
cp .env.example .env.local
# open .env.local and paste your Gemini API key:
#   GEMINI_API_KEY=...
npm run dev
```

Open **http://localhost:3000**. That's it — no database to install. Locally,
the app automatically stores data in a file called `local.db` in the project
folder.

Get a Gemini API key at **https://aistudio.google.com/apikey**. The app works without a key too — everything except AI features
(Analyzer, Conversation, AI vocabulary enrichment, "more examples") still
works, since the 12 lessons and diagnostic test are built in.

---

## 3. Deploy it for free (Vercel + Turso)

**Why not just SQLite on Vercel?** Free serverless hosts like Vercel run your
code in short-lived functions with a *read-only* filesystem — a local
`.sqlite` file can't persist between requests there. The fix used here is
**Turso**: a free, hosted database that speaks the exact same SQLite
language over the network, so nothing in the code changes — only two
environment variables get added.

### Step A — Push the code to GitHub
1. Create a new empty repository on GitHub.
2. In this project folder:
   ```bash
   git init
   git add .
   git commit -m "Deutsch Reaktivierung"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

### Step B — Create a free Turso database
1. Go to **https://turso.tech** → sign up (free tier is generous, no card
   needed for the hobby plan).
2. Install their CLI, or just use the dashboard's "Create Database" button.
   Using the dashboard:
   - Click **Create Database**, give it any name (e.g. `deutsch-reaktivierung`), pick the region closest to you.
   - Once created, open the database → **Create Token** → copy it. This is your `TURSO_AUTH_TOKEN`.
   - Copy the database's **URL** (starts with `libsql://...`). This is your `TURSO_DATABASE_URL`.

### Step C — Deploy to Vercel
1. Go to **https://vercel.com** → sign up with your GitHub account.
2. **Add New Project** → import the GitHub repo you just pushed.
3. Vercel auto-detects Next.js — leave build settings as default.
4. Before clicking Deploy, open **Environment Variables** and add:
   | Key | Value |
   |---|---|
   | `GEMINI_API_KEY` | your key from aistudio.google.com/apikey |
   | `TURSO_DATABASE_URL` | the `libsql://...` URL from Step B |
   | `TURSO_AUTH_TOKEN` | the token from Step B |
5. Click **Deploy**. In ~1 minute you'll get a live URL like
   `https://your-app.vercel.app` — open it on your phone too, it's fully responsive.

The database schema and the 12 seeded lessons are created automatically the
first time the deployed app receives any request — no manual migration step.

### Updating later
Any `git push` to `main` redeploys automatically. Nothing else to maintain.

### Alternative free hosts
Because this is a single Next.js project with API routes, it also deploys as-is to
**Netlify** (Next.js runtime plugin, auto-detected) or **Render** (as a Node web
service, `npm run build && npm run start`) — the same `TURSO_DATABASE_URL` /
`TURSO_AUTH_TOKEN` / `GEMINI_API_KEY` environment variables are all it needs
anywhere.

---

## 4. Day-to-day usage guide

1. **First time:** take the **Einstufungstest** (~10 min). It builds your
   7-phase roadmap on the Übersicht page, ordered by your actual weak spots —
   not a generic curriculum.
2. **Daily habit (10–20 min):**
   - Open **Wortschatz** first — clear any words due for review (spaced repetition).
   - Do one **Lektion**'s quick exercise, or open **Satz-Analyse** and test a
     sentence you're unsure about from real life (work email, a conversation, etc).
   - Spend 5 minutes in **Gespräch** — set the mode to *Lehrer* while you're
     actively studying a topic, and switch to *Gespräch* (free) mode when you
     just want fluency practice without constant interruption.
3. **Weekly:** check **Fortschritt** — the "Fehlerdatenbank" shows exactly
   which mistakes keep repeating. Open the matching **Lektion** for that
   category and redo its exercise until mastery climbs.
4. Every AI screen (Analyzer, Conversation, "more examples", AI vocabulary
   add) needs `GEMINI_API_KEY` set. If it isn't set, those screens show a
   clear message instead of failing silently.

---

## 5. Project structure

```
src/
  app/
    page.js                 Dashboard
    diagnostic/page.js       Diagnostic test
    lessons/page.js          Lesson list
    lessons/[slug]/page.js   Lesson detail
    analyze/page.js          Case analyzer
    vocabulary/page.js       Vocabulary + spaced repetition
    conversation/page.js     Chat practice
    progress/page.js         Mastery + error database
    api/                     Backend routes (Next.js API routes)
  components/
    Nav.jsx                  Sidebar navigation
    CaseCircuit.jsx          The case-breakdown visualization
  lib/
    db.js                    Database client + schema (libSQL/Turso)
    ai.js                    Gemini calls + the teacher persona/system prompt
    lessonContent.js          The 12 built-in bilingual lessons
    diagnosticQuestions.js    The diagnostic test bank
    sm2.js                    Spaced repetition scheduling
```

## 6. Extending it (future phases, per the original roadmap)
- Browser Web Speech API for spoken practice / pronunciation feedback
- Scenario packs (Jobcenter, Behörden, job interviews, phone calls)
- Weekly automated re-assessment (the `diagnostic_results` + `roadmap_phases`
  tables already support this — just needs a scheduled trigger)
- Auth, if this ever needs to support more than one learner (currently
  intentionally single-user, no login, matching the original design goal of
  zero-friction personal use)
