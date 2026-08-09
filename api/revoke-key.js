import { json, requireAdmin, revokeKey } from "./_lib.js";

export async function POST(request) {
  if (!requireAdmin(request)) {
    return json({ error: "Unauthorized" }, 401);
  }

  const body = await request.json().catch(() => ({}));
  const id = typeof body.id === "string" ? body.id : "";

  if (!id) return json({ error: "Missing key id" }, 400);

  const record = await revokeKey(id);

  if (!record) return json({ error: "Key not found" }, 404);

  return json({
    success: true,
    id: record.id,
    revoked: true,
    revokedAt: record.revokedAt,
  });
}