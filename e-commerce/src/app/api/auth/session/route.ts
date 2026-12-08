
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { API_BASE_URL } from "@/lib/api-config";

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return NextResponse.json({ authenticated: false });

  try {
    const response = await fetch(`${API_BASE_URL}/auth/verifyToken`, {
      headers: { token },
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });

    if (response.ok) return NextResponse.json({ authenticated: true });

    if (response.status === 401 || response.status === 403) {
      const clearedResponse = NextResponse.json({ authenticated: false });
      clearSessionCookies(clearedResponse);
      return clearedResponse;
    }

    return NextResponse.json(
      { authenticated: false, message: "Could not verify your session" },
      { status: 502 },
    );
  } catch {
    return NextResponse.json(
      { authenticated: false, message: "Authentication service is unavailable" },
      { status: 503 },
    );
  }
}

function clearSessionCookies(response: NextResponse) {
  for (const name of ["token", "userId"]) {
    response.cookies.set(name, "", {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 0,
    });
  }
}
