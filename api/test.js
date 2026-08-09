import { findKey, json, requireApiKey } from "./_lib.js";

export async function GET(request) {
  const rawKey = requireApiKey(request);

  if (!rawKey) {
    return json({ error: "Missing X-API-Key header" }, 401);
  }

  const record = await findKey(rawKey);

  if (!record) {
    return json({ error: "Invalid or revoked API key" }, 403);
  }

  return json({
    success: true,
    message: "API key is valid.",
    keyName: record.name,
    createdAt: record.createdAt,
  });
}