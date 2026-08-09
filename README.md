# 🌱 Minecraft Seed API — Vercel Starter

Starter project untuk API key system yang berjalan di Vercel.

## Fitur

- Generate API key
- SHA-256 ID untuk penyimpanan
- Validasi API key melalui `X-API-Key`
- Revoke API key
- List API key metadata
- Vercel Blob private storage
- Tidak menyimpan raw API key setelah proses generate

## Deploy ke Vercel

### 1. Upload ke GitHub

Upload semua file project ini ke repository GitHub.

### 2. Import ke Vercel

Di Vercel:
- Add New Project
- Import repository GitHub
- Deploy

### 3. Buat Vercel Blob Store

Di project Vercel, buat/Hubungkan **Vercel Blob** dengan akses **Private**.

Vercel Blob digunakan karena filesystem Function tidak cocok untuk penyimpanan data permanen.

### 4. Tambahkan Environment Variable

Di Vercel Project Settings → Environment Variables:

```text
ADMIN_SECRET=buat_password_admin_yang_panjang_dan_acak
```

Contoh membuat secret lokal:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Jangan gunakan contoh secret tersebut sebagai password production.

Jika Blob store menggunakan OIDC Vercel, koneksi store akan menyediakan autentikasi yang diperlukan. Jika project meminta token Blob, ikuti Environment Variables yang diberikan Vercel.

### 5. Redeploy

Setelah environment variable dan Blob terhubung, lakukan redeploy.

Website akan tersedia di:

```text
https://nama-project-kamu.vercel.app
```

## Endpoint

### Generate

```http
POST /api/generate-key
Authorization: Bearer ADMIN_SECRET
Content-Type: application/json

{
  "name": "Website Utama"
}
```

### Test

```http
GET /api/test
X-API-Key: mf_xxxxxxxxx
```

### List

```http
GET /api/list-keys
Authorization: Bearer ADMIN_SECRET
```

### Revoke

```http
POST /api/revoke-key
Authorization: Bearer ADMIN_SECRET
Content-Type: application/json

{
  "id": "SHA256_ID"
}
```

## Catatan

Project ini sengaja baru menangani API key. Belum ada Cubiomes/seed calculation.

Jangan menaruh `ADMIN_SECRET` atau raw API key di kode frontend, GitHub, atau repository publik.
