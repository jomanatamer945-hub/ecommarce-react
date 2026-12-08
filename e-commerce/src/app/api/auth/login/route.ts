import { NextResponse } from "next/server";
import { API_BASE_URL } from "@/lib/api-config";
import { parseJsonResponse } from "@/lib/api-response";
import { readUserIdClaim } from "@/lib/auth-token";

interface LoginApiResponse {
  message?: string;
  token?: string;
  user?: { _id?: string; id?: string };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (
    !isRecord(body) ||
    typeof body.email !== "string" ||
    typeof body.password !== "string" ||
    !body.email.trim() ||
    !body.password
  ) {
    return NextResponse.json(
      { message: "Please enter your email and password" },
      { status: 400 },
    );
  }

  let apiResponse: Response;
  try {
    apiResponse = await fetch(`${API_BASE_URL}/auth/signin`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: body.email.trim(),
        password: body.password,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
  } catch (error) {
    // Keep network details in the server log; never send internal URLs or stack
    // information to the browser.
    console.error("Login service connection failed:", error);
    return NextResponse.json(
      { message: "Could not connect to the login service. Check your connection and try again." },
      { status: 502 },
    );
  }

  let data: LoginApiResponse | undefined;
  try {
    data = await parseJsonResponse<LoginApiResponse | undefined>(
      apiResponse,
      "The login service returned an invalid response",
    );
  } catch {
    return NextResponse.json(
      { message: "The login service returned an invalid response. Please try again later." },
      { status: 502 },
    );
  }

  if (!apiResponse.ok) {
    if (apiResponse.status >= 500) {
      console.error("Login service returned an upstream server error:", apiResponse.status);
      return NextResponse.json(
        { message: "The login service is temporarily unavailable. Please try again shortly." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      {
        message:
          data?.message ||
          (apiResponse.status === 401
            ? "The email or password is incorrect."
            : "The login request could not be completed."),
      },
      { status: apiResponse.status },
    );
  }

  if (!data?.token) {
    return NextResponse.json(
      { message: "The login service did not return a session token. Please try again later." },
      { status: 502 },
    );
  }

  const response = NextResponse.json({
    message: data.message,
    user: data.user,
  });
  const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  };

  response.cookies.set("token", data.token, cookieOptions);
  const userId = data.user?._id || data.user?.id || readUserIdClaim(data.token);
  if (userId) {
    response.cookies.set("userId", userId, cookieOptions);
  } else {
    response.cookies.set("userId", "", { ...cookieOptions, maxAge: 0 });
  }

  return response;
}
