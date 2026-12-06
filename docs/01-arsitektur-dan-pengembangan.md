# 01 — Arsitektur & Pengembangan Lokal

## Ringkasan Stack

- **Frontend / Generator**: Astro 5 (`output: 'static'`) — menghasilkan HTML/CSS/JS statis tanpa server PHP/database.
- **CMS (Git-based)**: Sveltia CMS di `/admin` — mengedit file JSON & Markdown di folder `src/content/` lalu langsung commit ke GitHub.
- **Auth OAuth**: Cloudflare Pages Functions (`functions/api/auth.ts` & `functions/api/callback.ts`).
- **Hosting & CDN**: Cloudflare Pages (Free tier).

## Struktur Folder

```text
landing_page/
├── functions/api/
│   ├── auth.ts                 # Endpoint login GitHub OAuth
│   └── callback.ts             # Callback GitHub OAuth untuk Sveltia CMS
├── public/
│   ├── admin/
│   │   ├── index.html          # Halaman UI Sveltia CMS (/admin)
│   │   └── config.yml          # Skema koleksi & konfigurasi repo GitHub
│   ├── images/
│   │   ├── brand/              # Logo & belahan pintu animasi hero
│   │   ├── gallery/            # Ilustrasi/foto galeri bawaan
│   │   └── uploads/            # Folder upload gambar dari Sveltia CMS
│   └── _headers                # Header keamanan & cache Cloudflare Pages
├── src/
│   ├── components/             # Header, Footer, DoorIcon
│   ├── content/
│   │   ├── site/               # settings.json (tautan CTA, sosmed) & facts.json
│   │   ├── doors/              # 5 pintu direktori (Pemerintahan, Kesehatan, Wisata, Kabar, Data)
│   │   ├── kecamatan/          # Data 12 kecamatan (koordinat, deskripsi, sorotan)
│   │   ├── projects/           # Koleksi Markdown project komunitas
│   │   ├── articles/           # Koleksi Markdown artikel
│   │   └── gallery/            # Koleksi Markdown foto galeri
│   ├── data/
│   │   ├── pasaman-map.ts      # Path SVG peta 12 kecamatan & kontur topografi
│   │   └── labels.ts           # Label status, tipe project, kategori, format tanggal
│   ├── layouts/BaseLayout.astro
│   ├── pages/                  # Beranda, /project, /artikel, /galeri, /404
│   ├── styles/global.css       # Design system, container queries, light/dark mode
│   └── content.config.ts       # Skema Zod Astro Content Collections
├── astro.config.mjs
├── wrangler.toml
└── package.json
```

## Menjalankan di Lokal

Pastikan Node.js v20+ terpasang:

```bash
npm install
npm run dev
```

Situs akan berjalan di `http://localhost:4321`.

Perintah verifikasi sebelum push:

```bash
npm run check   # Cek tipe TypeScript & skema Astro
npm run build   # Build static output ke folder dist/
npm run preview # Pratinjau hasil build statis
```

## Menguji Sveltia CMS Secara Lokal

Saat menjalankan `npm run dev` dan membuka `http://localhost:4321/admin`:

- Gunakan browser berbasis Chromium (**Chrome / Edge**).
- Sveltia CMS menyediakan tombol **"Work with Local Repository"** sehingga Anda bisa memilih folder `landing_page` langsung dari disk lokal dan mengedit konten tanpa perlu login GitHub atau server backend.
- Perubahan yang Anda simpan lewat mode lokal langsung menulis ke `src/content/` dan memicu live-reload di `astro dev`.
