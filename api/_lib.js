import { list, put, get, del } from "@vercel/blob";
import crypto from "node:crypto";

const PREFIX = "seed-api/keys/";

export function json(data, status = 200) {
  return Response.json(data, { status });
}

export function randomKey() {
  return "mf_" + crypto.randomBytes(32).toString("hex");
}

export function hashKey(key) {
  return crypto.createHash("sha256").update(key).digest("hex");
}

export function requireAdmin(request) {
  const supplied = request.headers.get("authorization") || "";
  const expected = process.env.ADMIN_SECRET;

  if (!expected || supplied !== `Bearer ${expected}`) {
    return false;
  }
  return true;
}

export function requireApiKey(request) {
  const key = request.headers.get("x-api-key");
  return key || null;
}

export async function saveKey(record) {
  await put(`${PREFIX}${record.id}.json`, JSON.stringify(record), {
    access: "private",
    addRandomSuffix: false,
  });
}

export async function readKey(id) {
  const result = await get(`${PREFIX}${id}.json`, { access: "private", useCache: false });
  if (!result || !result.stream) return null;
  const text = await new Response(result.stream).text();
  return JSON.parse(text);
}

export async function findKey(rawKey) {
  const id = hashKey(rawKey);
  const record = await readKey(id);
  if (!record || record.revoked) return null;
  return record;
}

export async function listKeys() {
  const items = [];
  let cursor;

  do {
    const page = await list({
      prefix: PREFIX,
      cursor,
      limit: 1000,
    });

    for (const blob of page.blobs) {
      try {
        const result = await get(blob.pathname, { access: "private", useCache: false });
        if (result?.stream) {
          const text = await new Response(result.stream).text();
          items.push(JSON.parse(text));
        }
      } catch {}
    }

    cursor = page.cursor;
    if (!page.hasMore) break;
  } while (true);

  return items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function revokeKey(id) {
  const record = await readKey(id);
  if (!record) return null;
  record.revoked = true;
  record.revokedAt = new Date().toISOString();
  await saveKey(record);
  return record;
}