# PRD: Website Resmi Kelas Chakramaya (Informatika A)

## 1. Overview
Website profil dan portal informasi akademik resmi untuk kelas **Chakramaya — Informatika A**. Website ini dirancang dengan gaya visual modern, bersih, berwibawa, dan sangat terstruktur (terinspirasi dari tata letak portal korporat/teknologi modern seperti pfizer.com). Berfungsi sebagai pusat akses materi kuliah yang terintegrasi dengan Google Drive, jadwal perkuliahan, direktori mahasiswa, serta dokumentasi kegiatan kelas.

## 2. Target Pengguna & Perangkat
- **Pengguna:** Mahasiswa Informatika A (Chakramaya), dosen pengampu/wali dosen, serta pengunjung umum.
- **Perangkat:** Responsif penuh (*Mobile-first* untuk akses cepat melalui tautan grup kelas, namun tetap menampilkan tata letak *grid* luas dan rapi di layar desktop).

## 3. Tech Stack & Aset Utama
- **Frontend:** React + Vite + Tailwind CSS + Lucide React (untuk ikon minimalis).
- **Manajemen Data:** File lokal terpisah (`src/data/chakramayaData.js`) tanpa *backend* atau *database* eksternal agar ringan, cepat, dan mudah diperbarui.
- **Aset Logo:** Menggunakan file `@public/logo-chakramaya.png` yang sudah tersedia di folder `public/`.

## 4. Desain & Identitas Visual (Terinspirasi dari Pfizer.com)
- **Estetika Utama:** *Clean Corporate-Tech*, terstruktur, berbasis ruang putih (*ample whitespace*), dengan fokus pada keterbacaan tipografi dan hierarki informasi yang jelas. Hindari animasi yang berlebihan atau efek *glassmorphism* yang mencolok.
- **Palet Warna:**
  - **Canvas Utama:** Putih bersih (`#FFFFFF`) dan Abu-abu sangat lembut (`#F4F7FA`) untuk selang-seling antar *section*.
  - **Primary Color (Dominan):** Biru Tua / Navy (`#0B1F66`) untuk judul utama, *footer*, dan elemen penekanan (dapat diselaraskan jika logo memiliki warna aksen khusus).
  - **Secondary / Interactive Accent:** Biru Terang (`#0066CC` atau `#0093D0`) untuk tombol aksi (*CTA*), tautan aktif, dan garis indikator.
  - **Teks Utama:** Abu-abu gelap (`#1E293B`) untuk keterbacaan tinggi.
- **Tipografi:** Sans-serif modern dan tegas (`Plus Jakarta Sans` atau `Inter`) dengan kontras ukuran yang jelas antara *Headline* besar dan teks isi.

## 5. Spesifikasi Fitur & Struktur Halaman

### A. Branding & Favicon
- Gunakan `public/logo-chakramaya.png` sebagai ikon tab browser (*favicon*) di file `index.html`.
- Tampilkan logo pada **Navbar** (tinggi sekitar `36px` dengan rasio proporsional di sebelah kiri teks **CHAKRAMAYA**) dan pada **Footer** (dengan kontras latar belakang yang jelas agar logo tetap terlihat tajam).

### B. Navbar (Navigasi Atas — Bersih & Minimalis)
- Latar belakang putih solid (`#FFFFFF`) dengan garis batas bawah tipis (`border-b border-slate-200`) dan tinggi standar (`64px`–`72px`).
- **Tanpa efek rumit:** Tidak ada perubahan transparansi saat *scroll*, tidak ada bayangan tebal, dan tidak ada animasi membesar. Cukup perubahan warna teks halus saat *hover*.
- **Susunan:**
  - **Kiri:** Logo `logo-chakramaya.png` + Identitas **CHAKRAMAYA** dengan sub-label kecil **Informatika A**.
  - **Kanan:** Tautan navigasi sederhana: `Beranda`, `Materi`, `Jadwal`, `Anggota`, `Galeri`. (Pada tampilan HP, gunakan menu *hamburger* standar yang bersih).

### C. Hero Section (Bergaya Editorial / Split Layout)
- Tata letak bersih dan tegas dengan latar belakang putih atau biru tua korporat (`#0B1F66`).
- **Konten:**
  - Label kategori kecil di atas judul: `PORTAL RESMI KELAS • INFORMATIKA A`
  - Judul Utama (*Headline* besar & tegas): **Chakramaya: Sinergi Teknologi & Inovasi Informatika A**
  - Deskripsi singkat mengenai identitas dan semangat kolaborasi kelas Chakramaya.
  - Dua tombol aksi berbentuk *pill* atau persegi membulat halus: **Akses Bank Materi** (menggulir ke bagian materi) dan **Lihat Jadwal Kuliah**.
  - Bingkai foto utama bersama anggota kelas Chakramaya dengan sudut bersih.

### D. Bank Materi Kuliah (Integrasi Google Drive)
- Bagian pusat akademik dengan tata letak kartu informasi yang rapi (mirip *research/news cards* pada pfizer.com).
- **Fitur:**
  - Input pencarian cepat berdasarkan nama mata kuliah atau nama dosen.
  - **Kartu Mata Kuliah:** Menampilkan kode/nama mata kuliah (misal: *Algoritma & Pemrograman*, *Struktur Data*, *Basis Data*, *Jaringan Komputer*, *Sistem Operasi*, *Matematika Diskrit*), nama dosen pengampu, dan keterangan pembaruan terakhir.
  - **Tautan Google Drive:** Setiap kartu memiliki tombol jelas **"Buka Folder Drive ↗"** yang membuka folder Google Drive mata kuliah tersebut di tab baru (`target="_blank"`).
  - **Opsi Pratinjau Langsung (Toggle):** Menyediakan tombol opsional untuk menampilkan isi folder Google Drive secara langsung di dalam halaman melalui `<iframe>` (`https://drive.google.com/embeddedfolderview?id=FOLDER_ID#list`).

### E. Jadwal Perkuliahan & Informasi Akademik
- Tata letak tab horizontal yang tegas dan bersih (**Senin** hingga **Jumat**).
- Menampilkan daftar/tabel jadwal yang berisi: **Jam Kuliah**, **Mata Kuliah**, **Ruang / Lab**, dan **Dosen Pengampu**.
- Dilengkapi penanda otomatis untuk jadwal hari ini.

### F. Direktori Anggota & Pengurus Chakramaya
- **Struktur Inti:** Kartu terpisah di bagian atas untuk **Dosen Wali** dan **Pengurus Kelas** (Ketua Kelas, Wakil, Sekretaris, Bendahara).
- **Direktori Mahasiswa:** Grid kartu profil yang bersih (4 kolom di desktop, 2 kolom di tablet, 1–2 kolom di HP).
- Setiap kartu berisi foto profil rasio seragam, **Nama Lengkap**, **NIM** (opsional), **Minat/Fokus IT** (misal: *Web Dev, AI/ML, Cyber Security, UI/UX*), dan tautan GitHub / LinkedIn / Instagram.
- Dilengkapi kolom pencarian nama mahasiswa secara *real-time*.

### G. Galeri Dokumentasi Kegiatan
- Tata letak grid foto simetris dengan keterangan judul acara dan tanggal di bawah setiap foto (gaya editorial).
- Saat foto diklik, muncul tampilan pembesaran gambar (*Lightbox Modal*) sederhana dengan tombol tutup yang jelas.

### H. Footer (Bergaya Korporat Biru Tua)
- Latar belakang biru tua (`#0B1F66`) dengan teks putih.
- Menampilkan logo `logo-chakramaya.png`, identitas **Chakramaya — Informatika A**, tautan cepat ke seluruh bagian halaman, tautan langsung ke folder utama Google Drive kelas, serta informasi hak cipta kelas.

## 6. Struktur Data & Aturan Pengembangan (`Constraints`)
- Simpan seluruh data di `src/data/chakramayaData.js` yang mencakup:
  1. `classInfo` (nama kelas, angkatan, deskripsi, link Drive utama).
  2. `courses` (minimal 6 contoh mata kuliah Informatika beserta *placeholder* URL dan `folderId` Google Drive).
  3. `schedules` (jadwal Senin–Jumat yang realistis untuk jurusan Informatika).
  4. `members` (minimal 8 contoh data mahasiswa lengkap dengan fokus bidang IT).
  5. `gallery` (minimal 4 dokumentasi kegiatan kelas).
- **Aturan UI:** Jaga konsistensi jarak (*padding* & *margin*), hindari bayangan (*drop-shadow*) yang terlalu tebal, gunakan garis pembatas halus (`1px solid`), dan pastikan gambar foto anggota/galeri yang gagal dimuat memiliki *fallback* inisial nama atau gambar cadangan agar tata letak tidak pernah rusak.