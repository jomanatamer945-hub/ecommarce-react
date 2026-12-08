import { NextRequest, NextResponse } from "next/server";
import { forwardApiRequest } from "@/lib/server-api";
import { isShippingAddress } from "@/lib/validation";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ cartId: string }> },
) {
  const { cartId } = await params;
  if (!cartId) {
    return NextResponse.json({ message: "Cart ID is missing" }, { status: 400 });
  }

  const body: unknown = await request.json().catch(() => null);
  if (!isShippingAddress(body)) {
    return NextResponse.json(
      { message: "Address details, phone, and city are required" },
      { status: 400 },
    );
  }

  return forwardApiRequest(`/orders/${encodeURIComponent(cartId)}`, {
    method: "POST",
    body: JSON.stringify({ shippingAddress: body }),
  });
}
