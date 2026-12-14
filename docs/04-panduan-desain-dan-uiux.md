# 04: Panduan Desain Sistem, UI/UX, & Skill AI

Dokumen ini merangkum sistem desain **Pasamandev**, standar interaksi desktop dan seluler, ringkasan perbaikan UI/UX terbaru, serta daftar skill desain AI yang terpasang di repositori ini.

Referensi utama token dan aturan teknis desain berada di [DESIGN.md](../DESIGN.md) dan diimplementasikan langsung di [src/styles/global.css](../src/styles/global.css) serta [src/layouts/BaseLayout.astro](../src/layouts/BaseLayout.astro).

---

## 1. Identitas Visual & Sistem Token

Pasamandev memakai gaya editorial komunitas yang bersumber dari konteks Kabupaten Pasaman: hangat, ringkas, mudah dipindai, dan bekerja identik di mode terang maupun mode gelap via `light-dark()`.

- **Palet Inti**:
  - `--padi` (`#EEF1E4` terang / `#101A16` gelap): warna kanvas halaman yang lembut di mata.
  - `--surface` (`#FFFFFF` terang / `#18241F` gelap): permukaan kartu, search bar, dan kotak fitur.
  - `--teal` (`#1F6F5C` terang / `#6FC2A6` gelap): aksen primer untuk tautan aksi, navigasi aktif, dan kategori utama.
  - `--orange` (`#EC7A32` terang / `#F08A4B` gelap) dan `--orange-text` (`#A9490F` / `#F2A06D`): aksen sekunder untuk garis progres khatulistiwa, ring fokus `:focus-visible`, dan CTA kontras tinggi di area gelap (`--band`).
- **Tipografi (`Plus Jakarta Sans`)**:
  - Heading (`h1`–`h3`, `.tagline`) memakai `text-wrap: balance`; paragraf memakai `text-wrap: pretty` dan `overflow-wrap: break-word` agar kata/URL panjang tidak merusak lebar layar ponsel.
  - Angka data wilayah (`.fact-big`), tanggal (`time`, `.home-gallery-date`, `.event-meta-list`), status filter (`.filter-status`), dan penghitung foto (`.lightbox-counter`) memakai `font-variant-numeric: tabular-nums`.
- **Radius Konsentris & Outline Foto**:
  - Kartu galeri (`border-radius: 20px`, `padding: 10px`) membulatkan thumbnail di `10px` (`10 + 10 = 20px`).
  - Kartu daftar (`border-radius: 22px`, inset media `10px`) membulatkan foto utama di `12px` (`12 + 10 = 22px`).
  - Foto konten menggunakan `outline: 1px solid var(--img-outline)` (`oklch(0 0 0 / 0.1)` di terang, `oklch(1 0 0 / 0.1)` di gelap) alih-alih border berwarna agar pinggir gambar tetap netral dan rapi.

---

## 2. Pengalaman Desktop, Mobile, & Aksesibilitas

### Desktop (`>= 760px` hingga lebar besar)
- **Header & Pill Navigasi GPU**: Bilah navigasi atas memakai backdrop blur pada pseudo-element `.site-header::before` yang hanya menganimasikan `opacity`, ditambah garis progres khatulistiwa di bagian bawah. Indikator pill aktif (`.pill-indicator`) bergerak dengan `clip-path` tanpa memicu reflow layout dan muncul langsung di posisi aktif tanpa meluncur dari sudut kiri atas saat halaman dimuat.
- **Grid Adaptif Berbasis Data**: Strip galeri beranda (`.home-gallery-strip`) dan grid galeri (`/galeri/`) membaca atribut `data-count` sehingga 1, 2, 3, atau 4 item tetap seimbang tanpa meninggalkan ruang kosong canggung di sisi kanan.
- **Lima Fakta Pasaman (`#kenali`)**: Menggunakan 2 kolom pada layar menengah (`640px`–`1079px`) agar tidak terpotong, lalu beralih ke 5 kolom di `1080px` ke atas dengan batas ukuran angka yang pas dalam satu baris.
- **Prefetch Prediktif**: Konfigurasi `prefetch: { prefetchAll: true, defaultStrategy: 'hover' }` di [astro.config.mjs](../astro.config.mjs) mempercepat perpindahan antarhalaman statis saat pengguna mengarahkan kursor ke tautan internal.

### Mobile (`< 760px`) & Layar Sentuh
- **Safe Area & Viewport Modern**: `<meta name="viewport">` mengaktifkan `viewport-fit=cover`, sementara `.wrap`, `.bottom-nav`, dan `html` (`scroll-padding-bottom`) memperhitungkan `env(safe-area-inset-*)` serta menggunakan tinggi minimum `100dvh`.
- **Sinkronisasi Status Bar (`theme-color`)**: Meta `theme-color` diperbarui secara dinamis oleh script di [BaseLayout.astro](../src/layouts/BaseLayout.astro) mengikuti tombol mode terang/gelap pengguna maupun preferensi sistem.
- **Input Pencarian Anti-Zoom iOS**: Kolom pencarian pada toolbar (`.toolbar-search input`) tetap berukuran minimal `16px` dan tinggi `44px` di perangkat sentuh (`@media (pointer: coarse)`) lengkap dengan `enterkeyhint="search"`.
- **Bebas Sticky Hover**: Seluruh efek `:hover` dibungkus di `@media (hover: hover) and (pointer: fine)` bersama `-webkit-tap-highlight-color: transparent` dan `touch-action: manipulation`, sementara umpan balik tekan `:active` memberi skala halus (`0.97`, `140ms`) di semua perangkat.

### Aksesibilitas & Semantik
- **Skip Link & Landmark Fokus**: Tautan `.skip-link` ("Lewati ke konten utama") menjadi elemen Tab pertama yang melompat langsung ke `<main id="konten-utama" tabindex="-1">`.
- **Live Region Pencarian/Filter**: Halaman `/project/`, `/kegiatan/`, `/artikel/`, dan `/galeri/` memiliki `<p class="filter-status" role="status" aria-live="polite">` permanen yang mengumumkan jumlah hasil saat filter atau kata kunci aktif.
- **Lightbox Fokus Balik**: `<dialog id="gallery-lightbox">` di `/galeri/` menyimpan elemen pemicu terakhir (`lastTrigger`), mengembalikan fokus saat modal ditutup (termasuk via tombol `Escape`), serta menampilkan nomor urut foto (`1 / N`).
- **Schema JSON-LD Kegiatan**: Halaman detail `/kegiatan/[slug]/` kini menyertakan schema terstruktur `Event` dan `BreadcrumbList` untuk SEO dan pratinjau mesin pencari.

---

## 3. Ringkasan Audit & Perbaikan UI/UX

| Area | Sebelum | Sesudah | Alasan Craft |
| --- | --- | --- | --- |
| Pintu Hero (`.door-l`, `.door-r`) | Keyframe `doorL`/`doorR` menganimasikan properti `left` | Keyframe GPU-only via `transform: translate3d(..., cqi)` di `.stage` | Mencegah layout recalculation di setiap frame animasi pembuka |
| Parallax Hero (`index.astro`) | Mengubah CSS custom property `--hx`/`--hy` di elemen induk | Memperbarui properti `translate` langsung pada elemen gambar | Menghindari style recalculation massal pada subpohon hero saat kursor bergerak |
| Pill Indikator (`BaseLayout.astro`) | Menganimasikan `width` & `height` serta meluncur dari `(0, 0)` saat load | `clip-path: inset(...)` kompositor dan inisialisasi instan pada frame awal | Animasi bebas reflow layout dan tidak membingungkan pada pemuatan awal |
| Header Blur & Scroll Listener | Transisi langsung `backdrop-filter` + baca `scrollHeight` di event `scroll` | Crossfade `opacity` di `.site-header::before` + cache tinggi via `ResizeObserver` & `rAF` | Menghilangkan jank saat menggulir di perangkat kelas menengah |
| Perilaku Sentuh & Hover Mobile | Aturan `:hover` aktif di semua pointer, tap flash default aktif, input `14px` | Semua `:hover` dibatasi `@media (hover: hover) and (pointer: fine)`, input `16px` di sentuh | Menghilangkan hover menempel setelah tap dan auto-zoom iOS Safari |
| Kartu, Media, & Grid | Radius media belum konsentris, border media memakai warna palet, kolom kosong di galeri | Radius konsentris (`20/10` & `22/12`), `outline: 1px solid var(--img-outline)`, grid `data-count` | Tepi visual bersih tanpa tint warna dan komposisi grid tetap penuh sesuai isi |

---

## 4. Skill Desain AI yang Terpasang (`.agents/skills/`)

Repositori ini telah dilengkapi enam paket skill rekayasa UI/UX modern selain filter `antislop`:

1. **`design-process`** (dari `julianromli/ai-skills`): alur berpikir 5 tahap berbasis *first principles* sebelum menulis kode UI.
2. **Paket Emil Kowalski** (dari `emilkowalski/skills`, termasuk `emil-design-eng`, `mobile-native`, `review-animations`, `animate`, `choreograph`, `fix-layout-shift`): fokus pada rasa interaksi nyata, kurva easing, durasi UI di bawah `300ms`, kesesuaian frekuensi animasi, dan pengalaman web seluler yang terasa seperti aplikasi native.
3. **Paket Ibelick** (dari `ibelick/skills`, termasuk `baseline-ui`, `create-design-md`, `fixing-accessibility`, `fixing-motion-performance`, `improve-ui`): menjaga kebersihan tata letak, performa kompositor, perbaikan aksesibilitas terukur, dan dokumentasi `DESIGN.md`.
4. **Paket Jakub Krehel** (dari `jakubkrehel/skills`, termasuk `better-ui`, `better-typography`, `better-layout`, `better-accessibility`, `better-colors`, `better-motion`, `better-interface`): detail visual seperti radius konsentris, bayangan berlapis vs border struktural, outline media netral, tata letak fleksibel tanpa overflow, dan kepatuhan WCAG 2.2.
5. **`userinterface-wiki`** (dari `raphaelsalaja/userinterface-wiki`): katalog aturan UI/UX meliputi prinsip animasi, Laws of UX, prefetch prediktif, tipografi (`tabular-nums`, `text-wrap`), dan kedalaman visual.
6. **Paket ViraUI** (dari `vira-soft/viraui-skills`, terdiri dari `viraui-setup`, `viraui-design`, `viraui-a11y`, `viraui-motion`, `viraui-breakui`, dan `viraui-explore`): playbook untuk komponen `@viraui/react` serta audit aksesibilitas, gerak, stress-test data, dan eksplorasi varian (relevan penuh bila proyek memakai React/ViraUI; untuk situs statis Astro saat ini, `viraui-a11y`, `viraui-motion`, dan `viraui-breakui` tetap bisa dipakai sebagai referensi audit).

### Cara Memperbarui Skill di Masa Depan

```bash
# Periksa daftar skill terpasang di proyek
npx skills list -p

# Perbarui seluruh skill ke versi terbaru di proyek ini
npx skills update -p -y
```

> Catatan: Simpan perubahan kode maupun token visual selalu sinkron antara [src/styles/global.css](../src/styles/global.css), [DESIGN.md](../DESIGN.md), dan panduan ini agar agen maupun kontributor manusia memegang rujukan yang sama.
