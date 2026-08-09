import { list, put, get } from "@vercel/blob";
import crypto from "node:crypto";
const PREFIX="seed-api/keys/";
export function json(data,status=200){return Response.json(data,{status,headers:{"Cache-Control":"no-store"}});}
export function randomKey(){return "mf_"+crypto.randomBytes(32).toString("hex");}
export function hashKey(key){return crypto.createHash("sha256").update(key).digest("hex");}
export function requireAdmin(req){return !!process.env.ADMIN_SECRET && req.headers.get("authorization")===`Bearer ${process.env.ADMIN_SECRET}`;}
export function requireApiKey(req){return req.headers.get("x-api-key");}
export async function saveKey(record){await put(`${PREFIX}${record.id}.json`,JSON.stringify(record),{access:"private",addRandomSuffix:false});}
export async function readKey(id){const r=await get(`${PREFIX}${id}.json`,{access:"private",useCache:false});if(!r?.stream)return null;return JSON.parse(await new Response(r.stream).text());}
export async function findKey(raw){if(!raw)return null;const r=await readKey(hashKey(raw));return r&&!r.revoked?r:null;}
export async function listKeys(){const out=[];let cursor;do{const p=await list({prefix:PREFIX,cursor,limit:1000});for(const b of p.blobs){try{const r=await get(b.pathname,{access:"private",useCache:false});if(r?.stream)out.push(JSON.parse(await new Response(r.stream).text()));}catch{}}cursor=p.cursor;if(!p.hasMore)break;}while(true);return out.sort((a,b)=>new Date(b.createdAt)-new Date(a.createdAt));}