import { NextRequest } from "next/server";
import { forwardApiRequest } from "@/lib/server-api";

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (
    !body ||
    typeof body.name !== "string" ||
    typeof body.email !== "string" ||
    typeof body.password !== "string" ||
    typeof body.rePassword !== "string" ||
    typeof body.phone !== "string"
  ) {
    return Response.json({ message: "Please complete all registration fields" }, { status: 400 });
  }

  return forwardApiRequest(
    "/auth/signup",
    { method: "POST", body: JSON.stringify(body) },
    { authenticated: false },
  );
}
