import { NextRequest } from "next/server";
import { forwardApiRequest } from "@/lib/server-api";

export function GET() {
  return forwardApiRequest("/wishlist");
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.productId !== "string") {
    return Response.json({ message: "A product ID is required" }, { status: 400 });
  }

  return forwardApiRequest("/wishlist", {
    method: "POST",
    body: JSON.stringify({ productId: body.productId }),
  });
}

export async function DELETE(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body.productId !== "string") {
    return Response.json({ message: "A product ID is required" }, { status: 400 });
  }

  return forwardApiRequest(`/wishlist/${encodeURIComponent(body.productId)}`, {
    method: "DELETE",
  });
}
