# Sistem Penerimaan Mahasiswa Baru (PMB)

![Laravel](https://img.shields.io/badge/Laravel-13-FF2D20?logo=laravel&logoColor=white)
![PHP](https://img.shields.io/badge/PHP-8.3-777BB4?logo=php&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8.4-4479A1?logo=mysql&logoColor=white)

Sistem Penerimaan Mahasiswa Baru (PMB) adalah aplikasi web untuk mengelola data calon mahasiswa dan mengumumkan hasil seleksi. Aplikasi terdiri dari backend Laravel REST API dan frontend React (SPA). Proyek ini dibuat untuk memenuhi tugas UTS mata kuliah Teknologi Web, kemudian dievaluasi dan diperbaiki sebagai bahan tugas perbaikan UTS.

## Identitas Pengembang

| Keterangan | Data |
| :--- | :--- |
| Nama | Putu Agus Sumerta Yasa |
| NIM | 2415101041 |
| Kelas | 5B |
| Program Studi | Ilmu Komputer |
| Jurusan | Teknik Informatika |
| Fakultas | Teknik dan Kejuruan |
| Universitas | Universitas Pendidikan Ganesha |
| Mata Kuliah | Teknologi Web |
| Tahun | 2026 |
| GitHub | [sumestawsome](https://github.com/sumestawsome) |

## Deskripsi Proyek

- **Latar belakang.** Aplikasi dikembangkan untuk studi kasus penerimaan mahasiswa baru, yaitu pencatatan data pendaftar, pengelolaan status seleksi, dan pengumuman hasil kepada publik.
- **Adaptasi kode dasar.** Kode dasar berasal dari modul praktikum dosen dengan studi kasus e-commerce (Toko Saya). Entitas produk dan kategori diadaptasi menjadi pendaftar dan program studi.
- **Pengembangan awal.** Versi awal aplikasi dikerjakan dalam waktu UTS selama 60 menit.
- **Evaluasi dan perbaikan.** Setelah ujian, kode dievaluasi dan diperbaiki. Perbaikan tersebut dikerjakan di luar waktu 60 menit UTS dan mencakup penyesuaian istilah domain, pemisahan hak akses, validasi data, perlindungan data pribadi, serta pengujian otomatis.
- **Kebutuhan pengunjung dan panitia.** Pengunjung hanya dapat melihat pengumuman tanpa NIK dan nilai rapor. Panitia (role `admin`) dapat mengelola data lengkap setelah login.

Batasan aplikasi saat ini: calon mahasiswa belum dapat mendaftar sendiri (data dicatat oleh panitia), seleksi tidak dilakukan otomatis, dan kuota program studi hanya ditampilkan (belum membatasi status kelulusan).

## Tampilan Aplikasi

Portal publik pengumuman PMB:

![Portal publik PMB](docs/screenshots/portal-pmb.png)

Dashboard administrasi panitia:

![Dashboard administrasi panitia](docs/screenshots/dashboard-admin.png)

Seluruh data pada tangkapan layar adalah data demonstrasi.

## Teknologi yang Digunakan

Versi diambil dari `composer.lock` dan `package-lock.json` (versi terpasang), bukan hanya rentang pada manifest.

| Teknologi | Versi | Fungsi |
| :--- | :--- | :--- |
| PHP | 8.3 (syarat `^8.3`) | Bahasa pemrograman backend |
| Laravel | 13.40.0 | Framework REST API, routing, Eloquent ORM, validasi |
| Laravel Sanctum | 4.3.3 | Autentikasi berbasis token (Bearer) |
| MySQL | 8.4.3 (versi yang diuji) | Basis data utama |
| PHPUnit | 12.5.43 | Pengujian otomatis backend |
| React | 19.3.1 | Antarmuka pengguna (SPA) |
| Vite | 8.3.7 | Build tool dan server pengembangan frontend |
| Tailwind CSS | 3.4.19 | Styling antarmuka |
| TanStack Query | 5.107.1 | Pengelolaan server state dan cache data |
| Axios | 1.21.1 | HTTP client untuk memanggil REST API |
| React Router DOM | 7.18.5 | Routing sisi klien |

## Arsitektur Sistem

Frontend dan backend dipisahkan. React hanya berkomunikasi dengan Laravel REST API melalui HTTP dan JSON. Hanya Laravel yang mengakses MySQL dan penyimpanan berkas pasfoto.

```mermaid
sequenceDiagram
    actor U as Pengguna
    participant R as React SPA
    participant A as Axios (apiClient)
    participant L as Laravel REST API
    participant E as Eloquent ORM
    participant D as MySQL

    U->>R: Membuka halaman / mengirim formulir
    R->>A: Memanggil hook TanStack Query
    A->>L: HTTP Request (+ Bearer token bila login)
    L->>L: Middleware (auth:sanctum, role) dan validasi
    L->>E: Controller memanggil Model
    E->>D: Query SQL
    D-->>E: Data
    E-->>L: Objek Model
    L-->>A: JSON Response (API Resource)
    A-->>R: Data atau galat (401, 403, 422)
    R-->>U: Tampilan diperbarui
```

## Fungsionalitas Utama

**Portal publik**

- Daftar pengumuman pendaftar dengan pencarian berdasarkan nama atau nomor pendaftaran.
- Filter program studi dan paginasi dari server.
- Halaman detail pengumuman. NIK dan nilai rapor tidak ditampilkan dan tidak dikirim oleh API publik.

**Panel administrasi panitia**

- Login panitia dan proteksi halaman berdasarkan role `admin`.
- Dashboard statistik pendaftar (total, lulus, menunggu, tidak lulus) dan daftar program studi.
- Tambah, ubah, dan hapus data pendaftar, termasuk unggah pasfoto.
- Pencarian (nama, NIK, nomor pendaftaran), filter, dan paginasi data lengkap.

## Penerapan Rekayasa Perangkat Lunak

| Pendekatan | Penerapan | Lokasi file |
| :--- | :--- | :--- |
| SDLC Iterative/Incremental | Pengembangan awal berbasis kode dasar praktikum, dilanjutkan siklus evaluasi, perbaikan, dan pengujian ulang. Ini adalah interpretasi akademik terhadap proses pengerjaan. | Riwayat commit repository ini |
| Model View Controller | Controller dan Model di Laravel; React berperan sebagai lapisan presentasi terpisah. | `backend-api/app/Http/Controllers/Api/`, `backend-api/app/Models/`, `frontend/src/pages/` |
| Active Record (Eloquent) | Relasi `belongsTo` dan `hasMany` antara pendaftar dan program studi. | `backend-api/app/Models/Pendaftaran.php`, `backend-api/app/Models/ProgramStudi.php` |
| API Resource | Pemisahan respons publik (tanpa NIK dan nilai rapor) dan respons admin. | `backend-api/app/Http/Resources/PendaftaranPublicResource.php`, `backend-api/app/Http/Resources/PendaftaranResource.php` |
| Middleware dan Laravel Sanctum | `auth:sanctum` untuk autentikasi dan `CheckRole` untuk otorisasi role `admin`. | `backend-api/app/Http/Middleware/CheckRole.php`, `backend-api/bootstrap/app.php`, `backend-api/routes/api.php` |
| Form Request Validation | Aturan validasi tambah dan ubah data dipisahkan dari controller. | `backend-api/app/Http/Requests/StorePendaftaranRequest.php`, `backend-api/app/Http/Requests/UpdatePendaftaranRequest.php` |
| React Context Provider | State autentikasi dan mutasi data pendaftar dibagikan melalui Context. | `frontend/src/context/AuthContext.jsx`, `frontend/src/context/PendaftaranContext.jsx` |
| Custom Hooks | Hook `usePendaftaranList`, `useAdminPendaftaranList`, `usePendaftaranStats`, `useProgramStudiList`, dan `useAuth`. | `frontend/src/context/PendaftaranContext.jsx`, `frontend/src/context/AuthContext.jsx` |
| Axios Interceptor | Penyisipan Bearer token otomatis dan penanganan respons 401. | `frontend/src/api/apiClient.js` |
| Protected Route | Pemeriksaan sesi dan role admin sebelum membuka halaman admin. | `frontend/src/routes/index.jsx` |
| Clean Code dan Refactoring | Penamaan sesuai domain PMB, komponen reusable, lookup dictionary kelas Tailwind, dan pengujian fitur. | `frontend/src/components/`, `frontend/src/components/display/StatusBadge.jsx`, `backend-api/tests/Feature/PmbApiTest.php` |

## Struktur Direktori

```text
uts-teknologi-web-pmb/
├── backend-api/
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/Api/     # AuthController, PendaftaranController, ProgramStudiController
│   │   │   ├── Middleware/          # CheckRole
│   │   │   ├── Requests/            # Store/UpdatePendaftaranRequest
│   │   │   └── Resources/           # API Resource publik dan admin
│   │   └── Models/                  # User, Pendaftaran, ProgramStudi
│   ├── bootstrap/app.php            # Registrasi alias middleware
│   ├── config/                      # cors.php, sanctum.php, dll.
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/                 # PMBSeeder
│   ├── routes/api.php
│   ├── tests/Feature/PmbApiTest.php
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/                     # apiClient.js (Axios)
│   │   ├── components/              # layout, form, display, filter, feedback, pmb
│   │   ├── context/                 # AuthContext, PendaftaranContext
│   │   ├── pages/                   # public, auth, admin
│   │   └── routes/index.jsx
│   ├── package.json
│   └── .env.example
├── docs/screenshots/
├── .gitattributes
├── .gitignore
└── README.md
```

## Persyaratan Instalasi

| Perangkat lunak | Versi minimum | Keterangan |
| :--- | :--- | :--- |
| PHP | 8.3 | Ekstensi umum Laravel: `mbstring`, `openssl`, `fileinfo`, `pdo_mysql`. `pdo_sqlite` diperlukan untuk menjalankan pengujian |
| Composer | 2.x | Diuji dengan 2.8.4 |
| Node.js | 20.19 atau 22.12 ke atas | Syarat Vite 8 (diuji dengan 24.12.0) |
| npm | Bawaan Node.js | Diuji dengan 11.6.2 |
| MySQL | 8.x | Diuji dengan 8.4.3 (Laragon) |
| Git | Versi terbaru | Untuk clone repository |

## Panduan Instalasi

### 1. Clone repository

```bash
git clone https://github.com/sumestawsome/uts-teknologi-web-pmb.git
cd uts-teknologi-web-pmb
```

### 2. Backend

```bash
cd backend-api
composer install
```

Salin berkas environment lalu buat application key.

```bash
# Linux / macOS / Git Bash
cp .env.example .env
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

```bash
php artisan key:generate
```

Buat database MySQL baru bernama `db_pmb_uts` (pastikan MySQL sudah berjalan).

```bash
mysql -u root -p -e "CREATE DATABASE IF NOT EXISTS db_pmb_uts CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
```

Sesuaikan koneksi database pada `backend-api/.env`. Nilai bawaan adalah:

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=db_pmb_uts
DB_USERNAME=root
DB_PASSWORD=
```

Isi `DB_PASSWORD` sesuai pengaturan MySQL di komputer Anda (kosong pada instalasi Laragon bawaan). Jalankan migration dan seeder.

```bash
php artisan migrate
php artisan db:seed --class=PMBSeeder
```

`PMBSeeder` bersifat idempoten sehingga aman dijalankan ulang. Gunakan `php artisan migrate` saja pada database yang sudah berisi data. Jangan menjalankan `migrate:fresh` karena perintah tersebut menghapus seluruh tabel.

Buat tautan storage agar pasfoto dapat diakses publik.

```bash
php artisan storage:link
```

Jika perintah di atas gagal pada Windows karena keterbatasan hak akses, jalankan perintah berikut dari direktori `backend-api` menggunakan Command Prompt:

```bat
mklink /J public\storage storage\app\public
```

Jalankan backend (alamat `http://127.0.0.1:8000`, API pada `http://127.0.0.1:8000/api`).

```bash
php artisan serve --host=127.0.0.1 --port=8000
```

### 3. Frontend

Buka terminal baru dari root repository.

```bash
cd frontend
npm install
```

```bash
# Linux / macOS / Git Bash
cp .env.example .env
```

```powershell
# Windows PowerShell
Copy-Item .env.example .env
```

Isi `frontend/.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api
```

Jalankan frontend (alamat `http://127.0.0.1:5173`).

```bash
npm run dev -- --host 127.0.0.1 --port 5173
```

Backend mengizinkan permintaan lintas origin dari `http://localhost:5173` dan `http://127.0.0.1:5173` (lihat `backend-api/config/cors.php`).

## Akun Demonstrasi

`PMBSeeder` membuat satu akun panitia untuk lingkungan lokal beserta tiga program studi dan dua data pendaftar contoh.

| Keterangan | Nilai |
| :--- | :--- |
| Email | `admin@pmb.ac.id` |
| Kata sandi | `admin12345` |
| Role | `admin` |

Akun ini hanya untuk demonstrasi di lingkungan lokal. Jangan digunakan pada server yang dapat diakses publik tanpa mengganti kata sandinya. Akun yang dibuat melalui halaman pendaftaran akun selalu berstatus `user` biasa dan tidak dapat mengakses panel administrasi. Seluruh data pendaftar pada seeder adalah data contoh.

## Pengujian

Backend (menggunakan SQLite `:memory:` sesuai `phpunit.xml`, tidak menyentuh database MySQL):

```bash
cd backend-api
php artisan test
```

Frontend (build produksi; proyek belum memiliki skrip lint):

```bash
cd frontend
npm run build
```

Hasil pengujian terdahulu (20 Desember 2026, sebelum persiapan repository ini):

- 17 pengujian PHPUnit lulus dengan 77 assertions.
- 14 skenario pengujian melalui peramban (Playwright) dengan MySQL `db_pmb_uts` dan data demonstrasi berstatus lulus.
- `npm run build` berhasil tanpa galat.

Hasil tersebut adalah catatan pengujian terdahulu. Jalankan perintah di atas untuk memverifikasi pada komputer Anda.

## Catatan Akademik

Proyek ini dikembangkan untuk memenuhi tugas UTS mata kuliah Teknologi Web, Universitas Pendidikan Ganesha. Versi awal dikerjakan selama waktu UTS (60 menit) berdasarkan kode dasar modul praktikum. Evaluasi dan perbaikan dilakukan setelah ujian untuk meningkatkan kesesuaian domain, keamanan data pendaftar, validasi, struktur kode, dan pengujian.
