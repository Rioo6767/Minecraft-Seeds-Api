import { hashKey, json, randomKey, requireAdmin, saveKey } from "./_lib.js";

export async function POST(request) {
  if (!requireAdmin(request)) {
    return json({ error: "Unauthorized" }, 401);
  }

  const body = await request.json().catch(() => ({}));
  const name = typeof body.name === "string" && body.name.trim()
    ? body.name.trim().slice(0, 80)
    : "Unnamed";

  const rawKey = randomKey();
  const id = hashKey(rawKey);

  const record = {
    id,
    name,
    createdAt: new Date().toISOString(),
    revoked: false,
  };

  await saveKey(record);

  // The raw API key is intentionally returned only once.
  return json({
    success: true,
    key: rawKey,
    name,
    createdAt: record.createdAt,
  }, 201);
}

export async function OPTIONS() {
  return new Response(null, { status: 204 });
}