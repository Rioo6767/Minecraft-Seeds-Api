import { json, requireAdmin, listKeys } from "./_lib.js";

export async function GET(request) {
  if (!requireAdmin(request)) {
    return json({ error: "Unauthorized" }, 401);
  }

  const keys = await listKeys();

  return json({
    keys: keys.map(({ id, name, createdAt, revoked, revokedAt }) => ({
      id,
      name,
      createdAt,
      revoked,
      revokedAt: revokedAt || null,
    })),
  });
}