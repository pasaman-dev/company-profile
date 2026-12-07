# Dokumentasi Pasamandev v2 ("Pintu Pasaman")

Website company profile & portal informasi **Pasamandev** dibangun sebagai **Static Site** menggunakan **Astro 5**, dikelola melalui **Sveltia CMS** (`/admin`) yang tersimpan langsung di GitHub, dan di-hosting gratis di **Cloudflare Pages**.

## Daftar Panduan

1. [01 — Arsitektur & Pengembangan Lokal](01-arsitektur-dan-pengembangan.md)
   Struktur folder proyek, skema konten Astro, cara menjalankan di lokal, serta cara menguji Sveltia CMS secara lokal tanpa server backend.
2. [02 — Deploy ke Cloudflare Pages & Setup Login CMS](02-deploy-cloudflare-pages.md)
   Langkah menghubungkan repository GitHub ke Cloudflare Pages, membuat GitHub OAuth App, mengisi environment variables, dan mengaktifkan `/admin`.
3. [03 — Penyimpanan Media dengan Cloudflare R2](03-media-cloudflare-r2.md)
   Panduan kapan cukup memakai penyimpanan bawaan Git/Pages dan kapan serta bagaimana memanfaatkan Cloudflare R2 (Free Tier 10 GB) jika foto galeri semakin banyak.
