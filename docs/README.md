# Dokumentasi Pasamandev

Website komunitas digital **Pasamandev** dibangun sebagai **Static Site** menggunakan **Astro 5**, dikelola melalui **Sveltia CMS** (`/admin`) yang tersimpan langsung di GitHub, dan di-hosting di **Cloudflare Workers** (serta tetap kompatibel dengan **Cloudflare Pages**).

## Daftar Panduan

1. [01 - Arsitektur & Pengembangan Lokal](01-arsitektur-dan-pengembangan.md)
   Struktur folder proyek, skema konten Astro, cara menjalankan di lokal, serta cara menguji Sveltia CMS secara lokal tanpa server backend.
2. [02 - Deploy ke Cloudflare Pages & Setup Login CMS](02-deploy-cloudflare-pages.md)
   Langkah menghubungkan repository GitHub ke Cloudflare Workers/Pages, membuat GitHub OAuth App, mengisi environment variables, dan mengaktifkan `/admin`.
3. [03 - Penyimpanan Media dengan Cloudflare R2](03-media-cloudflare-r2.md)
   Panduan kapan cukup memakai penyimpanan bawaan Git/Cloudflare dan kapan serta bagaimana memanfaatkan Cloudflare R2 (Free Tier 10 GB) jika foto galeri semakin banyak.
4. [04 - Panduan Desain Sistem, UI/UX, & Skill AI](04-panduan-desain-dan-uiux.md)
   Ringkasan sistem desain di [DESIGN.md](../DESIGN.md), standar desktop/mobile dan aksesibilitas, catatan perbaikan UI/UX terbaru, serta daftar skill desain AI di `.agents/skills/`.
