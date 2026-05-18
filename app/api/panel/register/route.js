import { NextResponse } from "next/server";
import { buildCookie, createSession, createUser, findUserByUsername, hashPassword } from "../../../../lib/auth";

export async function POST(request) {
  const { username, password } = await request.json();

  if (!username || !password) {
    return NextResponse.json({ error: "Username ve sifre vacibdir." }, { status: 400 });
  }

  const existing = await findUserByUsername(username);
  if (existing) {
    return NextResponse.json({ error: "Bu username artiq movcuddur." }, { status: 409 });
  }

  await createUser(username, hashPassword(password, "panel"));

  const response = NextResponse.json({ ok: true, username });
  const cookie = buildCookie(createSession(username, "panel"), "panel");
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}
