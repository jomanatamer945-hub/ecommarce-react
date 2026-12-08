import { NextRequest } from "next/server";
import { forwardApiRequest } from "@/lib/server-api";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.resetCode !== "string") {
    return Response.json({ message: "A reset code is required" }, { status: 400 });
  }

  return forwardApiRequest(
    "/auth/verifyResetCode",
    { method: "POST", body: JSON.stringify({ resetCode: body.resetCode }) },
    { authenticated: false },
  );
}
