interface TokenClaims {
  _id?: unknown;
  id?: unknown;
  sub?: unknown;
  userId?: unknown;
  user?: { _id?: unknown; id?: unknown };
}

/** Read an identity claim from the API-issued JWT for routes that need its ID. */
export function readUserIdClaim(token: string): string | undefined {
  const payload = token.split(".")[1];
  if (!payload) return undefined;

  try {
    const claims = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8"),
    ) as TokenClaims;
    const candidates = [
      claims.userId,
      claims._id,
      claims.id,
      claims.sub,
      claims.user?._id,
      claims.user?.id,
    ];

    return candidates.find(
      (value): value is string => typeof value === "string" && value.length > 0,
    );
  } catch {
    return undefined;
  }
}
