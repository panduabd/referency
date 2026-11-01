# Requirements Document

## Introduction
Dokumen ini mendefinisikan spesifikasi kebutuhan untuk pembangunan **UI Prototype 1:1 Referency** yang interaktif, modern, dan pixel-perfect. Prototype ini dirancang sebagai *living specification* bagi tim *engineering* dan *product* untuk merepresentasikan seluruh interaksi, hierarki visual, transisi, dan *permission states* tanpa ketergantungan pada backend server. 

Cakupan modul utama diprioritaskan mulai dari **User Dashboard (Discover Wall)** dengan gaya dan alur eksplorasi terinspirasi dari **Mobbin** (termasuk *teaser preview gating* untuk pengunjung tanpa login/Guest, pencarian instan, multi-kategori filter, dan Reference Detail Modal), dilanjutkan dengan **Collection Management** (termasuk galeri koleksi dan dedicated collection board views), **Instagram Feed Content Preview** (3x4 grid interaktif dengan drag-and-drop dan manual upload ke IndexedDB), **User Settings** (100% passwordless profile & appearance), serta **Admin CMS Portal** yang dipisahkan melalui rute URL tersendiri (`/admin`) dengan estetika *Clean Minimalism* dan RBAC 2 tingkat (Super Admin dan Admin).

## Assumptions & Architectural Decisions
- **Tech Stack:** Menggunakan Vite + React + TypeScript + Tailwind CSS + Lucide React untuk menghasilkan stack antarmuka yang modern, responsif, dan ultra-ringan tanpa *overhead* server maupun database runtime.
- **Data & Auth (Pemisahan Storage Biner & Metadata):** Murni *client-side mock data* dengan state management terpusat (Zustand/React Context).
  - *Storage Separation:* `localStorage` digunakan secara ketat hanya untuk metadata serialisasi JSON (profil pengguna, preferensi tema, pointer slot grid, daftar koleksi, token sesi simulasi). Berkas biner/media blob unggahan disimpan secara eksklusif dalam **IndexedDB** guna mengeliminasi risiko fatal `QuotaExceededError` pada kuota standar browser (~5MB).
  - *Memory Cleanup & Object URL Lifecycle:* Setiap kali media pada slot diganti, dihapus, atau dibersihkan, sistem secara eksplisit memanggil `URL.revokeObjectURL` pada URL efemeral sebelumnya guna mengeliminasi kebocoran memori browser (*in-memory leak*).
  - *Session Rehydration:* Saat inisialisasi aplikasi atau navigasi ke rute preview, sistem membaca metadata slot dari `localStorage`, mengambil binary blob terkait dari IndexedDB berdasarkan kunci identifier, dan membuat Object URL efemeral baru via `URL.createObjectURL(blob)`.
- **RBAC & Peran Pengguna (MVP Zero-Payment):**
  - **Sisi Pengguna:** Hanya ada 2 status:
    1. `Guest` (pengunjung belum login).
    2. `User` (pengguna terautentikasi). Seluruh fitur pengguna berstatus 100% Free untuk MVP. Tidak ada tier Pro berbayar, tidak ada tabel pricing, dan tidak ada sistem payment gateway.
  - **Sisi Admin:** Dipisahkan secara eksplisit melalui URL `/admin` dengan RBAC 2 tingkat:
    1. `Super Admin`: Akses penuh (kurasi referensi, manajemen tag/kategori, dan manajemen tim admin).
    2. `Admin`: Akses kurasi referensi (review pengajuan, approve/reject, edit metadata referensi & tag).
- **Alur & Experience Pengguna (Mobbin-Inspired Dashboard First):**
  - Aplikasi langsung mengarahkan rute utama (`/` dan `/discover`) ke **User Dashboard** (Discover Wall). Landing page promosi ditunda untuk fase akhir.
  - **Guest Teaser Gating:** Pengguna Guest dapat langsung menjelajah dashboard, melakukan pencarian dengan debounce, dan mencoba filter. Namun tampilan feed referensi dibatasi hingga 8–12 item teaser, diikuti dengan kartu blur preview bertingkat dan banner CTA persuasif (*"Sign up to unlock 1,000+ curated references"*).
  - **Auth Trigger:** Setiap interaksi pengguna Guest terhadap fitur terkunci (seperti klik Quick Bookmark pada kartu, klik "Save to Collection", navigasi ke `/collections`, atau klik kartu referensi yang terkunci) secara otomatis memicu **Passwordless Auth Modal** (Google OAuth & Email OTP).
- **Autentikasi 100% Passwordless:**
  - Login dan registrasi menggunakan simulasi Google OAuth 1-klik dan Email OTP (Magic Code 6-digit).
  - Tidak ada fitur password, "Forgot Password", atau "Change Password" di seluruh aplikasi.

---

### Requirement 1: User Dashboard (Discover Wall) & Mobbin-Style Teaser Gating
**User Story:** Sebagai desainer atau kreator visual, saya ingin menjelajahi katalog referensi desain di User Dashboard dengan filter dan pencarian instan, serta memahami nilai platform melalui teaser preview sebelum masuk/mendaftar.

#### Acceptance Criteria
1. WHEN pengguna mengakses rute root (`/`) atau `/discover`, THEN sistem HARUS langsung menampilkan User Dashboard (Discover Wall) dengan header navigasi, bilah pencarian, bilah multi-filter, dan masonry grid referensi.
2. WHEN pengguna mengetikkan kata kunci pencarian, THEN sistem HARUS mengeksekusi penyaringan client-side ber-debounce (150ms) mencakup judul referensi, tag kategori, nama kreator, dan handle brand.
3. WHEN pengguna memilih filter kategori (Format, Industry, Style, Color Palette), THEN sistem HARUS menerapkan logika boolean `OR` untuk seleksi multi-filter dalam satu kategori, dan logika boolean `AND` lintas kategori berbeda, secara ketat hanya mengevaluasi referensi dengan `status === 'approved'`.
4. WHILE dalam mode Guest (belum login), THEN sistem HARUS merender maksimal 8–12 item referensi pertama secara utuh, kemudian menampilkan baris kartu dengan efek blur overlay dan banner ajakan bertindak (*"Sign up to explore all 1,000+ curated design references"*).
5. WHILE dalam mode Guest, JIKA pengguna mengklik kartu yang terkunci, tombol bookmark pada kartu, atau tombol "Sign Up to View More", THEN sistem HARUS membuka Passwordless Auth Modal.
6. WHILE dalam mode User (telah login), THEN sistem HARUS mengaktifkan infinite scrolling penuh tanpa batas teaser untuk seluruh katalog referensi yang disetujui.
7. WHILE dalam mode User, WHEN pengguna mengklik tombol ikon Quick Bookmark pada kartu referensi, THEN sistem HARUS secara instan menambahkan atau menghapus referensi dari koleksi bawaan "All Saved References", memperbarui status visual ikon bookmark pada kartu, dan memunculkan toast interaktif.

---

### Requirement 2: Reference Detail Modal & Asset Inspector
**User Story:** Sebagai pengguna, saya ingin membuka modal inspeksi referensi beresolusi tinggi untuk mempelajari anatomi desain, palet warna, tipografi, dan slide carousel.

#### Acceptance Criteria
1. WHEN pengguna mengklik kartu referensi yang dapat diakses di Discover Wall atau Collection Board, THEN sistem HARUS membuka Radix UI Dialog modal yang menampilkan aset visual beresolusi tinggi dan sidebar inspektor metadata.
2. WHERE referensi memiliki palet warna (HEX swatches), WHEN pengguna mengklik swatch warna, THEN sistem HARUS menyalin kode HEX ke clipboard dan menampilkan badge *"Copied!"*, dilengkapi fallback 3-tier jika izin clipboard browser ditolak.
3. WHERE referensi bertipe carousel multi-slide, THEN sistem HARUS menyediakan strip thumbnail pagination dan kontrol transisi antar-slide yang mulus.
4. WHEN modal terbuka, THEN sistem HARUS menyediakan kontrol panah Sebelumnya (`<`) dan Selanjutnya (`>`) serta listener tombol panah keyboard yang bernavigasi secara deterministik dalam subset hasil filter aktif tanpa perulangan sirkular (*non-looping*).
5. WHEN pengguna menekan tombol `Escape` atau mengklik latar belakang modal, THEN sistem HARUS menutup modal dan mengembalikan fokus keyboard ke kartu referensi pemicu.

---

### Requirement 3: Collection Management & Dedicated Board Views
**User Story:** Sebagai pengguna terdaftar, saya ingin mengelompokkan referensi favorit ke dalam koleksi kustom dan melihat board koleksi khusus.

#### Acceptance Criteria
1. WHEN pengguna terautentikasi mengakses `/collections`, THEN sistem HARUS merender daftar seluruh koleksi pengguna, koleksi bawaan "All Saved References" (dengan badge system-locked permanen), dan kartu trigger "Create New Collection".
2. WHILE dalam status Guest, JIKA pengguna mencoba mengakses `/collections` atau `/collections/:id`, THEN sistem HARUS mengarahkan pengguna kembali ke `/discover` dan memicu Passwordless Auth Modal dengan pesan informatif.
3. WHEN pengguna membuat koleksi baru, THEN sistem HARUS memvalidasi bahwa judul tidak boleh kosong, tidak melebihi 50 karakter, dan tidak menduplikasi judul koleksi yang sudah ada (evaluasi case-insensitive).
4. WHEN pengguna mengklik opsi "Save to Collection" pada kartu atau detail modal, THEN sistem HARUS menampilkan modal checklist multi-koleksi yang memungkinkan penambahan/penghapusan referensi ke satu atau beberapa koleksi secara simultan.
5. WHEN pengguna mengakses board koleksi `/collections/:id`, THEN sistem HARUS menampilkan header koleksi, rincian metadata, dan grid referensi di dalamnya; JIKA `:id` tidak valid, sistem HARUS merender halaman ramah 404 "Collection Not Found" dengan tombol "Back to Collections".
6. WHEN pengguna menghapus referensi dari dalam board koleksi kustom, THEN sistem HARUS melepaskan (*unlink*) referensi tersebut dari koleksi terkait tanpa menghapus referensi dari katalog global, disertai toast notifikasi dengan aksi interaktif "Undo".

---

### Requirement 4: Instagram Feed Content Preview (3x4 Grid & DND)
**User Story:** Sebagai perencana konten media sosial, saya ingin menyusun dan mempratinjau kisi postingan feed Instagram 3x4 dengan drag-and-drop dan unggah gambar manual.

#### Acceptance Criteria
1. WHEN pengguna membuka rute `/preview`, THEN sistem HARUS menampilkan grid 3 kolom × 4 baris yang memuat tepat 12 slot postingan interaktif.
2. WHEN pengguna mengubah toggle aspek rasio antara "1:1 Square" dan "4:5 Portrait", THEN sistem HARUS memperbarui proporsi slot secara instan dengan `object-fit: cover` dan `object-position: center`.
3. WHEN pengguna menggeser slot postingan dan melepaskannya di slot target, THEN sistem HARUS mengeksekusi penukaran 1-ke-1 murni (*1-to-1 swap*) antara kedua posisi slot tanpa pergeseran berantai pada slot lainnya.
4. WHEN pengguna mengunggah gambar ke slot, THEN sistem HARUS memvalidasi tipe file (`image/jpeg`, `image/png`, `image/webp`) dan ukuran maksimal 5MB, menyimpan binary blob ke IndexedDB, membuat Object URL efemeral, dan menyimpan metadata indeks ke `localStorage`.
5. WHEN pengguna melakukan hover pada slot terisi, THEN sistem HARUS menampilkan tombol kontrol cepat: "Delete Post", "Replace Media", dan "Inspect Aspect Ratio" (popover resolusi asli dan simulasi cropping).
6. WHEN pengguna mengklik "Export Grid PNG", THEN sistem HARUS menghasilkan dan mengunduh berkas kanvas PNG komposit beresolusi tinggi dari grid 3x4.

---

### Requirement 5: Passwordless Authentication Modal
**User Story:** Sebagai pengunjung, saya ingin masuk atau mendaftar secara instan tanpa kerepotan mengingat kata sandi melalui Google OAuth atau Email OTP.

#### Acceptance Criteria
1. WHEN pengguna memicu alur login, THEN sistem HARUS menampilkan modal otentikasi passwordless yang menyediakan opsi:
   - "Continue with Google" (simulasi 1-klik).
   - "Continue with Email" (input email dan pengiriman kode OTP 6-digit).
2. WHEN simulasi OTP dipilih, THEN sistem HARUS menampilkan antarmuka input OTP 6-digit dengan tombol cepat "Use Demo Code (123456)" untuk mempermudah pengujian instan.
3. UPON konfirmasi sukses, THEN sistem HARUS memperbarui status sesi menjadi `User`, menutup modal, menyimpan sesi ke `localStorage`, dan memulihkan aksi pengguna sebelumnya (misal: bookmark otomatis atau akses ke koleksi).

---

### Requirement 6: User Settings (Clean & Passwordless)
**User Story:** Sebagai pengguna, saya ingin memperbarui profil, memilih preferensi tampilan tema, dan melihat status akun saya tanpa kolom password.

#### Acceptance Criteria
1. WHEN pengguna terautentikasi membuka rute `/settings`, THEN sistem HARUS menyediakan tab "Profile", "Preferences", dan "Account", secara ketat tanpa input kata sandi lama atau kata sandi baru.
2. WHEN pengguna memilih preferensi tema ("Light", "Dark", atau "System"), THEN sistem HARUS menerapkan kelas tema Tailwind ke `document.documentElement` secara instan dan menyinkronkan dengan preferensi OS bila opsi "System" aktif.
3. WHEN pengguna memperbarui profil (Nama, Handle, Bio, Avatar), THEN sistem HARUS memperbarui data lokal dan menampilkan notifikasi sukses.

---

### Requirement 7: Admin Portal (`/admin/*`) — Clean Minimalism & 2-Tier RBAC
**User Story:** Sebagai kurator platform atau super admin, saya ingin mengakses portal administrasi clean minimalist di rute `/admin` untuk meninjau pengajuan referensi dan mengelola platform.

#### Acceptance Criteria
1. WHEN pengguna mengakses rute `/admin`, THEN sistem HARUS mengarahkan ke `/admin/login` jika belum terautentikasi sebagai Admin, atau ke `/admin/curation` jika sudah terautentikasi.
2. Di layar `/admin/login`, sistem HARUS menyediakan opsi pemilihan login peran: **Super Admin** atau **Admin**.
3. WHILE dalam peran Admin atau Super Admin, WHEN membuka `/admin/curation`, THEN sistem HARUS merender tabel kurasi referensi clean minimalist dengan filter status (`approved`, `pending`, `rejected`), thumbnail, metadata, dan tombol aksi instan **Approve** dan **Reject**.
4. WHEN admin mengklik "Approve", THEN sistem HARUS memperbarui status referensi menjadi `approved` sehingga referensi langsung muncul di Discover Wall publik; JIKA diklik "Reject", referensi langsung disembunyikan dari Discover Wall publik.
5. WHILE dalam peran Super Admin, THEN sistem HARUS membuka navigasi tambahan untuk **Admin Team Management** (`/admin/users`) guna mengelola anggota tim admin, sedangkan peran Admin biasa dibatasi hanya pada fitur kurasi.
6. WHILE dalam peran non-admin (Guest atau User), JIKA mencoba mengakses `/admin/*`, THEN sistem HARUS memblokir akses dan mengalihkan ke `/discover` dengan notifikasi unauthorized.
