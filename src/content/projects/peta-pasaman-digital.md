---
title: "Peta Pasaman"
date: 2026-12-12
excerpt: "Platform GIS interaktif 12 kecamatan, 62 nagari, garis 0° khatulistiwa, layanan publik, lapisan data terpadu, dan alur lapor lokasi warga Pasaman."
project_type: "data"
status: "active"
featured: true
demo_url: "https://peta.pasamandev.com"
features:
  - "Kanvas GIS MapLibre GL JS dengan 4 mode peta dasar (Kartografi, Topografi, Citra Satelit, dan Mode Hemat Data)"
  - "Batas resmi 12 kecamatan & 37 nagari induk (BIG 2023) serta 25 nagari pemekaran (Kepmendagri 2025) beserta garis 0° khatulistiwa"
  - "7 lapisan koroplet tematik interaktif (Kepadatan, Penduduk, Pertumbuhan, Satuan Pendidikan, KTP-el, Luas, Jumlah Nagari) yang tersinkron langsung dari Data Pasaman"
  - "Pencarian lokasi toleran ejaan Minang-Indonesia (Aia/Air, Galugua/Gelugur, Lubuak/Lubuk), alat ukur jarak geodesik, radius buffer 2/5/10 km, dan unduh GeoJSON"
  - "Alur Lapor 3 langkah berbasis validasi poligon dalam batas Pasaman lengkap dengan kode laporan untuk moderasi komunitas"
tech_stack:
  - name: "Astro"
  - name: "React"
  - name: "MapLibre GL JS"
  - name: "GeoJSON"
  - name: "Cloudflare Pages"
---
**Peta Pasaman** ([peta.pasamandev.com](https://peta.pasamandev.com)) adalah portal pemetaan geospasial terbuka Kabupaten Pasaman yang menggabungkan batas administrasi resmi dengan informasi fasilitas publik dan kolaborasi warga.

## Peran dan cakupan sistem

Berbeda dari peta daring umum yang hanya menampilkan nama jalan, Peta Pasaman menyusun hierarki wilayah khas Sumatera Barat dari tingkat kabupaten (`13.08`), 12 kecamatan, hingga 62 nagari dan halaman profil khusus di tiap kecamatan serta nagari.

Pengguna dapat menelusuri titik pemerintahan, puskesmas, wisata alam, dan situs sejarah, mengukur jarak garis lurus antar lokasi, menyalakan cincin radius 2 hingga 10 kilometer dari posisi GPS atau pusat nagari, serta mengunduh potongan GeoJSON per wilayah.

## Kolaborasi ekosistem dengan Data Pasaman

Peta Pasaman berfokus pada interaksi geospasial dan pemetaan lapangan warga, sementara pengelolaan katalog tabel statistik dan analisis lintas OPD berjalan di **Data Pasaman** ([data.pasamandev.com](https://data.pasamandev.com)). Saat daring, Peta Pasaman mengambil `/v1/insights.json` secara langsung untuk menampilkan angka kepadatan, jumlah penduduk, laju pertumbuhan, satuan pendidikan, Cakupan KTP-el, dan sanitasi layak pada setiap panel kecamatan dengan fallback snapshot lokal bila jaringan lambat.

## Partisipasi warga

Lewat menu **Lapor**, warga maupun perantau dapat menggeser pin tepat ke lokasi sekolah, masjid, kantor wali nagari, faskes, atau titik wisata di lapangan. Sistem otomatis memvalidasi bahwa titik berada di dalam poligon batas Kabupaten Pasaman dan menghasilkan ringkasan terstruktur untuk ditinjau pengelola sebelum diterbitkan ke peta.
