# SIP-UMKM: Sistem Informasi Pajak Online untuk UMKM
> **Tugas Proyek Kuliah Rekayasa Perangkat Lunak / Pemrograman Web**  
> *Antarmuka Web Responsif dengan Kombinasi Font Modern (Plus Jakarta Sans) & Retro Pixel Game Font*

---

## 📌 Deskripsi Proyek
**SIP-UMKM** adalah aplikasi web front-end mandiri (*serverless/client-side*) yang dirancang khusus untuk membantu pemilik Usaha Mikro, Kecil, dan Menengah (UMKM) dalam memenuhi kewajiban perpajakannya secara mandiri, mudah, dan transparan.

Aplikasi ini mengimplementasikan skema **PPh Final UMKM 0,5%** sesuai ketentuan **PP No. 55 Tahun 2022**. Seluruh data disimpan secara persisten di peramban menggunakan `localStorage`, sehingga semua fitur simulasi (pendaftaran, perhitungan, penyetoran, verifikasi admin, hingga pencetakan laporan) terasa seperti aplikasi nyata tanpa membutuhkan server backend.

---

## 🛠️ Tech Stack (Sesuai Ketentuan Wajib)
- **HTML5 & CSS3**: Struktur semantik, tata letak Grid & Flexbox, serta `@media print` untuk cetak resmi.
- **Bootstrap 5 (v5.3.3 CDN)**: Komponen responsif, Card, Modal, Offcanvas drawer (mobile sidebar), Badge, dan Form.
- **Bootstrap Icons (v1.11.3 CDN)**: Ikonografi antarmuka modern.
- **Chart.js (v4.x CDN)**: Visualisasi grafik batang realisasi pajak dan donat kategori usaha di panel admin.
- **Google Fonts**:
  - `Plus Jakarta Sans`: Tipografi utama untuk keterbacaan dokumen formal, form, dan tabel data.
  - `Press Start 2P` & `Silkscreen`: Sentuhan aksen font ala *pixel game* pada logo brand, badge level kepatuhan (*gamifikasi*), kode billing, dan XP reward.
- **Vanilla JavaScript**: Pemrosesan logika matematis PPh Final, manipulasi DOM, formatting Rupiah standar Indonesia, dan pengelolaan `localStorage`.

---

## 📂 Struktur Direktori & Berkas

```text
sistem-pajak-umkm/
├── index.html                      # Landing page, hero mini calculator, alur 3 langkah, & modal login simulasi
├── css/
│   └── style.css                   # Custom stylesheet, token warna, typography utility, & layout print
├── js/
│   └── app.js                      # Core JS: auto-seed localStorage, formatting Rupiah, billing generator, & auth helper
├── assets/                         # Direktori aset gambar & ikon
├── user/                           # Modul Portal Wajib Pajak (UMKM)
│   ├── dashboard.html              # Ringkasan pajak bulan ini, status terakhir, jatuh tempo, & gamified level
│   ├── hitung-pajak.html           # Kalkulator PPh Final interaktif terintegrasi tarif admin
│   ├── bayar-pajak.html            # Pemilihan kanal bayar (VA/QRIS/e-Wallet), upload bukti, & modal konfirmasi
│   └── riwayat.html                # Histori pembayaran, live search, filter status, preview bukti, & cetak BPN
├── admin/                          # Modul Panel Petugas Admin Pajak
│   ├── dashboard.html              # Metrik kas negara, antrean verifikasi, dan grafik Chart.js
│   ├── data-umkm.html              # Manajemen master UMKM (CRUD Modal, live search, & paginasi)
│   ├── verifikasi.html             # Antrean verifikasi pembayaran masuk, preview bukti bayar, tombol setujui/tolak
│   ├── laporan.html                # Rekapitulasi kas bulanan, filter periode, & tampilan siap cetak (window.print)
│   └── tarif-pajak.html            # Pengaturan persentase tarif pajak (sinkron realtime ke kalkulator user)
└── README.md                       # Dokumentasi teknis proyek
```

---

## 🚀 Cara Menjalankan Aplikasi

Aplikasi ini murni menggunakan teknologi front-end berbasis web standar sehingga **sangat mudah dijalankan tanpa perlu instalasi Node.js atau server database**:

1. **Buka Langsung di Peramban (Browser)**:
   - Cukup klik dua kali (*double click*) berkas `index.html`, atau
   - Buka peramban (Google Chrome, Microsoft Edge, Mozilla Firefox) lalu seret (*drag-and-drop*) berkas `index.html` ke jendela peramban.
   - Atau akses via path lokal: `file:///C:/Users/Asus/.gemini/antigravity/scratch/sistem-pajak-umkm/index.html`.

2. **Menjalankan dengan Local Web Server (Opsional)**:
   - Jika menggunakan VS Code: Klik kanan `index.html` &rarr; pilih **"Open with Live Server"**.

---

## 🧭 Penjelasan Lengkap Tiap Halaman

### 1. Halaman Publik & Autentikasi Simulasi (`/index.html`)
- **Hero & Mini Tax Calculator**: Pengunjung dapat langsung mengetik omzet bulanan (misal: `Rp 25.000.000`) pada widget kalkulator di hero section, dan hasil PPh Final 0,5% (`Rp 125.000`) langsung terhitung otomatis secara *real-time*.
- **3 Langkah Alur Kerja**: Edukasi visual proses perpajakan UMKM (1. Hitung Pajak &rarr; 2. Bayar Mudah &rarr; 3. Pantau & Arsipkan).
- **Modal Simulasi Login**:
  - Pilihan role cepat: **User (Warung Bu Sari / Kopi Senja)** atau **Petugas Admin Pajak**.
  - Mengarahkan ke dashboard yang relevan tanpa autentikasi server.

### 2. Modul Wajib Pajak UMKM (`/user/`)
- **`dashboard.html`**:
  - Banner gamifikasi penyemangat kepatuhan pajak (*Rank: Jawara Pajak ★, 1,450 XP*).
  - Peringatan jatuh tempo otomatis (tanggal 15 bulan berikutnya) untuk menghindari denda administrasi.
  - Tiga kartu ringkasan: Estimasi pajak bulan berjalan, status pembayaran terakhir dengan badge konsisten, dan total kas disetor tahun berjalan.
  - Tabel 3 transaksi terbaru dengan shortcut aksi cepat.
- **`hitung-pajak.html`**:
  - Form input peredaran bruto (omzet) dengan pemisah ribuan otomatis (*auto-format Indonesian Rupiah*).
  - Pilihan skema tarif yang terintegrasi langsung dengan master tarif yang diatur oleh admin di `localStorage`.
  - Kartu ringkasan breakdown: Dasar Pengenaan Pajak (DPP), persentase tarif, dan nominal PPh terutang.
  - Tombol *"Lanjut ke Pembayaran"* yang meneruskan nominal ke form penyetoran.
- **`bayar-pajak.html`**:
  - Pembuatan otomatis Kode Billing 15 digit sesuai standar Ditjen Pajak.
  - Pilihan kanal pembayaran: **Transfer Bank / Virtual Account (Mandiri, BRI, BCA)**, **QRIS Dinamis** (dengan simulasi QR barcode), dan **e-Wallet (GoPay, OVO, DANA)**.
  - Unggah berkas bukti transfer dengan pratinjau instan (*file reader*) serta tombol *"Gunakan Bukti Simulasi Otomatis"* untuk kemudahan demo presentasi.
  - Modal konfirmasi pembayaran sebelum transaksi diteruskan ke antrean verifikasi.
- **`riwayat.html`**:
  - Tabel arsip seluruh transaksi UMKM yang bersangkutan.
  - Fitur live search (berdasarkan kode billing atau bulan) dan filter status (*Menunggu Verifikasi*, *Terverifikasi*, *Ditolak*).
  - Modal pratinjau bukti bayar dan catatan alasan jika ditolak.
  - **Cetak Bukti Penerimaan Negara (BPN)**: Khusus transaksi berstatus Terverifikasi, tersedia dokumen bukti pembayaran resmi lengkap dengan Nomor Transaksi Bank (NTB) yang dapat dicetak.

### 3. Modul Petugas Admin Pajak (`/admin/`)
- **`dashboard.html`**:
  - 4 kartu metrik utama: Total UMKM terdaftar, total kas pajak masuk, jumlah antrean verifikasi, dan persentase tingkat kepatuhan.
  - Grafik batang tren penerimaan bulanan riil (Chart.js) dan grafik donat sebaran kategori bidang usaha UMKM.
  - Tabel daftar transaksi yang membutuhkan verifikasi cepat.
- **`data-umkm.html`**:
  - Master data wajib pajak UMKM lengkap dengan NPWP, Nama Usaha, Pemilik, Kategori Usaha, Kontak, Kota, dan Omzet rata-rata.
  - Fitur **Tambah UMKM**, **Ubah UMKM**, dan **Hapus UMKM** menggunakan Modal Bootstrap.
  - Pencarian *real-time* dan paginasi data.
- **`verifikasi.html`**:
  - Antrean transaksi masuk berstatus *Menunggu Verifikasi*.
  - Pratinjau bukti pembayaran (gambar transfer) dalam modal popup untuk memeriksa keabsahan nominal dan nomor referensi.
  - Tombol **Setujui** (mengubah status menjadi Terverifikasi dan menambahkan XP reward kepada UMKM) serta tombol **Tolak** (membuka modal input alasan penolakan).
- **`laporan.html`**:
  - Rekapitulasi kas penerimaan pajak per bulan dan per tahun.
  - Filter periode dinamis (Tahun & Bulan).
  - Tampilan siap cetak (*print-ready*) via `window.print()`: secara otomatis menyembunyikan sidebar, navbar, dan tombol filter, serta menampilkan **Kop Resmi Kementerian Keuangan / Ditjen Pajak** dan kolom tanda tangan pejabat berwenang.
- **`tarif-pajak.html`**:
  - Konfigurasi master tarif (PPh Final 0,5%, PPh Badan, dll.).
  - Fitur tambah dan edit tarif yang langsung disinkronkan ke seluruh kalkulator wajib pajak di sisi user.

---

## 🎨 Palet Desain & Tipografi
- **Warna Utama**: Deep Navy (`#12355B`) &mdash; memberikan kesan tepercaya, aman, dan berwibawa.
- **Aksen Sukses**: Teal Green (`#1FA37A`) &mdash; penanda status terverifikasi dan tombol penyelesaian.
- **Aksen Gamifikasi / Peringatan**: Warm Yellow (`#F2B134`) &mdash; penanda status menunggu verifikasi dan lencana level.
- **Latar Belakang**: Soft Slate (`#F5F7FA`) &mdash; ramah mata dan tidak silau.
- **Kombinasi Tipografi**:
  - *Plus Jakarta Sans* untuk keterbacaan teks konten formal.
  - *Press Start 2P* & *Silkscreen* untuk aksen retro game (logo brand, kode billing, badge rank & XP).

---

## 👥 Data Dummy Awal (Seed Data)
Saat aplikasi pertama kali dibuka, data dummy realistis otomatis diinisialisasi ke dalam `localStorage`:
1. **Warung Bu Sari** (Kuliner, Jakarta Selatan &bull; NPWP: `31.456.789.0-412.000`)
2. **Kopi Senja** (Kafe & Minuman, Bandung &bull; NPWP: `42.987.654.1-502.000`)
3. **Batik Arjuna** (Fesyen & Kriya, Solo &bull; NPWP: `53.123.456.2-601.000`)
4. **Laundry Kilat** (Jasa, Surabaya &bull; NPWP: `64.567.890.3-703.000`)
5. **CV Berkah Pangan** (Agrobisnis & Pangan, Yogyakarta &bull; NPWP: `75.345.678.4-805.000`)

---
*Proyek ini dirancang untuk memenuhi kriteria penilaian tugas kuliah: kode bersih, komentar berbahasa Indonesia, UI responsif, interaktif tanpa backend, dan mudah dipahami mahasiswa.*
