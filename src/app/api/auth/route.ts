import { NextResponse } from "next/server";
import { cookies } from "next/headers";

const SESSION_COOKIE = "admin_session";

// Admin login only works when BOTH env vars are set in the hosting dashboard.
// There is deliberately no fallback password or secret in code.
function adminConfig() {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!password || !secret) return null;
  return { password, secret };
}

// POST — login: compare submitted password against ADMIN_PASSWORD env var.
// On success, set an httpOnly session cookie holding ADMIN_SESSION_SECRET.
export async function POST(req: Request) {
  const config = adminConfig();
  if (!config) {
    return NextResponse.json(
      { error: "Admin login is disabled on this deployment" },
      { status: 503 }
    );
  }

  const { password } = (await req.json()) as { password?: string };
  if (!password || password !== config.password) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  cookies().set(SESSION_COOKIE, config.secret, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8, // 8 hours
  });

  return NextResponse.json({ ok: true });
}

// DELETE — logout: clear the session cookie.
export async function DELETE() {
  cookies().delete(SESSION_COOKIE);
  return NextResponse.json({ ok: true });
}

// GET — check current auth state (used by the admin page on load).
export async function GET() {
  const config = adminConfig();
  const token = cookies().get(SESSION_COOKIE)?.value;
  return NextResponse.json({
    authed: Boolean(config && token && token === config.secret),
  });
}
