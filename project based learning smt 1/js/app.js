// Kunci penyimpanan localStorage
const STORAGE_KEYS = {
  UMKM: 'sip_umkm_list',
  TRANSAKSI: 'sip_transaksi_list',
  TARIF: 'sip_tarif_list',
  CURRENT_USER: 'sip_current_user'
};

/**
 * Inisialisasi Data Dummy ke localStorage jika belum pernah ada
 */
function initDummyData() {
  // 1. Data Dummy Master UMKM
  if (!localStorage.getItem(STORAGE_KEYS.UMKM)) {
    const defaultUMKM = [
      {
        id: 'UMKM-001',
        npwp: '31.456.789.0-412.000',
        namaUsaha: 'Warung Bu Sari',
        pemilik: 'Sari Wulandari',
        kategori: 'Kuliner',
        telepon: '081234567890',
        alamat: 'Jl. Fatmawati No. 12',
        kota: 'Jakarta Selatan',
        omzetRataRata: 28000000,
        status: 'Aktif',
        levelPajak: 'Jawara Pajak ★',
        xp: 1450
      },
      {
        id: 'UMKM-002',
        npwp: '42.987.654.1-502.000',
        namaUsaha: 'Kopi Senja',
        pemilik: 'Aditya Pratama',
        kategori: 'Kafe & Minuman',
        telepon: '081398765432',
        alamat: 'Jl. Riau No. 45',
        kota: 'Bandung',
        omzetRataRata: 45000000,
        status: 'Aktif',
        levelPajak: 'Pejuang Usaha ✦',
        xp: 1200
      },
      {
        id: 'UMKM-003',
        npwp: '53.123.456.2-601.000',
        namaUsaha: 'Batik Arjuna',
        pemilik: 'Bambang Sudiro',
        kategori: 'Fesyen & Kriya',
        telepon: '085712345678',
        alamat: 'Jl. Slamet Riyadi No. 88',
        kota: 'Solo',
        omzetRataRata: 62000000,
        status: 'Aktif',
        levelPajak: 'Sultan UMKM ★',
        xp: 1800
      },
      {
        id: 'UMKM-004',
        npwp: '64.567.890.3-703.000',
        namaUsaha: 'Laundry Kilat',
        pemilik: 'Dewi Lestari',
        kategori: 'Jasa',
        telepon: '087811223344',
        alamat: 'Jl. Manyar Kertoarjo No. 20',
        kota: 'Surabaya',
        omzetRataRata: 18500000,
        status: 'Aktif',
        levelPajak: 'Wajib Pajak Teladan',
        xp: 950
      },
      {
        id: 'UMKM-005',
        npwp: '75.345.678.4-805.000',
        namaUsaha: 'CV Berkah Pangan',
        pemilik: 'Hendra Setiawan',
        kategori: 'Agrobisnis & Pangan',
        telepon: '082155667788',
        alamat: 'Jl. Kaliurang KM 8',
        kota: 'Yogyakarta',
        omzetRataRata: 85000000,
        status: 'Aktif',
        levelPajak: 'Legenda Pajak ★',
        xp: 2100
      }
    ];
    localStorage.setItem(STORAGE_KEYS.UMKM, JSON.stringify(defaultUMKM));
  }

  // 2. Data Dummy Master Tarif Pajak
  if (!localStorage.getItem(STORAGE_KEYS.TARIF)) {
    const defaultTarif = [
      {
        id: 'TRF-01',
        nama: 'PPh Final UMKM (PP 55/2022)',
        persen: 0.5,
        keterangan: 'Tarif PPh Final 0,5% untuk UMKM dengan omzet s.d Rp 4,8 Miliar per tahun',
        status: 'Aktif'
      },
      {
        id: 'TRF-02',
        nama: 'PPh Badan Skema Umum',
        persen: 22.0,
        keterangan: 'Tarif PPh Badan umum dengan fasilitas pengurangan tarif pasal 31E',
        status: 'Aktif'
      },
      {
        id: 'TRF-03',
        nama: 'Norma Penghitungan Netto (KLU Jasa)',
        persen: 1.0,
        keterangan: 'Skema estimasi pajak peredaran bruto untuk jasa profesional mandiri',
        status: 'Nonaktif'
      }
    ];
    localStorage.setItem(STORAGE_KEYS.TARIF, JSON.stringify(defaultTarif));
  }

  // 3. Data Dummy Transaksi Pembayaran Pajak
  if (!localStorage.getItem(STORAGE_KEYS.TRANSAKSI)) {
    const defaultTransaksi = [
      {
        id: 'TRX-1001',
        kodeBilling: '019283746501901',
        umkmId: 'UMKM-001',
        namaUsaha: 'Warung Bu Sari',
        npwp: '31.456.789.0-412.000',
        bulan: 'Oktober',
        tahun: '2026',
        omzet: 28000000,
        tarifPersen: 0.5,
        nominalPajak: 140000,
        metodeBayar: 'Transfer Bank (Mandiri VA)',
        tanggalBayar: '2026-10-12',
        status: 'Menunggu Verifikasi',
        catatanTolak: '',
        buktiBayar: createReceiptSvg('Warung Bu Sari', '140000', 'Mandiri VA', '019283746501901')
      },
      {
        id: 'TRX-1002',
        kodeBilling: '019283746502011',
        umkmId: 'UMKM-002',
        namaUsaha: 'Kopi Senja',
        npwp: '42.987.654.1-502.000',
        bulan: 'Oktober',
        tahun: '2026',
        omzet: 45000000,
        tarifPersen: 0.5,
        nominalPajak: 225000,
        metodeBayar: 'E-Wallet (GoPay)',
        tanggalBayar: '2026-10-14',
        status: 'Menunggu Verifikasi',
        catatanTolak: '',
        buktiBayar: createReceiptSvg('Kopi Senja', '225000', 'GoPay', '019283746502011')
      },
      {
        id: 'TRX-1003',
        kodeBilling: '019283746502030',
        umkmId: 'UMKM-005',
        namaUsaha: 'CV Berkah Pangan',
        npwp: '75.345.678.4-805.000',
        bulan: 'Oktober',
        tahun: '2026',
        omzet: 85000000,
        tarifPersen: 0.5,
        nominalPajak: 425000,
        metodeBayar: 'Transfer Bank (BCA VA)',
        tanggalBayar: '2026-10-15',
        status: 'Menunggu Verifikasi',
        catatanTolak: '',
        buktiBayar: createReceiptSvg('CV Berkah Pangan', '425000', 'BCA VA', '019283746502030')
      },
      {
        id: 'TRX-1004',
        kodeBilling: '019283746501850',
        umkmId: 'UMKM-001',
        namaUsaha: 'Warung Bu Sari',
        npwp: '31.456.789.0-412.000',
        bulan: 'September',
        tahun: '2026',
        omzet: 26500000,
        tarifPersen: 0.5,
        nominalPajak: 132500,
        metodeBayar: 'QRIS Dinamis',
        tanggalBayar: '2026-09-10',
        status: 'Terverifikasi',
        catatanTolak: '',
        buktiBayar: createReceiptSvg('Warung Bu Sari', '132500', 'QRIS Dinamis', '019283746501850')
      },
      {
        id: 'TRX-1005',
        kodeBilling: '019283746501862',
        umkmId: 'UMKM-002',
        namaUsaha: 'Kopi Senja',
        npwp: '42.987.654.1-502.000',
        bulan: 'September',
        tahun: '2026',
        omzet: 42000000,
        tarifPersen: 0.5,
        nominalPajak: 210000,
        metodeBayar: 'Transfer Bank (BRI VA)',
        tanggalBayar: '2026-09-09',
        status: 'Terverifikasi',
        catatanTolak: '',
        buktiBayar: createReceiptSvg('Kopi Senja', '210000', 'BRI VA', '019283746501862')
      },
      {
        id: 'TRX-1006',
        kodeBilling: '019283746501870',
        umkmId: 'UMKM-003',
        namaUsaha: 'Batik Arjuna',
        npwp: '53.123.456.2-601.000',
        bulan: 'September',
        tahun: '2026',
        omzet: 62000000,
        tarifPersen: 0.5,
        nominalPajak: 310000,
        metodeBayar: 'Transfer Bank (Mandiri VA)',
        tanggalBayar: '2026-09-08',
        status: 'Terverifikasi',
        catatanTolak: '',
        buktiBayar: createReceiptSvg('Batik Arjuna', '310000', 'Mandiri VA', '019283746501870')
      },
      {
        id: 'TRX-1007',
        kodeBilling: '019283746501875',
        umkmId: 'UMKM-004',
        namaUsaha: 'Laundry Kilat',
        npwp: '64.567.890.3-703.000',
        bulan: 'September',
        tahun: '2026',
        omzet: 18500000,
        tarifPersen: 0.5,
        nominalPajak: 92500,
        metodeBayar: 'E-Wallet (OVO)',
        tanggalBayar: '2026-09-11',
        status: 'Terverifikasi',
        catatanTolak: '',
        buktiBayar: createReceiptSvg('Laundry Kilat', '92500', 'OVO', '019283746501875')
      },
      {
        id: 'TRX-1008',
        kodeBilling: '019283746501620',
        umkmId: 'UMKM-002',
        namaUsaha: 'Kopi Senja',
        npwp: '42.987.654.1-502.000',
        bulan: 'Juli',
        tahun: '2026',
        omzet: 40000000,
        tarifPersen: 0.5,
        nominalPajak: 200000,
        metodeBayar: 'QRIS Dinamis',
        tanggalBayar: '2026-07-14',
        status: 'Ditolak',
        catatanTolak: 'Bukti transfer tidak memuat nomor referensi yang sah atau foto buram',
        buktiBayar: createReceiptSvg('Kopi Senja', '200000', 'QRIS Dinamis', '019283746501620')
      }
    ];
    localStorage.setItem(STORAGE_KEYS.TRANSAKSI, JSON.stringify(defaultTransaksi));
  }

  // 4. Set default active user jika belum ada
  if (!localStorage.getItem(STORAGE_KEYS.CURRENT_USER)) {
    const defaultUser = {
      role: 'user', // 'user' atau 'admin'
      umkmId: 'UMKM-001',
      namaUsaha: 'Warung Bu Sari',
      pemilik: 'Sari Wulandari',
      npwp: '31.456.789.0-412.000',
      levelPajak: 'Jawara Pajak ★',
      xp: 1450
    };
    localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(defaultUser));
  }
}

/**
 * Helper pembuat bukti transfer dummy berbasis SVG Data URI
 */
function createReceiptSvg(merchant, amount, channel, billing) {
  const formattedNominal = formatRupiah(amount);
  const svgString = `
    <svg xmlns="http://www.w3.org/2000/svg" width="400" height="480" viewBox="0 0 400 480">
      <rect width="100%" height="100%" fill="#F8FAFC" rx="12"/>
      <rect x="20" y="20" width="360" height="440" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2" rx="10"/>
      <circle cx="200" cy="70" r="28" fill="#1FA37A"/>
      <path d="M190 70 L197 77 L212 62" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <text x="200" y="120" font-family="'Plus Jakarta Sans', sans-serif" font-size="16" font-weight="bold" fill="#12355B" text-anchor="middle">BUKTI TRANSFER BERHASIL</text>
      <text x="200" y="140" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" fill="#64748B" text-anchor="middle">SIMULASI SISTEM PAJAK UMKM</text>
      <line x1="40" y1="160" x2="360" y2="160" stroke="#E2E8F0" stroke-width="2" stroke-dasharray="6,4"/>
      <text x="50" y="190" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" fill="#64748B">Wajib Pajak:</text>
      <text x="350" y="190" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" font-weight="bold" fill="#1C2430" text-anchor="end">${merchant}</text>
      <text x="50" y="225" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" fill="#64748B">Metode Bayar:</text>
      <text x="350" y="225" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" font-weight="600" fill="#1C2430" text-anchor="end">${channel}</text>
      <text x="50" y="260" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" fill="#64748B">Kode Billing:</text>
      <text x="350" y="260" font-family="'Silkscreen', monospace" font-size="12" fill="#12355B" text-anchor="end">${billing}</text>
      <text x="50" y="295" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" fill="#64748B">Total Pajak:</text>
      <text x="350" y="295" font-family="'Plus Jakarta Sans', sans-serif" font-size="16" font-weight="800" fill="#1FA37A" text-anchor="end">${formattedNominal}</text>
      <rect x="40" y="325" width="320" height="70" fill="#E8F7F2" rx="8"/>
      <text x="200" y="355" font-family="'Plus Jakarta Sans', sans-serif" font-size="12" font-weight="bold" fill="#1FA37A" text-anchor="middle">TRANSAKSI TELAH DITERUSKAN</text>
      <text x="200" y="375" font-family="'Plus Jakarta Sans', sans-serif" font-size="11" fill="#167D5D" text-anchor="middle">Menunggu konfirmasi verifikasi petugas pajak</text>
      <text x="200" y="435" font-family="'Silkscreen', monospace" font-size="10" fill="#94A3B8" text-anchor="middle">✦ VERIFIED SIMULATION RECEIPT ✦</text>
    </svg>
  `;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgString);
}

/**
 * Format Angka ke Standar Rupiah (Contoh: Rp 1.250.000)
 */
function formatRupiah(angka) {
  if (angka === null || angka === undefined || isNaN(angka)) return 'Rp 0';
  const number = Math.round(Number(angka));
  return 'Rp ' + number.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Parse String Rupiah menjadi Number murni
 */
function parseRupiah(str) {
  if (!str) return 0;
  const clean = str.toString().replace(/[^0-9]/g, '');
  return parseInt(clean, 10) || 0;
}

/**
 * Generate Kode Billing Pajak Simulasi (15 Digit)
 */
function generateKodeBilling() {
  let result = '019'; // Prefix standar billing DJP
  for (let i = 0; i < 12; i++) {
    result += Math.floor(Math.random() * 10);
  }
  return result;
}

/**
 * Status transaksi pembayaran pajak, ditampilkan sebagai badge dengan ikon
 */
function renderBadgeStatus(status) {
  if (status === 'Terverifikasi') {
    return `<span class="badge-status terverifikasi"><i class="bi bi-check-circle-fill"></i> Terverifikasi</span>`;
  } else if (status === 'Menunggu Verifikasi') {
    return `<span class="badge-status menunggu"><i class="bi bi-clock-history"></i> Menunggu Verifikasi</span>`;
  } else if (status === 'Ditolak') {
    return `<span class="badge-status ditolak"><i class="bi bi-x-circle-fill"></i> Ditolak</span>`;
  }
  return `<span class="badge bg-secondary">${status}</span>`;
}

/**
 * Manajemen Pengguna / Sesi Aktif
 */
function getCurrentUser() {
  const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
}

function logout() {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  window.location.href = '../index.html';
}

/**
 * Ambil Master Tarif Aktif (default PPh Final 0.5%)
 */
function getActiveTarif() {
  const listTarif = JSON.parse(localStorage.getItem(STORAGE_KEYS.TARIF) || '[]');
  const aktif = listTarif.find(t => t.status === 'Aktif' && t.nama.includes('PPh Final'));
  return aktif ? aktif.persen : 0.5;
}

// Inisialisasi data saat berkas script dimuat
initDummyData();
