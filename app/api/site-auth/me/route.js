import { NextResponse } from "next/server";
import { verifySession } from "../../../../lib/auth";

export async function GET(request) {
  const token = request.cookies.get("site_session")?.value;
  const session = verifySession(token, "site");

  return NextResponse.json(
    session ? { authenticated: true, username: session.username } : { authenticated: false }
  );
}
