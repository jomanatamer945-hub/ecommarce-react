export function isShippingAddress(
  value: unknown,
): value is { details: string; phone: string; city: string } {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;

  const address = value as Record<string, unknown>;
  return ["details", "phone", "city"].every(
    (key) => typeof address[key] === "string" && address[key].trim().length > 0,
  );
}
