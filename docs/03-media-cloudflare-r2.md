# 03 — Penyimpanan Media dengan Cloudflare R2

## Kapan Cukup Pakai Git + Cloudflare Pages?

Secara bawaan, gambar yang di-upload lewat `/admin` disimpan di `public/images/uploads/` di repo GitHub dan ditayangkan langsung oleh CDN Cloudflare Pages.

Ini sudah sangat ideal dan nol konfigurasi selama:
- Jumlah gambar masih puluhan hingga ratusan file berukuran wajar (WebP/JPEG terkompresi < 500 KB per foto).
- Total ukuran file di Cloudflare Pages masih jauh di bawah batas paket gratis (Cloudflare Pages mengizinkan hingga 20.000 file dan ukuran per file hingga 25 MiB).

---

## Kapan Pindah ke Cloudflare R2?

Gunakan **Cloudflare R2** (paket gratis: **10 GB penyimpanan**, **1 juta operasi Class A / 10 juta Class B per bulan**, dan **0 biaya egress/bandwidth**) apabila:
- Koleksi foto galeri/artikel mulai mencapai ratusan MB hingga GB agar repository GitHub tetap ringan saat di-clone.
- Anda ingin URL media terpisah di subdomain khusus seperti `https://media.pasamandev.id/...`.

---

## Cara Menghubungkan Bucket R2 sebagai CDN Media

1. Di Cloudflare Dashboard → **R2 Object Storage** → **Create bucket** (misal nama: `pasamandev-media`).
2. Masuk ke tab **Settings** pada bucket → bagian **Public Access → Custom Domains** → klik **Connect Domain** dan masukkan `media.pasamandev.id` (DNS otomatis dibuat jika domain dikelola di Cloudflare).
3. Upload foto beresolusi tinggi ke bucket R2 (melalui dashboard Cloudflare, `wrangler r2 object put`, atau S3 client seperti Cyberduck/Rclone).
4. Di Sveltia CMS (`/admin`) maupun file Markdown (`src/content/projects/`, `src/content/articles/`, `src/content/gallery/`), Anda cukup mengisi field gambar dengan URL publik dari R2, contoh:
   ```yaml
   image: "https://media.pasamandev.id/galeri/workshop-2026.webp"
   ```

Dengan cara ini:
- Semua aset tetap disajikan dari jaringan edge Cloudflare dengan kecepatan tinggi dan biaya **Rp0**.
- Repository GitHub tetap bersih dan cepat di-build oleh Cloudflare Pages.
