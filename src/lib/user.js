import { randomInt } from "crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { db, ensureSchema } from "./db";

// Learners have no account, only a personal code. A cookie remembers it, and
// typing it on another device opens the same progress there.
export const CODE_COOKIE = "learner_code";

// No 0/O or 1/I/L, so a code is easy to read and write down.
const ALPHABET = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function normalizeCode(input) {
  const raw = String(input || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  return raw.length === 8 ? `${raw.slice(0, 4)}-${raw.slice(4)}` : null;
}

export async function findUser(input) {
  const code = normalizeCode(input);
  if (!code) return null;
  await ensureSchema();
  const result = await db().execute({ sql: "SELECT id, code FROM users WHERE code = ?", args: [code] });
  const row = result.rows[0];
  return row ? { id: Number(row.id), code: row.code } : null;
}

export async function createUser() {
  await ensureSchema();
  const raw = Array.from({ length: 8 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  const code = normalizeCode(raw);
  const result = await db().execute({ sql: "INSERT INTO users (code) VALUES (?)", args: [code] });
  return { id: Number(result.lastInsertRowid), code };
}

// The learner making the current request, or null.
export function currentUser() {
  return findUser(cookies().get(CODE_COOKIE)?.value);
}

export function noUserResponse() {
  return NextResponse.json({ error: "Kein Profil gefunden. Bitte öffne die Startseite." }, { status: 401 });
}
