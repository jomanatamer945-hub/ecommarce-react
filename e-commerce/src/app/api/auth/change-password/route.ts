import { NextRequest } from "next/server";
import { forwardApiRequest } from "@/lib/server-api";

export async function PUT(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (
    !body ||
    typeof body.currentPassword !== "string" ||
    typeof body.password !== "string" ||
    typeof body.rePassword !== "string"
  ) {
    return Response.json({ message: "All password fields are required" }, { status: 400 });
  }

  return forwardApiRequest("/users/changeMyPassword", {
    method: "PUT",
    body: JSON.stringify(body),
  }, { updateSessionToken: true });
}
