import { NextResponse } from "next/server";
import { buildCookie } from "../../../../lib/auth";

export async function POST() {
  const response = NextResponse.json({ ok: true });
  const cookie = buildCookie("", "panel", true);
  response.cookies.set(cookie.name, cookie.value, cookie.options);
  return response;
}
