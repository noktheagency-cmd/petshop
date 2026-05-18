import { NextResponse } from "next/server";
import { buildCookie, createSession, findUserByUsername, hashPassword } from "../../../../lib/auth";

export async function POST(request) {
  const { username, password } = await request.json();
  const user = await findUserByUsername(username);

  if (!user || user.password_hash !== hashPassword(password, "panel")) {
    return NextResponse.json({ error: "Panel username ve ya sifre sehvdir." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true, username });
  const cookie = buildCookie(createSession(username, "panel"), "panel");
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}
