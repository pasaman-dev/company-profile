# 01 — Arsitektur & Pengembangan Lokal

## Ringkasan Stack

- **Frontend / Generator**: Astro 5 (`output: 'static'`), menghasilkan HTML/CSS/JS statis tanpa server PHP/database.
- **CMS (Git-based)**: Sveltia CMS di `/admin`, mengedit file JSON & Markdown di folder `src/content/` lalu langsung commit ke GitHub.
- **Auth OAuth**: Cloudflare Workers (`worker/index.ts`) serta Cloudflare Pages Functions (`functions/api/auth.ts` & `functions/api/callback.ts`).
- **Hosting & CDN**: Cloudflare Workers dengan Static Assets (utama) atau Cloudflare Pages.

## Struktur Folder

```text
landing_page/
├── .agents/skills/             # Skill desain UI/UX & filter anti-slop untuk agen AI
├── docs/                       # Panduan arsitektur, deploy, R2, dan desain UI/UX
├── functions/api/
│   ├── auth.ts                 # Endpoint login GitHub OAuth (Cloudflare Pages)
│   └── callback.ts             # Callback GitHub OAuth untuk Sveltia CMS (Cloudflare Pages)
├── public/
│   ├── admin/
│   │   └── config.yml          # Skema koleksi & konfigurasi repo GitHub
│   ├── images/
│   │   ├── brand/              # Logo & belahan pintu animasi hero
│   │   ├── gallery/            # Ilustrasi/foto galeri bawaan
│   │   └── uploads/            # Folder upload gambar dari Sveltia CMS
│   └── _headers                # Header keamanan & cache Cloudflare
├── src/
│   ├── components/             # Header, BottomNav, Footer
│   ├── content/
│   │   ├── site/               # settings.json, about.json, facts.json
│   │   ├── projects/           # Koleksi Markdown project komunitas
│   │   ├── events/             # Koleksi Markdown kegiatan & agenda
│   │   ├── articles/           # Koleksi Markdown artikel
│   │   └── gallery/            # Koleksi Markdown foto galeri
│   ├── data/
│   │   ├── topo.ts             # Path SVG kontur topografi hero
│   │   └── labels.ts           # Label status, tipe project, kategori, format tanggal
│   ├── layouts/BaseLayout.astro
│   ├── pages/                  # Beranda, /project, /kegiatan, /artikel, /galeri, /tentang, /admin, /404
│   ├── styles/global.css       # Design system, responsive layout, light/dark mode
│   └── content.config.ts       # Skema Zod Astro Content Collections
├── worker/index.ts             # Entry worker OAuth & rate-limit (Cloudflare Workers)
├── astro.config.mjs
├── DESIGN.md                   # Token & pedoman visual resmi Pasamandev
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
