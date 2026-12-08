import { NextResponse } from "next/server";
import { forwardApiRequest, getAuthenticatedUserId } from "@/lib/server-api";

export async function GET() {
  const userId = await getAuthenticatedUserId();
  if (!userId) {
    return NextResponse.json(
      { message: "Please sign in again to view your orders" },
      { status: 401 },
    );
  }

  return forwardApiRequest(`/orders/user/${encodeURIComponent(userId)}`);
}
