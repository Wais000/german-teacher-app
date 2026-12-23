import { NextResponse } from "next/server";
import { CODE_COOKIE, createUser, findUser } from "@/lib/user";

// { code } opens an existing profile, an empty body creates a new one.
export async function POST(req) {
  const { code } = await req.json().catch(() => ({}));
  const user = code === undefined ? await createUser() : await findUser(code);
  if (!user) return NextResponse.json({ error: "not_found" }, { status: 404 });

  const res = NextResponse.json({ code: user.code });
  res.cookies.set(CODE_COOKIE, user.code, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    httpOnly: true,
    sameSite: "lax",
    secure: req.nextUrl.protocol === "https:",
  });
  return res;
}
