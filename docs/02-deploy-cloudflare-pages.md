# 02 — Deploy ke Cloudflare (Workers & Pages) & Setup Login CMS

Dengan arsitektur ini, Anda **tidak perlu** menyewa atau membebani VPS Dokploy untuk website company profile. Setiap kali ada `git push` atau perubahan konten dari `/admin`, Cloudflare otomatis mem-build ulang dan menayangkannya ke CDN global.

---

## 1. Deploy Situs di Cloudflare

Dashboard Cloudflare terbaru menggunakan **Cloudflare Workers (Workers Builds)** secara default saat membuat project dari Git. Proyek ini sudah dikonfigurasi di [wrangler.toml](../wrangler.toml) dan [worker/index.ts](../worker/index.ts) agar `npx wrangler deploy` langsung berjalan mulus.

### Opsi Utama: Cloudflare Workers (Workers Builds)

1. Buka [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Import a repository** (GitHub).
2. Pilih repository `pasaman-dev/company-profile` dan branch produksi (`main`).
3. Isi pengaturan build:
   - **Build command**: `npm run build`
   - **Deploy command**: `npx wrangler deploy`
4. *(Opsional)* Tambahkan Build environment variable `SITE_URL` = `https://pasamandev.com`.
5. Klik **Deploy**. Setelah selesai, situs aktif di `https://pasamandev-landing-page.<subdomain>.workers.dev` dan Anda bisa menambahkan **Custom Domain** pada menu **Settings → Domains & Routes**.

### Alternatif: Cloudflare Pages (Klasik)

Jika Anda secara khusus membuat proyek bertipe **Pages** (tab *Looking to deploy Pages?*):
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Deploy command** *(jika menggunakan CLI/Git action)*: `npx wrangler pages deploy dist` (bukan `wrangler deploy`). Endpoint OAuth di folder `functions/api/` otomatis aktif di Pages.

---

## 2. Panduan Lengkap Membuat GitHub Client ID & Client Secret untuk Login CMS (`/admin`)

Sveltia CMS di `/admin` menggunakan autentikasi GitHub agar setiap perubahan dari halaman admin langsung tersimpan sebagai commit di repository GitHub. Endpoint OAuth `/api/auth` dan `/api/callback` sudah tersedia (melalui [worker/index.ts](../worker/index.ts) untuk Cloudflare Workers, maupun [functions/api/auth.ts](../functions/api/auth.ts) & [functions/api/callback.ts](../functions/api/callback.ts) untuk Cloudflare Pages).

### Langkah A — Buka Pengaturan OAuth Apps di GitHub

Pilih salah satu lokasi di bawah sesuai kepemilikan repository:

- **Jika repo berada di Organisasi `pasaman-dev`** *(disarankan untuk tim)*:
  1. Buka halaman organisasi di GitHub → **Settings**.
  2. Di sidebar kiri bagian paling bawah, klik **Developer settings** → **OAuth Apps**.
  3. Klik tombol **New Org OAuth App** (atau **Register an application**).
- **Jika repo berada di akun pribadi Anda**:
  1. Klik foto profil di pojok kanan atas GitHub → **Settings**.
  2. Scroll ke bawah di sidebar kiri, klik **Developer settings**.
  3. Pilih **OAuth Apps** → klik **New OAuth App** (atau **Register a new application**).

> **Catatan:** Pastikan Anda memilih **OAuth Apps**, bukan *GitHub Apps*.

### Langkah B — Isi Form Pendaftaran OAuth App

Isi setiap kolom pada halaman **Register a new OAuth application** dengan teliti:

| Kolom Form | Contoh Nilai (Custom Domain) | Contoh Nilai (Sementara `*.pages.dev`) |
| --- | --- | --- |
| **Application name** | `Pasamandev CMS` | `Pasamandev CMS (Staging)` |
| **Homepage URL** | `https://pasamandev.com` | `https://pasamandev-landing-page.pages.dev` |
| **Application description** | `CMS untuk portal Pasamandev` *(opsional)* | `CMS untuk portal Pasamandev` *(opsional)* |
| **Authorization callback URL** | `https://pasamandev.com/api/callback` | `https://pasamandev-landing-page.pages.dev/api/callback` |

Aturan penting untuk **Authorization callback URL**:
- Harus sama persis dengan domain yang Anda buka di browser saat mengakses `/admin` (termasuk `https://` dan tanpa trailing slash `/` di akhir `/api/callback`).
- Satu GitHub OAuth App hanya bisa memiliki **1 Authorization callback URL**. Jika Anda ingin punya staging (`*.pages.dev`) dan produksi (`https://pasamandev.com`) sekaligus, buatlah **2 OAuth App** terpisah di GitHub (satu untuk **Preview**, satu untuk **Production**).

Klik **Register application**.

### Langkah C — Ambil Client ID dan Buat Client Secret

Setelah aplikasi terdaftar, GitHub akan membuka halaman detail aplikasi tersebut:

1. **Salin Client ID**:
   - Di bagian atas halaman, Anda langsung melihat **Client ID** (deretan karakter seperti `Ov23li...`). Simpan nilai ini.
2. **Generate Client Secret**:
   - Di bagian **Client secrets**, klik tombol **Generate a new client secret**.
   - GitHub kemungkinan meminta verifikasi password/2FA (passkey/authenticator).
   - Segera **salin dan simpan Client Secret** yang muncul ke tempat aman (atau langsung tempel ke Cloudflare Pages).
   - **Penting:** GitHub hanya menampilkan nilai Client Secret **satu kali saja** saat baru dibuat. Jika halaman sudah ditutup sebelum disalin, Anda harus membuat secret baru lagi (**Generate a new client secret**).
   - Jangan pernah menaruh `GITHUB_CLIENT_SECRET` di file repo Git atau di `public/admin/config.yml`.

### Langkah D — Masukkan ke Environment Variables Cloudflare

1. Buka [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → pilih proyek Anda.
2. Masuk ke **Settings** → **Variables and Secrets** (atau **Environment variables**).
3. Tambahkan dua variabel berikut pada environment **Production** (jika memakai Cloudflare Workers, bagian ini berada pada **Runtime** variables & secrets):
   - Variable name: `GITHUB_CLIENT_ID` → Value: *tempel Client ID* → pilih type **Text** (atau **Secret**).
   - Variable name: `GITHUB_CLIENT_SECRET` → Value: *tempel Client Secret* → pilih type **Secret** *(agar terenkripsi dan tidak tampil di log/dashboard)*.
4. *(Opsional)* Jika Anda memakai domain/branch preview (`*.pages.dev` atau preview URL), tambahkan juga variabel untuk **Preview** menggunakan Client ID & Secret dari OAuth App staging.
5. **Wajib redeploy:** Masuk ke tab **Deployments** → klik **Retry deployment** (atau push commit baru) agar Worker/Pages Functions membaca variabel terbaru.

### Langkah E — Sesuaikan `public/admin/config.yml`

Pastikan konfigurasi di [public/admin/config.yml](../public/admin/config.yml) cocok dengan domain dan branch aktif Anda:

```yaml
backend:
  name: github
  repo: pasaman-dev/company-profile
  branch: main          # gunakan pasamandev-v2 jika branch utama belum di-merge
  base_url: https://pasamandev.com
  auth_endpoint: api/auth
```

- Jika Anda masih menguji di URL `*.pages.dev`, sementara ubah `base_url` menjadi `https://<nama-proyek>.pages.dev` lalu commit & push.
- Saat sudah pindah ke custom domain `https://pasamandev.com`, perbarui:
  1. **Homepage URL** & **Authorization callback URL** di GitHub OAuth App menjadi `https://pasamandev.com` dan `https://pasamandev.com/api/callback`.
  2. `base_url` di [public/admin/config.yml](../public/admin/config.yml) menjadi `https://pasamandev.com`.
  3. `SITE_URL` di Cloudflare Pages Environment Variables menjadi `https://pasamandev.com`.

Setelah semua terpasang, buka `https://pasamandev.com/admin` → klik **Sign in with GitHub** → klik **Authorize**.

> **Catatan akses editor:** Siapa pun yang diberi akses **Write** pada repository `pasaman-dev/company-profile` di GitHub dapat login ke `/admin` dan mengelola konten.

### Troubleshooting Login CMS

| Gejala / Pesan Error | Penyebab | Solusi |
| --- | --- | --- |
| `redirect_uri_mismatch` dari GitHub | Domain di browser tidak sama persis dengan **Authorization callback URL** di GitHub OAuth App | Pastikan callback URL di GitHub tertulis persis `https://<domain-anda>/api/callback` dan `base_url` di `config.yml` memakai domain yang sama |
| `Missing GITHUB_CLIENT_ID environment variable` | Variabel belum diisi di Cloudflare Pages atau belum redeploy setelah menambahkan variabel | Isi `GITHUB_CLIENT_ID` & `GITHUB_CLIENT_SECRET` di **Production**, lalu jalankan **Retry deployment** |
| `State OAuth tidak valid atau kedaluwarsa` | Cookie `oauth_state` diblokir atau jeda login lebih dari 10 menit | Pastikan situs dibuka lewat `https://`, izinkan cookie untuk domain sendiri, lalu ulangi login dari `/admin` |
| Berhasil login, tapi gagal menyimpan perubahan | Akun GitHub yang login belum punya hak akses **Write** ke repo | Tambahkan akun tersebut sebagai collaborator dengan role **Write** di repo GitHub `pasaman-dev/company-profile` |

---

## 3. Fitur Free Cloudflare Lain yang Bisa Langsung Diaktifkan

- **Cloudflare Web Analytics**: Di dashboard Cloudflare → **Analytics & Logs** → **Web Analytics**, aktifkan untuk domain Anda (otomatis disuntikkan bila DNS diproxy Cloudflare, tanpa cookie banner).
- **HTTPS & Auto Minify / Brotli**: Aktif otomatis di semua paket Free Cloudflare.
