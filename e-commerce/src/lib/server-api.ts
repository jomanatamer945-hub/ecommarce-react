import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { API_BASE_URL } from "@/lib/api-config";
import { parseJsonResponse } from "@/lib/api-response";
import { readUserIdClaim } from "@/lib/auth-token";

export async function forwardApiRequest(
  path: string,
  init: RequestInit = {},
  options: { authenticated?: boolean; updateSessionToken?: boolean } = {},
) {
  const authenticated = options.authenticated ?? true;
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (authenticated && !token) {
    return NextResponse.json({ message: "Please login first" }, { status: 401 });
  }

  const headers = new Headers(init.headers);
  if (token) headers.set("token", token);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers,
      cache: "no-store",
      signal: init.signal ?? AbortSignal.timeout(20_000),
    });
    let data: unknown;

    try {
      data = await parseJsonResponse<unknown>(response, "The store API returned an invalid response");
    } catch {
      return NextResponse.json(
        { message: "The store API returned an invalid response" },
        { status: 502 },
      );
    }

    if (response.status === 204) {
      return new NextResponse(null, { status: 204 });
    }

    const normalizedData = normalizeUpstreamError(data, response.status);
    const status = response.status >= 500 ? 502 : response.status;
    const nextResponse = NextResponse.json(normalizedData, { status });
    if (response.status === 401) clearSessionCookies(nextResponse);
    if (
      options.updateSessionToken &&
      response.ok &&
      data &&
      typeof data === "object" &&
      "token" in data &&
      typeof data.token === "string"
    ) {
      nextResponse.cookies.set("token", data.token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 7,
      });
    }
    return nextResponse;
  } catch {
    return NextResponse.json(
      { message: "The store API is temporarily unavailable" },
      { status: 502 },
    );
  }
}

function normalizeUpstreamError(_data: unknown, status: number): unknown {
  if (status < 500) return _data;
  // Avoid forwarding framework, proxy, or implementation details to browsers.
  return { message: "The store service is temporarily unavailable. Please try again shortly." };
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

export async function getAuthenticatedUserId() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return undefined;

  // Some successful signin responses omit the user object. The JWT still
  // carries the user ID needed by Route's `/orders/user/:userId` endpoint.
  return readUserIdClaim(token) || cookieStore.get("userId")?.value;
}
