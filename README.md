# Minecraft Seed API V2

This version adds the `/api/structures` contract and a Cubiomes WebAssembly interface.

## Important
The actual `cubiomes.wasm` binary is NOT included yet. The API will return HTTP 501 until a compatible binary is placed at:

`public/wasm/cubiomes.wasm`

This is deliberate: Cubiomes is a C library, so an arbitrary WASM file would not provide correct Minecraft generation.

## Deploy
1. Replace your old GitHub project with these files (or create a new repository).
2. Import/redeploy on Vercel.
3. Keep the existing private Vercel Blob store connected.
4. Keep `ADMIN_SECRET` in Vercel Environment Variables.
5. Redeploy.

## Endpoint
`GET /api/structures?seed=123456789&type=village&version=1.21&radius=5000`

Header:
`X-API-Key: mf_xxxxxxxxx`

Once the real Cubiomes WASM adapter is installed, response format is:
`{"success":true,"engine":"cubiomes-wasm","seed":"123456789","version":"1.21","type":"village","radius":5000,"locations":[{"x":245,"z":-180}]}`

See `public/wasm/README.md` for the exact ABI.

Cubiomes: https://github.com/Cubitect/cubiomes
