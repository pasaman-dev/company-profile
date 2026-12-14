---
version: alpha
name: Pasamandev
description: Sistem desain portal komunitas digital anak nagari Kabupaten Pasaman dengan palet Padi, Teal Khatulistiwa, dan Oranye Aksen pada mode terang maupun gelap.
colors:
  padi: "#EEF1E4"
  surface: "#FFFFFF"
  ink: "#16241E"
  soft: "#52605A"
  teal: "#1F6F5C"
  on-teal: "#FFFFFF"
  teal-soft: "#D6E7DD"
  orange: "#EC7A32"
  orange-text: "#A9490F"
  mist: "#DCE3D0"
  band: "#16241E"
typography:
  sans:
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
  body:
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
    fontSize: "16px"
    lineHeight: "1.6"
    fontWeight: "400"
  lead:
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
    fontSize: "18px"
    lineHeight: "1.6"
    fontWeight: "400"
  heading:
    fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
    fontSize: "36px"
    lineHeight: "1.12"
    fontWeight: "800"
    letterSpacing: "-0.025em"
---

## Overview

Pasamandev menggunakan bahasa visual editorial-komunitas yang tenang, terang, dan berakar pada konteks geografis Kabupaten Pasaman: warna latar padi yang hangat (`--padi`), aksen utama hijau toska khatulistiwa (`--teal`), aksen sekunder oranye seimbang (`--orange`), serta kontur topografi pada bagian hero. Prinsip utamanya adalah hirarki tipografi yang jelas, keterbacaan tinggi pada mode terang dan gelap, serta antarmuka desktop dan seluler yang terasa cepat tanpa hiasan berlebihan.

## Colors

- Gunakan `--padi` sebagai kanvas dasar halaman dan `--surface` sebagai bidang pengangkat konten (kartu, bilah pencarian, modul fitur).
- Gunakan `--teal` untuk tautan aksi utama, penanda aktif navigasi, dan badge kategori utama; pasangkan dengan `--on-teal` ketika teks berada di atas latar `--teal`.
- Cadangkan `--orange` untuk penekanan selektif (progres garis khatulistiwa, indikator fokus `:focus-visible`, garis sapuan hover pada daftar beranda, dan tombol aksi prioritas), dan gunakan `--orange-text` saat menulis teks aksen oranye di atas permukaan netral agar kontras WCAG AA tetap terpenuhi.
- Pertahankan `--band` sebagai blok gelap beraksen tinggi pada bagian penutup/footer untuk memisahkan narasi inti dan ajakan bergabung.

## Themes

Seluruh token warna inti didefinisikan menggunakan fungsi CSS `light-dark()` di `src/styles/global.css` sehingga mengikuti preferensi sistem sekaligus pilihan pengguna melalui tombol tema.

| Token | Mode Terang (`light`) | Mode Gelap (`dark`) | Peran |
| --- | --- | --- | --- |
| `--padi` | `#EEF1E4` | `#101A16` | Latar kanvas utama |
| `--surface` | `#FFFFFF` | `#18241F` | Permukaan kartu, search bar, dan panel |
| `--ink` | `#16241E` | `#ECF0EA` | Teks utama dan kontrol aktif kontras tinggi |
| `--soft` | `#52605A` | `#A3B1AA` | Teks sekunder, metadata, dan keterangan |
| `--teal` | `#1F6F5C` | `#6FC2A6` | Aksen utama, tautan aksi, dan indikator aktif |
| `--on-teal` | `#FFFFFF` | `#0D1B16` | Teks di atas latar `--teal` |
| `--teal-soft` | `#D6E7DD` | `#1F3A31` | Latar pill navigasi aktif dan badge kategori |
| `--orange` | `#EC7A32` | `#F08A4B` | Aksen fokus, progres khatulistiwa, dan CTA band gelap |
| `--orange-text` | `#A9490F` | `#F2A06D` | Teks aksen oranye dengan rasio kontras AA |
| `--line` | `rgba(22, 36, 30, 0.13)` | `rgba(236, 240, 234, 0.14)` | Garis pemisah struktural dan border kartu |
| `--mist` | `#DCE3D0` | `#2B3B33` | Permukaan sekunder halus |
| `--topo` | `rgba(31, 111, 92, 0.11)` | `rgba(111, 194, 166, 0.11)` | Garis kontur topografi pada hero |
| `--band` | `#16241E` | `#0B120F` | Blok gelap `#gabung` dan footer |
| `--img-outline` | `oklch(0 0 0 / 0.1)` | `oklch(1 0 0 / 0.1)` | Garis tepi inset netral 1px pada foto/media |

## Typography

- Gunakan `Plus Jakarta Sans` untuk seluruh antarmuka dengan `line-height` proporsional tanpa satuan (`1.12` pada judul bagian, `1.6` pada teks utama, `1.72` pada isi artikel panjang).
- Terapkan `text-wrap: balance` pada judul (`h1`, `h2`, `h3`, `.tagline`) agar pemotongan baris seimbang, dan `text-wrap: pretty` pada paragraf untuk mencegah satu kata tersisa di baris terakhir.
- Terapkan `font-variant-numeric: tabular-nums` pada angka fakta wilayah, tanggal, metadata acara, penghitung hasil filter, dan penghitung foto lightbox agar lebar digit stabil.
- Pastikan kolom input pencarian mempertahankan ukuran minimal `16px` pada layar sentuh (`pointer: coarse` dan seluler) untuk mencegah auto-zoom iOS Safari.

## Layout

- Kontainer utama `.wrap` dibatasi `1200px` dengan padding horizontal responsif `clamp(20px, 5vw, 48px)` yang tetap menghormati `env(safe-area-inset-left)` dan `env(safe-area-inset-right)`.
- Navigasi adaptif per ukuran layar: bilah atas `.site-header` menampilkan tautan teks mulai `760px`, sedangkan layar sempit di bawah `760px` memindahkan 5 rute utama ke `.bottom-nav` di bagian bawah layar dan menyisakan ruang aman `env(safe-area-inset-bottom)`.
- Grid beradaptasi dengan jumlah konten (`data-count`) pada strip galeri beranda dan halaman galeri agar 1, 2, 3, atau 4 item tersusun penuh tanpa celah kolom kosong.
- Bagian lima fakta wilayah `.story` menggunakan tata letak 2 kolom (dengan item kelima membentang penuh) hingga lebar `1079px`, lalu beralih ke 5 kolom di `1080px` ke atas agar angka tetap muat dalam satu baris.

## Elevation & Depth

- Gunakan border struktural (`1px solid var(--line)`) untuk memisahkan seksi dan baris editorial, sementara kartu konten menambahkan bayangan halus dua lapis (`--shadow-card`) yang sedikit mengangkat pada interaksi hover pointer presisi (`--shadow-card-hover`).
- Bilah header mengambang (`.site-header`) dan modal (`dialog.lightbox`) memakai lapisan terpisah (`::before` untuk backdrop blur header) sehingga perubahan status gulir hanya menganimasikan `opacity` pada kompositor GPU.
- Semua foto dan media non-transparan memakai `outline: 1px solid var(--img-outline)` dengan `outline-offset: -1px` (hitam netral 10% di mode terang, putih netral 10% di mode gelap) agar tepi foto tetap tegas tanpa semburat warna palet.

## Shapes

- Pertahankan kelengkungan konsentris pada wadah bersarang: kartu galeri memiliki `border-radius: 20px` dengan `padding: 10px` dan thumbnail `10px` (`10 + 10 = 20px`); kartu daftar beranda/project memiliki `border-radius: 22px`, inset media `10px`, dan sudut media `12px` (`12 + 10 = 22px`).
- Gunakan kapsul penuh (`999px`) secara konsisten hanya untuk elemen kendali interaktif seperti tombol aksi (`.btn`, `.act`), chip filter (`.chip`), dan input pencarian (`.search`).

## Components

- **Header & Pill Navigasi**: indikator aktif pada `.navlinks` dan `.filter-chips` bergerak dengan `clip-path: inset(...)` berbasis GPU (`.pill-indicator`) tanpa lonjakan ukuran layout, serta tampil langsung di posisi aktif pada render awal.
- **Kontrol Sentuh & Hover**: seluruh aturan `:hover` hanya aktif di dalam `@media (hover: hover) and (pointer: fine)` sehingga tidak meninggalkan status hover menempel di perangkat layar sentuh, sementara `:active` memberi umpan balik tekan cepat (`scale(0.97)`, `140ms var(--ease-out)`).
- **Modal & Live Region**: lightbox galeri dibangun di atas `<dialog>` native dengan `overscroll-behavior: contain`, pengembalian fokus ke kartu pemicu saat ditutup, dan elemen `role="status"` persisten pada setiap halaman daftar berfilter.

## Do's and Don'ts

- **Do**: pertahankan ukuran target sentuh minimal `44px` untuk seluruh tombol, chip filter, item `BottomNav`, dan tautan aksi, serta sertakan tautan `.skip-link` sebagai elemen fokus pertama.
- **Do**: batasi durasi transisi antarmuka di bawah `300ms` dengan kurva `--ease-out` (`cubic-bezier(0.23, 1, 0.32, 1)`), gunakan properti kompositor (`transform`, `opacity`, `clip-path`), dan hormati `@media (prefers-reduced-motion: reduce)`.
- **Don't**: jangan gunakan `ease-in` untuk UI, `scale(0)` sebagai titik awal animasi masuk, `transition: all`, atau animasi properti layout (`width`, `height`, `top`, `left`).
- **Don't**: jangan menonaktifkan zoom viewport (`user-scalable=no` / `maximum-scale=1`), menumpuk gaya `:hover` tanpa media query kemampuan pointer, atau menampilkan em dash (`—`) di salinan antarmuka maupun dokumentasi.
