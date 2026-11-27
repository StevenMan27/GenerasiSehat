# Generasi Sehat — Sistem Jadwal Imunisasi Ibu & Anak (Buku KIA Digital)

> ### 🌐 Akses Langsung Website (Live GitHub Pages)
> - **Portal Utama (Pilih Peran):** **[https://stevenman27.github.io/GenerasiSehat/](https://stevenman27.github.io/GenerasiSehat/)**
> - **Login Peran Ibu (Mobile):** [https://stevenman27.github.io/GenerasiSehat/ibu/login/index.html](https://stevenman27.github.io/GenerasiSehat/ibu/login/index.html)
> - **Login Peran Bidan (Desktop):** [https://stevenman27.github.io/GenerasiSehat/bidan/login/index.html](https://stevenman27.github.io/GenerasiSehat/bidan/login/index.html)

Aplikasi web statis interaktif berbasis arsitektur **Feature-Based Modular** yang mengonversi rancangan UI/UX Figma **Generasi Sehat** menjadi sistem pemantauan jadwal imunisasi anak, pemeriksaan kehamilan (ANC), pelaporan tanda bahaya, dan koordinasi rujukan antara **Peran Ibu (Mobile-First)** dan **Peran Bidan (Desktop-First)**.

Dirancang **100% Native GitHub Pages Compatible** menggunakan HTML5 semantik, CSS3 modern (design tokens & micro-animations 60fps), serta Vanilla JavaScript ES6+ dengan sinkronisasi dua arah melalui `localStorage` tanpa server backend maupun proses build/compile.

---

## Kredensial Login Demo (Case-Sensitive)

| Peran | Link Halaman Login | Username | Password | Tampilan Utama |
| :--- | :--- | :--- | :--- | :--- |
| **Peran Ibu** | [Buka Login Ibu](https://stevenman27.github.io/GenerasiSehat/ibu/login/index.html) (`./ibu/login/`) | `IbuSehat` | `ibu@sehat.2026` | Mobile Viewport (`max-width: 430px`) |
| **Peran Bidan** | [Buka Login Bidan](https://stevenman27.github.io/GenerasiSehat/bidan/login/index.html) (`./bidan/login/`) | `BidanKuat` | `bidan@kuat.2026` | Desktop Clinical Portal (`1024px–1440px+`) |

---

## Sinkronisasi Data Lintas Peran (`localStorage`)

Seluruh operasi CRUD tersinkronisasi otomatis pada browser yang sama melalui `shared/js/store.js`:
1. **Pengajuan & Persetujuan Ubah Jadwal Imunisasi:** Pengajuan tanggal pengganti oleh Ibu (`ibu/jadwal/`) langsung tampil pada antrean **Pengajuan Jadwal** Bidan (`bidan/pengajuan-jadwal/`), dan keputusan Bidan memperbarui jadwal serta notifikasi Ibu.
2. **Pencatatan Layanan Imunisasi & KIPI:** Pencatatan dosis vaksin baru oleh Bidan (`bidan/catatan-imunisasi/`) otomatis meningkatkan persentase kelengkapan vaksin dan memperbarui **Riwayat Buku KIA** Ibu (`ibu/riwayat/` & `ibu/dashboard/`).
3. **Pelaporan Tanda Bahaya & Koordinasi Rujukan 119:** Laporan gejala kehamilan Ibu (`ibu/tanda-bahaya/`) langsung masuk ke **Tindak Lanjut & Rujukan** Bidan (`bidan/tindak-lanjut/`), dan perubahan tahapan rujukan (`Siaga` → `Diproses` → `Dirujuk`) tampil langsung pada layar **Bantuan Darurat** Ibu (`ibu/darurat/`).
4. **Manajemen Konten Edukasi KIA:** Artikel yang ditambah, diubah, atau dihapus oleh Bidan (`bidan/edukasi/`) langsung tercermin pada pustaka **Edukasi Kesehatan** Ibu (`ibu/edukasi/`).

---

## Struktur Direktori (1 Fitur = 1 Folder Khusus)

```text
/ (Root Repository)
├── index.html                      # Portal Pemilihan Peran (Tema Generasi Sehat)
├── gateway.css                     # Stylesheet khusus halaman awal
├── gateway.js                      # Logika interaktif halaman awal
├── .nojekyll                       # Konfigurasi statis GitHub Pages
├── README.md                       # Dokumentasi proyek
│
├── shared/                         # Modul inti bersama
│   ├── css/
│   │   ├── tokens.css              # Design tokens warna, font & skala jarak Figma
│   │   ├── components.css          # Shell Ibu/Bidan & komponen UI reusable
│   │   └── animations.css          # Micro-animasi 60fps & prefers-reduced-motion
│   ├── js/
│   │   ├── auth.js                 # Validasi login, sesi gs_session & route guard
│   │   └── store.js                # Database mock realistis & sinkronisasi localStorage
│   └── img/                        # Ilustrasi vektor & logo SVG Generasi Sehat
│
├── ibu/                            # Modul Peran Ibu (Mobile-First)
│   ├── login/                      # Masuk, Lupa Sandi OTP & Buat Akun Ibu Baru
│   ├── dashboard/                  # Beranda Ibu, Progres Vaksin & Agenda Terdekat
│   ├── jadwal/                     # Pengingat Imunisasi, Ubah Jadwal & Panduan Vaksin
│   ├── kehamilan/                  # Pemantauan Kehamilan, Tanda Vital & Tracker TTD
│   ├── tanda-bahaya/               # Cek Gejala, Kenali 6 Tanda Bahaya & Laporan Terkirim
│   ├── riwayat/                    # Riwayat Buku KIA (Selesai, Berjalan, Menunggu)
│   ├── edukasi/                    # Pustaka Edukasi KIA, Pencarian, Simpan & Baca Artikel
│   ├── darurat/                    # Bantuan Darurat 119, Kontak Bidan & Status Rujukan
│   ├── notifikasi/                 # Pusat Notifikasi Ibu (4 Kategori Filter)
│   └── profil/                     # Profil Ibu, Data Anak, Ringkasan Buku KIA PDF & Logout
│
└── bidan/                          # Modul Peran Bidan (Desktop-First)
    ├── login/                      # Masuk Portal Bidan & Pemulihan Kata Sandi OTP
    ├── dashboard/                  # Dashboard Klinis Bidan, KPI & Prioritas Tindakan
    ├── jadwal-imunisasi/           # Tabel Jadwal Posyandu & Aturan Pengingat Otomatis
    ├── pengajuan-jadwal/           # Persetujuan Ubah Jadwal Master-Detail
    ├── catatan-imunisasi/          # Pencatatan Vaksinasi, Daftar Anak & Laporan KIPI
    ├── ibu-hamil/                  # Data Ibu Hamil, Input Pemeriksaan ANC & Grafik BB
    ├── tindak-lanjut/              # Penanganan Laporan Tanda Bahaya & Rujukan Darurat
    ├── edukasi/                    # CRUD Artikel Edukasi + Pratinjau Layar Mobile Ibu
    ├── laporan/                    # Rekap Grafik Layanan, Ekspor CSV & Cetak Laporan
    ├── notifikasi/                 # Pusat Notifikasi Klinis Bidan
    └── pengaturan/                 # Profil Bidan, Preferensi, Keamanan, JSON & Reset Data
```

---

## Identitas Pengembang

`Ch M.  |  031  |  TRPL  |  IT DEL`
