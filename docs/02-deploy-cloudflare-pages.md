# 02 — Deploy ke Cloudflare Pages & Setup Login CMS

Dengan arsitektur ini, Anda **tidak perlu** menyewa atau membebani VPS Dokploy untuk website company profile. Setiap kali ada `git push` atau perubahan konten dari `/admin`, Cloudflare Pages otomatis mem-build ulang dan menayangkannya ke CDN global.

---

## 1. Deploy Situs ke Cloudflare Pages

1. Buka [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → tab **Pages** → **Connect to Git**.
2. Pilih repository GitHub `pasaman-dev/company-profile`.
3. Pilih branch produksi (misalnya `main`, atau `pasamandev-v2` jika belum di-merge).
4. Isi pengaturan build:
   - **Framework preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. Tambahkan environment variable (opsional jika sudah memakai custom domain):
   - `SITE_URL` = `https://pasamandev.id` (sesuaikan dengan domain Anda).
6. Klik **Save and Deploy**. Dalam ~1 menit situs sudah live di `*.pages.dev`.
7. Pasang **Custom Domain** di menu **Custom domains** pada proyek Pages tersebut (otomatis mendapat SSL).

---

## 2. Aktifkan Login GitHub untuk Sveltia CMS (`/admin`)

Endpoint OAuth sudah tersedia di `functions/api/auth.ts` dan `functions/api/callback.ts` (otomatis dijalankan oleh Cloudflare Pages Functions secara gratis).

### Langkah A — Buat GitHub OAuth App

1. Buka GitHub → **Settings** (atau Settings Organisasi `pasaman-dev`) → **Developer settings** → **OAuth Apps** → **New OAuth App**.
2. Isi form:
   - **Application name**: `Pasamandev CMS`
   - **Homepage URL**: `https://pasamandev.id` *(ganti sesuai domain Pages Anda)*
   - **Authorization callback URL**: `https://pasamandev.id/api/callback`
3. Klik **Register application**, lalu salin **Client ID** dan buat **Client Secret**.

### Langkah B — Isi Environment Variables di Cloudflare Pages

1. Buka proyek di Cloudflare Pages → **Settings** → **Environment variables**.
2. Tambahkan dua variabel berikut pada **Production** (dan **Preview** bila ingin menguji di branch preview):
   - `GITHUB_CLIENT_ID` = `<Client ID dari GitHub>`
   - `GITHUB_CLIENT_SECRET` = `<Client Secret dari GitHub>` *(centang Encrypt)*
3. Lakukan **Retry deployment** (atau push commit baru) agar fungsi `/api/auth` dan `/api/callback` membaca variabel baru tersebut.

### Langkah C — Sesuaikan `public/admin/config.yml`

Pastikan nilai berikut di [public/admin/config.yml](../public/admin/config.yml) sesuai dengan lingkungan produksi Anda:

```yaml
backend:
  name: github
  repo: pasaman-dev/company-profile
  branch: main          # ganti ke main setelah branch pasamandev-v2 di-merge
  base_url: https://pasamandev.id
  auth_endpoint: api/auth
```

Setelah itu buka `https://pasamandev.id/admin` → klik **Sign in with GitHub**. Setiap perubahan yang disimpan di `/admin` otomatis menjadi commit di GitHub dan langsung memicu deploy ulang di Cloudflare Pages.

> **Catatan akses editor:** Siapa pun yang diberi akses **Write** pada repository `pasaman-dev/company-profile` di GitHub dapat login ke `/admin` dan mengelola konten.

---

## 3. Fitur Free Cloudflare Lain yang Bisa Langsung Diaktifkan

- **Cloudflare Web Analytics**: Di dashboard Cloudflare → **Analytics & Logs** → **Web Analytics**, aktifkan untuk domain Anda (otomatis disuntikkan bila DNS diproxy Cloudflare, tanpa cookie banner).
- **HTTPS & Auto Minify / Brotli**: Aktif otomatis di semua paket Free Cloudflare.
