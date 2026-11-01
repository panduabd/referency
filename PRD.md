# PRD Referency — 1:1 Interactive UI Prototype Specification

> **Status:** Approved / In Implementation  
> **Target:** 1:1 Interactive Frontend Prototype (Vite + React + TypeScript + Tailwind CSS)  
> **Inspirasi UX & UI:** **Mobbin** (untuk User Experience) & **Clean Minimalism** (untuk Admin Dashboard)  
> **Prioritas Implementasi:** Dimulai dari **User Dashboard** terlebih dahulu (Landing Page di tahap akhir)

---

## 1. Executive Summary & Product Vision

**Referency** adalah platform kurasi referensi desain visual dan konten media sosial (Instagram feed, carousel, branding, UI) berkualitas tinggi. Platform ini dirancang untuk desainer, social media manager, dan kreator konten untuk mencari inspirasi, menyusun koleksi *moodboard*, serta memvisualisasikan komposisi feed Instagram secara interaktif.

Tujuan utama dari prototype UI 1:1 ini adalah menyediakan artefak antarmuka yang presisi, interaktif, dan komprehensif sehingga tim *engineering* dapat mengimplementasikannya ke tahap produksi dengan minim friksi dan tanpa ambiguitas logika produk.

---

## 2. Prinsip Desain & Keputusan Kunci (Decisions Log)

1. **Mobbin-Inspired User Experience:**
   - Pengunjung tanpa login (**Guest**) dapat langsung menjelajahi **User Dashboard** (Discover Wall), mencoba fitur pencarian, dan memfilter kategori/industri.
   - **Guest Gating (Mobbin Style):** Pengguna Guest hanya dapat melihat sejumlah referensi awal (8–12 item). Referensi selanjutnya ditampilkan dengan efek *blur overlay* disertai banner CTA (*"Sign in to unlock 1,000+ curated references"*).
   - Akses ke fitur **Collection** (menyimpan referensi, membuat *board*, atau membuka halaman `/collections`) mewajibkan login via **Passwordless Auth Modal**.
2. **Prioritas Alur Pengembangan:**
   - **Fase 1 (Utama):** User Dashboard (Discover Wall, Search, Filter, Reference Detail Modal, Collections, Instagram Feed Preview, Settings).
   - **Fase 2 (Terakhir):** Public Landing Page.
3. **Model Monetisasi & Tier Pengguna (MVP):**
   - **100% Free untuk MVP.** Seluruh skema *pricing table*, sistem pembayaran, dan paket Pro dihilangkan.
   - RBAC untuk pengguna biasa hanya **1 role tunggal** (`User`), yang secara otomatis mendapatkan seluruh fitur pengguna tanpa batasan kuota berbayar.
4. **Pemisahan Sisi Admin (By URL & Clean Minimalism):**
   - Tidak ada floating toolbar / role switcher di layar.
   - Sisi Admin dipisahkan secara eksklusif melalui rute URL tersendiri: `/admin` (misalnya `/admin/login`, `/admin/curation`, `/admin/users`).
   - Tampilan Admin mengusung gaya **Clean Minimalism** yang fungsional, rapi, dan cepat.
   - **RBAC Admin terbagi menjadi 2 level:**
     - **Super Admin:** Memiliki akses penuh (kurasi referensi, manajemen kategori/tag, serta manajemen pengguna/tim admin).
     - **Admin:** Memiliki akses kurasi (*review submissions*, setuju/tolak referensi, edit metadata & tag).
5. **Autentikasi 100% Passwordless:**
   - Menggunakan Google OAuth dan Email OTP (Magic Code).
   - Menu *"Change Password"* ditiadakan sepenuhnya dari Settings dan Auth flow.
6. **Arsitektur Penyimpanan Client-Side yang Aman:**
   - Pemisahan biner dan metadata: `localStorage` hanya digunakan untuk metadata serialisasi JSON (profil, preferensi tema, daftar koleksi, indeks slot).
   - Berkas media/gambar yang diunggah pengguna disimpan di **IndexedDB** dengan Object URL efemeral (`URL.createObjectURL`) dan pelepasan memori otomatis (`URL.revokeObjectURL`) untuk menghindari error fatal `QuotaExceededError` browser.

---

## 3. Matriks Peran & Hak Akses (RBAC Matrix)

| Fitur / Halaman | Guest (Unauthenticated) | Authenticated User | Admin | Super Admin |
| :--- | :---: | :---: | :---: | :---: |
| **Akses Dashboard (`/` atau `/discover`)** | Ya (Teaser 8-12 item) | Ya (Full Infinite Scroll) | Ya | Ya |
| **Pencarian & Multi-Filter** | Ya | Ya | Ya | Ya |
| **Buka Detail Reference Modal** | Ya (Item Teaser) | Ya (Semua Item) | Ya | Ya |
| **Bookmark & Quick Save** | Auth Gate (Modal Login) | Ya | Ya | Ya |
| **Akses Collections (`/collections`)** | Auth Gate (Redirect + Modal) | Ya | Ya | Ya |
| **Buat / Edit / Hapus Koleksi Kustom** | Auth Gate | Ya | Ya | Ya |
| **Instagram Feed Preview (3x4 Grid)** | Ya (Upload & DND) | Ya (Upload, DND, Export) | Ya | Ya |
| **User Settings (`/settings`)** | Auth Gate | Ya (Passwordless) | Ya | Ya |
| **Akses Portal Admin (`/admin/*`)** | Ditolak (Redirect) | Ditolak (Redirect) | Ya | Ya |
| **Kurasi Referensi (Approve/Reject)** | Tidak | Tidak | Ya | Ya |
| **Manajemen Tag & Kategori** | Tidak | Tidak | Ya | Ya |
| **Manajemen Admin / Tim** | Tidak | Tidak | Tidak | Ya |

---

## 4. Spesifikasi Modul Produk (Feature Specifications)

### Modul 1: User Dashboard (Discover Wall) — *Fokus Utama*
* **Rute Utama:** `/` dan `/discover`
* **Navigasi & Header:**
  - Logo Referency, Global Search Bar dengan *instant debounce* (150ms).
  - Tautan navigasi: **Discover**, **Feed Preview**, dan **Collections** (dengan ikon bookmark).
  - Area Profil / Auth:
    - *Jika Guest:* Tombol "Sign In" dan "Get Started" yang membuka Auth Modal.
    - *Jika Logged-In User:* Avatar dropdown (My Collections, Settings, Sign Out).
* **Bilah Filter Komprehensif (Mobbin-Style):**
  - **Category / Format:** All, Carousel, Single Post, Story, Reel / Motion.
  - **Industry:** All, SaaS / Tech, E-Commerce, Fashion, F&B, Healthcare, Agency, Creator.
  - **Style / Tone:** Minimalist, Bold & Vibrant, Clean Typography, Brutalist, Dark Mode, Elegant.
  - **Color Palette:** Filter dot warna interaktif (Hitam/Putih, Pastel, Monokrom, Gradien).
  - Multi-select dalam satu kategori menggunakan logika `OR`, lintas kategori menggunakan logika `AND`.
* **Katalog Masonry Grid:**
  - Kartu referensi menampilkan gambar sampul beresolusi tinggi, judul, nama kreator/brand, tag kategori, tombol Quick Bookmark, dan jumlah slide (jika carousel).
  - *Hover interaction:* Menampilkan tombol Quick Bookmark dan opsi "Save to Collection".
* **Guest Gating (Mobbin UX):**
  - Guest dapat melihat 8–12 item referensi pertama secara normal.
  - Kartu berikutnya disamarkan (*blur preview*) dengan kartu bertingkat dan overlay gradient.
  - Muncul banner sticky / popover persuasif: *"Sign up to unlock all 1,000+ curated design references"*.
  - Mengklik kartu yang ter-blur atau mengklik tombol "Sign Up to View More" memicu Auth Modal.

---

### Modul 2: Reference Detail Modal & Asset Inspector
* **Trigger:** Klik pada kartu referensi di Discover Wall atau Collection Board.
* **Tampilan Modal (Focus Trapped, Radix UI Dialog):**
  - **Sisi Kiri (Preview Kanvas):** Menampilkan aset gambar visual beresolusi penuh. Jika referensi memiliki multi-slide (carousel), terdapat thumbnail pagination di bawahnya dan tombol panah kiri/kanan dengan transisi cross-fade.
  - **Sisi Kanan (Sidebar Inspector):**
    - Metadata lengkap: Judul, Brand / Creator Handle, Format, Industri, Tanggal Kurasi.
    - **Color Palette Inspector:** Kotak swatch warna HEX yang dapat diklik untuk menyalin kode HEX secara otomatis ke clipboard disertai badge *"Copied!"*. Memiliki 3-tier fallback jika izin clipboard browser ditolak.
    - **Typography & Element Specs:** Daftar font yang digunakan (misal: Inter, Neue Haas Grotesk) dan tipe layout.
    - **Tags & Badges:** Tag interaktif yang jika diklik akan memfilter Discover Wall sesuai tag tersebut.
    - **Aksi Cepat:** Tombol "Save to Collection", tombol "Copy Share Link", dan tautan sumber asli eksternal.
  - **Navigasi Modal:** Tombol Sebelumnya (`<`) dan Selanjutnya (`>`) atau tombol panah keyboard yang dapat menavigasi seluruh kumpulan hasil filter aktif secara berurutan tanpa looping.

---

### Modul 3: Collection Management & Dedicated Boards
* **Rute:** `/collections` dan `/collections/:id`
* **Route Guard:** Hanya untuk pengguna terautentikasi (Guest diarahkan ke `/discover` disertai Auth Modal).
* **Koleksi Bawaan (Default):**
  - Koleksi **"All Saved References"** bersifat *system-locked* (tidak dapat diubah namanya atau dihapus).
  - Quick bookmark dari kartu mana pun otomatis menyinkronkan referensi ke dalam koleksi default ini.
* **Koleksi Kustom (User-Created):**
  - Pengguna dapat membuat koleksi baru melalui modal (Nama Koleksi [maks. 50 karakter], Deskripsi opsional, dan Status Privasi: Public / Private).
  - Validasi ketat terhadap nama kosong, spasi, dan duplikasi nama.
  - Tombol aksi "Edit Collection" dan "Delete Collection" (dengan modal konfirmasi).
* **Modal Multi-Collection Checklist ("Save to Collection"):**
  - Membuka daftar *checkbox* seluruh koleksi milik pengguna.
  - Mencentang atau menghapus centang langsung memperbarui keanggotaan referensi dalam koleksi tersebut secara *real-time*.
* **Dedicated Board View (`/collections/:id`):**
  - Menampilkan header koleksi (Judul, deskripsi, status privasi, counter jumlah referensi).
  - Grid masonry kartu referensi di dalam board tersebut.
  - Fitur *"Remove from Collection"* pada tiap kartu dengan aksi *Undo* interaktif pada toast notification.
  - Jika ID board tidak ditemukan (404), tampilkan halaman ramah "Collection Not Found" dengan tombol "Back to Collections".

---

### Modul 4: Content Preview (Instagram Feed 3x4 Interactive Grid)
* **Rute:** `/preview`
* **Struktur Grid:**
  - Layout **3 kolom × 4 baris** (total 12 slot post), mencerminkan rasio alami feed Instagram mobile.
  - **Toggle Aspek Rasio:** Beralih antara **1:1 (Square)** dan **4:5 (Portrait)** secara instan tanpa merusak posisi gambar.
  - Properti `object-fit: cover` dan `object-position: center` menjamin gambar tampil penuh (*full-bleed*) tanpa distorsi.
* **Drag-and-Drop 1-to-1 Swap:**
  - Menggeser kartu dari satu slot ke slot lain mengeksekusi penukaran posisi murni (*1-to-1 swap*) tanpa menggeser slot lainnya (*no ripple shift*).
* **Pipeline Unggah Gambar:**
  - Mendukung unggah langsung berkas gambar (`image/jpeg`, `image/png`, `image/webp` maksimal 5MB).
  - Gambar biner disimpan di **IndexedDB**, metadata indeks slot disimpan di `localStorage`.
  - Rehidrasi session otomatis saat halaman dimuat ulang.
* **Slot Control Overlay (Hover):**
  - Tombol "Delete Post" (mengosongkan slot dan mencabut Object URL).
  - Tombol "Replace Media" (mengganti gambar pada slot spesifik).
  - Tombol "Inspect Aspect Ratio" (popover untuk melihat resolusi asli dan simulasi cropping 1:1 vs 4:5).
* **Ekspor Grid PNG:**
  - Fitur ekspor 12 slot grid menjadi 1 file PNG beresolusi tinggi untuk presentasi klien atau perencanaan konten.

---

### Modul 5: Passwordless Authentication Modal
* **Mekanisme Otentikasi:** Murni tanpa password (*100% passwordless*).
* **Opsi Login / Sign Up:**
  - **Google OAuth Simulation:** Satu kali klik untuk masuk langsung sebagai User terverifikasi.
  - **Email OTP / Magic Code Simulation:** Input alamat email, kirim kode OTP 6-digit (simulasi instan dengan tombol cepat isi kode `123456`).
* **Trigger Modal:**
  - Tombol "Sign In" / "Get Started" di navigasi.
  - Interaksi Guest dengan fitur terkunci (klik bookmark, save to collection, akses `/collections`, klik teaser blur overlay).

---

### Modul 6: User Settings (Clean & Passwordless)
* **Rute:** `/settings`
* **Tab Navigasi:**
  1. **Profile:** Nama Lengkap, Username/Handle, Bio singkat, dan Avatar.
  2. **Preferences:** Theme Engine dengan opsi **Light**, **Dark**, atau **System** (sinkronisasi dengan OS via `prefers-color-scheme`).
  3. **Account:** Informasi akun terhubung (Google & Email), tombol "Export My Data", dan tombol "Sign Out".
* **Aturan Khusus:** Tidak ada formulir, tautan, atau input "Password" maupun "Change Password".

---

### Modul 7: Admin Portal (`/admin/*`) — *Clean Minimalism*
* **Akses & URL:** Terisolasi pada rute `/admin` (misal: `/admin/login`, `/admin/curation`, `/admin/users`).
* **Desain:** *Clean Minimalism* dengan kontras tinggi, navigasi samping (*sidebar* ringkas), dan tabel data yang padat informasi (*high information density*).
* **Otentikasi & RBAC Admin:**
  - Login Admin terpisah di `/admin/login` dengan opsi masuk sebagai **Super Admin** atau **Admin**.
* **Fitur Kurasi Referensi (`/admin/curation`):**
  - Tabel manajemen referensi: Thumbnail, Judul, Kategori/Format, Submitter, Tanggal, Status (`approved`, `pending`, `rejected`).
  - Aksi instan: Tombol **Approve** (langsung muncul di Discover Wall publik) dan **Reject** (otomatis disembunyikan dari feed publik).
  - Edit inline: Mengubah tag, kategori, atau judul referensi.
  - Toggle "Featured": Menandai referensi pilihan untuk disorot.
* **Fitur Manajemen Kategori & Tag (`/admin/tags`):**
  - Tambah, edit, dan hapus kategori serta tag industri/style.
* **Fitur Manajemen Tim Admin (`/admin/users`) — *Khusus Super Admin*:**
  - Menampilkan daftar tim admin, penetapan role (Super Admin vs Admin), dan pencabutan akses.

---

### Modul 8: Landing Page (Public Showcase) — *Fase 2 / Terakhir*
* **Rute:** Ditunda hingga User Dashboard dan alur utama tuntas. Nantinya dapat diakses di `/welcome` atau dijadikan root jika diinginkan, namun fokus saat ini adalah langsung ke User Dashboard.

---

## 5. Struktur Data & Mock Storage Schema

```typescript
// Roles
export type UserRole = 'Guest' | 'User';
export type AdminRole = 'Super Admin' | 'Admin';

// Reference Asset
export interface ReferenceItem {
  id: string;
  title: string;
  creator: {
    name: string;
    handle: string;
    avatar: string;
    link?: string;
  };
  coverImage: string;
  images: string[]; // multi-slide support
  format: 'Carousel' | 'Single Post' | 'Story' | 'Reel / Motion';
  industry: 'SaaS' | 'E-Commerce' | 'Fashion' | 'F&B' | 'Healthcare' | 'Agency' | 'Creator';
  style: string[]; // ['Minimalist', 'Clean Typography', 'Dark Mode']
  colors: string[]; // ['#000000', '#FFFFFF', '#6366F1']
  fonts?: string[]; // ['Inter', 'Neue Haas Grotesk']
  status: 'approved' | 'pending' | 'rejected';
  isFeatured?: boolean;
  createdAt: string;
}

// User Collection
export interface Collection {
  id: string;
  title: string;
  description?: string;
  isDefault?: boolean; // true for "All Saved References" (locked)
  isPrivate: boolean;
  referenceIds: string[];
  createdAt: string;
  updatedAt: string;
}

// Instagram Feed Slot (3x4 Grid)
export interface FeedSlot {
  index: number; // 0 to 11
  mediaId?: string; // pointer to IndexedDB binary blob
  objectUrl?: string; // ephemeral runtime URL
  caption?: string;
  aspectRatio?: '1:1' | '4:5';
}
```

---

## 6. Rencana Implementasi Bertahap (Sprint Roadmap)

1. **Sprint 1 — Project Foundation & Mock Data Store:**
   - Setup Vite + React + TypeScript + Tailwind CSS + Lucide Icons.
   - Setup central store (`useAppStore`), persistent storage (IndexedDB + localStorage), dan seed data referensi berkualitas tinggi.
   - Setup React Router DOM dengan rute user (`/`, `/discover`, `/preview`, `/collections`, `/settings`) dan rute admin (`/admin/*`).
2. **Sprint 2 — User Dashboard & Mobbin-Style Discover Wall:**
   - Navigasi header & search bar dengan instant debounce.
   - Multi-category filter bar (Format, Industry, Style, Color).
   - Masonry layout kartu referensi.
   - Guest gating logic: 8–12 teaser cards + blurred grid preview overlay + Sign Up CTA banner.
   - Passwordless Auth Modal (Google OAuth & Email OTP simulation).
3. **Sprint 3 — Reference Detail Modal & Asset Inspector:**
   - Modal preview aset resolusi tinggi, thumbnail carousel pagination.
   - Color palette inspector dengan click-to-copy HEX & feedback toast.
   - Keyboard arrow navigation antar-referensi tanpa looping.
   - Quick Bookmark toggle & synchronization.
4. **Sprint 4 — Collection Management & Board Views:**
   - Halaman overview `/collections` dengan default "All Saved References" (locked).
   - Modal create/edit collection dengan validasi duplikasi.
   - Modal "Save to Collection" multi-checklist.
   - Dedicated board view `/collections/:id` dengan aksi unlink/remove & 404 state.
5. **Sprint 5 — Instagram Feed Content Preview (3x4 Grid):**
   - Grid 3x4 (12 slot) dengan toggle aspek rasio 1:1 & 4:5.
   - Drag-and-Drop 1-to-1 slot swap.
   - Unggah manual berkas gambar ke IndexedDB + ephemeral Object URL.
   - Slot controls (delete, replace, inspect aspect ratio) & ekspor PNG.
6. **Sprint 6 — User Settings & Admin Portal (Clean Minimalism):**
   - User Settings: Profile, Theme Engine (Light/Dark/System), Passwordless account details.
   - Admin Portal (`/admin`): Login admin dengan role Super Admin & Admin, tabel kurasi referensi (Approve/Reject), manajemen tag.
7. **Sprint 7 — Polish, E2E Verification & Landing Page (Optional):**
   - Audit UX, responsivitas mobile drawer, dan transisi fluid.
