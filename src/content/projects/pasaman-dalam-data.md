---
title: "Data Pasaman (Open Data Pasaman)"
date: 2026-12-13
excerpt: "Portal data terbuka, agregator indikator lintas-OPD, visualisasi koroplet 12 kecamatan, esai Cerita Data, dan Static JSON API publik Kabupaten Pasaman."
project_type: "data"
status: "active"
featured: true
demo_url: "https://data.pasamandev.com"
features:
  - "Indeks 137 dataset sektoral (38 tabel CSV/JSON bersih lintas-OPD + 99 rujukan sumber resmi)"
  - "Peta koroplet SVG 12 kecamatan lengkap dengan garis 0° khatulistiwa serta tab Peta, Grafik, dan Tabel otomatis"
  - "Ruang Cerita Data (/cerita/) berisi esai berbasis bukti resmi, kartu fakta PNG WhatsApp, dan kode semat iframe (/embed/)"
  - "Pembanding 3 kecamatan interaktif dengan ekspor grafik PNG dan Static JSON API (/v1/insights.json) terpadu dengan Peta Pasaman"
  - "Pipeline ETL Python dengan Quality Gate skema, crosswalk wilayah 13.08/1309, serta pemindai bebas PII sesuai UU PDP"
tech_stack:
  - name: "Astro"
  - name: "TypeScript"
  - name: "Python ETL"
  - name: "Static JSON API"
  - name: "Cloudflare Pages"
---
**Data Pasaman** ([data.pasamandev.com](https://data.pasamandev.com)) adalah agregator data terbuka, penjelajah statistik lintas instansi, dan ruang *Cerita Data* Kabupaten Pasaman yang dibangun oleh Pasamandev.

## Mengapa dibangun dan bedanya dengan portal tabel biasa

Portal data instansi pada umumnya berhenti pada daftar berkas spreadsheet atau lampiran dokumen yang terpisah per dinas. Data Pasaman membersihkan tabel mentah dari portal Satu Data Pasaman, Satu Data Sumbar, dan BPS Pasaman (`1309`), lalu menggabungkannya menggunakan kamus padanan kode wilayah (`13.08` Kemendagri dan `1309` BPS) agar menghasilkan wawasan baru yang langsung terbaca oleh warga, jurnalis, pelajar, maupun pengambil kebijakan.

Beberapa temuan terverifikasi yang tersaji langsung dari agregasi lintas-OPD di portal ini:

- **Kesenjangan kepadatan wilayah (Disdukcapil 2025 & Poligon BIG 2023):** Dari total 317.415 penduduk di atas luas 3.920,08 km², Kecamatan Padang Gelugur mencapai kepadatan 442,0 jiwa/km², hampir 31 kali lebih padat dibandingkan Kecamatan Mapat Tunggul Selatan (14,3 jiwa/km²).
- **Dinamika pertumbuhan 2024-2025:** Mapat Tunggul Selatan tumbuh paling cepat se-kabupaten (+3,27%), sedangkan Simpang Alahan Mati menjadi satu-satunya kecamatan yang mengalami penurunan (-0,27%).
- **Peta 627 satuan PAUD, SD, dan SMP (Disdik 2026):** Seluruh 335 PAUD (92,8% swasta), 251 SD (97,2% negeri), dan 41 SMP (95,1% negeri) telah terpetakan ke kode wilayah Kemendagri dan BPS dan diterbitkan lewat endpoint `/v1/wilayah/schools-seed.json` sebagai bibit pemetaan GPS komunitas.
- **Sanitasi layak vs aman di 16 Puskesmas (Dinkes 2024):** Akses sanitasi layak rata-rata mencapai 59,9% dari 77.855 KK, sementara sanitasi aman baru mencapai 4,29% dengan Tigo Nagari sebagai wilayah pelopor.

## Terhubung dua arah dengan Peta Pasaman

Seluruh indikator dan direktori terbuka di Data Pasaman dipublikasikan lewat Static JSON API (`/v1/insights.json`, `/v1/catalog.json`, `/v1/wilayah/crosswalk.json`) dengan header CORS terbuka sehingga dikonsumsi langsung oleh **Peta Pasaman** ([peta.pasamandev.com](https://peta.pasamandev.com)) untuk mewarnai lapisan koroplet dan memperbarui statistik tiap kecamatan tanpa duplikasi data.
