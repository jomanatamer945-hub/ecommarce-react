import { NextRequest } from "next/server";
import { forwardApiRequest } from "@/lib/server-api";

export async function PUT(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (
    !body ||
    typeof body.email !== "string" ||
    typeof body.newPassword !== "string"
  ) {
    return Response.json({ message: "Email and new password are required" }, { status: 400 });
  }

  return forwardApiRequest(
    "/auth/resetPassword",
    {
      method: "PUT",
      body: JSON.stringify({ email: body.email, newPassword: body.newPassword }),
    },
    { authenticated: false },
  );
}
