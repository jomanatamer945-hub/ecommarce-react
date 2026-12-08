import { NextRequest, NextResponse } from "next/server";
import { forwardApiRequest } from "@/lib/server-api";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function readBody(request: NextRequest): Promise<unknown | null> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export function GET() {
  return forwardApiRequest("/cart");
}

export async function POST(request: NextRequest) {
  const body = await readBody(request);
  if (!isRecord(body) || typeof body.productId !== "string" || !body.productId.trim()) {
    return NextResponse.json({ message: "A product ID is required" }, { status: 400 });
  }

  return forwardApiRequest("/cart", {
    method: "POST",
    body: JSON.stringify({ productId: body.productId.trim() }),
  });
}

export async function PUT(request: NextRequest) {
  const body = await readBody(request);
  if (
    !isRecord(body) ||
    typeof body.productId !== "string" ||
    !body.productId.trim() ||
    typeof body.count !== "number" ||
    !Number.isInteger(body.count) ||
    body.count < 1
  ) {
    return NextResponse.json(
      { message: "A product ID and a positive whole-number quantity are required" },
      { status: 400 },
    );
  }

  return forwardApiRequest(`/cart/${encodeURIComponent(body.productId.trim())}`, {
    method: "PUT",
    body: JSON.stringify({ count: body.count }),
  });
}

export async function DELETE(request: NextRequest) {
  const text = await request.text();
  let body: unknown = {};
  if (text.trim()) {
    try {
      body = JSON.parse(text) as unknown;
    } catch {
      return NextResponse.json({ message: "Request body must be valid JSON" }, { status: 400 });
    }
  }

  if (!isRecord(body)) {
    return NextResponse.json({ message: "Invalid cart request" }, { status: 400 });
  }

  if ("productId" in body) {
    if (typeof body.productId !== "string" || !body.productId.trim()) {
      return NextResponse.json({ message: "A valid product ID is required" }, { status: 400 });
    }
    return forwardApiRequest(`/cart/${encodeURIComponent(body.productId.trim())}`, {
      method: "DELETE",
    });
  }

  // An empty DELETE body is the existing checkout behavior for clearing the cart.
  return forwardApiRequest("/cart", { method: "DELETE" });
}
