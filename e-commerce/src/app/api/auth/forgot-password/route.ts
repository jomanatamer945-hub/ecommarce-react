import { NextRequest } from "next/server";
import { forwardApiRequest } from "@/lib/server-api";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.email !== "string") {
    return Response.json({ message: "A valid email is required" }, { status: 400 });
  }

  return forwardApiRequest(
    "/auth/forgotPasswords",
    { method: "POST", body: JSON.stringify({ email: body.email }) },
    { authenticated: false },
  );
}
