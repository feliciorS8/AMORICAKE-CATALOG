# AMORI CAKE — MINI DESIGN SYSTEM BERBASIS KOMPONEN (NEXT.JS)
**Tugas Ujian Tengah Semester (UTS) Praktikum Desain Sistem**

---

## 1. Konteks Aplikasi
* **Nama Bisnis:** AMORI Cake (UMKM Bakery & Artisan Cake)
* **Deskripsi:** Antarmuka pemesanan kue artisan premium berbasis web untuk UMKM toko kue. Menyediakan produk Tart Cake, Cinnamon Roll, Brownies Tart, Artisan Donut, dan Bento Cake.
* **Fitur Utama:**
  * **Interactive Product Detail Modal:** Setiap kartu produk memiliki tombol **"Detail"** (dan dapat diklik pada gambar/judul) yang membuka pop-up modal detail interaktif dengan foto besar, badge, kategori, deskripsi lengkap, rating, dan tombol aksi "Beli Sekarang via WhatsApp".
  * **Interactive Navbar Dropdown ("Cakes ▾"):** Mengklik menu "Cakes ▾" memunculkan dropdown menu estetik berisi kelompok kue (Cheese Cake, Fudgy Brownies, Tart Cake, Bento Cake, Cinnamon Roll, Donat). Saat diklik, halaman otomatis scroll ke katalog dan memfilter kue sesuai kelompoknya.
  * Katalog interaktif dengan filter kategori & pencarian real-time.
  * Direct Order WhatsApp button yang otomatis meng-generate format pesan pemesanan ke penjual.
  * Hero Section bernuansa *Pastry Elegance* (*Soft Pink & Creamy White*).
  * Design System Inspector panel yang mendemonstrasikan implementasi Design Tokens & 4 Komponen Reusable BEM.

---

## 2. Design Tokens Dasar (`src/tokens/tokens.css`)

### A. Color Palette
| Token CSS | Hex / Value | Deskripsi & Peran |
| :--- | :--- | :--- |
| `--amori-color-primary` | `#E85072` | Warna utama (Rose Strawberry Pink) untuk CTA & aksen |
| `--amori-color-primary-light` | `#FFF0F3` | Soft blush pink untuk background badge, hover & aksen lembut |
| `--amori-bg-main` | `#FFF8F9` | Background dasar halaman (putih bersemu pink pastel) |
| `--amori-bg-surface` | `#FFFFFF` | Permukaan kartu (*card*) dan container |
| `--amori-text-primary` | `#2D1F23` | Dark chocolate slate untuk kenyamanan membaca & kesan premium |
| `--amori-text-secondary` | `#635057` | Warna teks pendukung / deskripsi produk |
| `--amori-color-whatsapp` | `#25D366` | Aksi pemesanan instan via WhatsApp |

### B. Typography
* **Primary UI & Body:** `Plus Jakarta Sans` (Font modern karya anak bangsa, clean, memiliki legibilitas tinggi pada layar desktop maupun smartphone).
* **Display / Accent:** `Playfair Display` (Serif anggun untuk judul hero *"Made with love, just for you"*).
* **Font Scale:** `xs` (12px), `sm` (14px), `base` (16px), `lg` (18px), `xl` (20px), `2xl` (24px), `3xl` (32px), `4xl` (44px).

### C. Spacing & Radius
* **Spacing:** 4px, 8px, 12px, 16px, 20px, 24px, 32px, 48px, 64px.
* **Radius:** `sm` (8px), `md` (14px), `lg` (20px), `full` (9999px / pill shape).

---

## 3. Minimal 4 Komponen UI Reusable (Metodologi BEM)

### 1. Komponen `Button` (`src/components/Button/`)
* **Block:** `.amori-btn`
* **Elements:** `.amori-btn__icon`, `.amori-btn__text`, `.amori-btn__spinner`
* **Modifiers:**
  * Variant: `.amori-btn--primary`, `.amori-btn--secondary`, `.amori-btn--outline`, `.amori-btn--whatsapp`, `.amori-btn--ghost`
  * Size: `.amori-btn--sm`, `.amori-btn--md`, `.amori-btn--lg`
  * State: `.amori-btn--full-width`, `.amori-btn--loading`

### 2. Komponen `Badge` (`src/components/Badge/`)
* **Block:** `.amori-badge`
* **Elements:** `.amori-badge__dot`, `.amori-badge__text`, `.amori-badge__icon`
* **Modifiers:**
  * Variant: `.amori-badge--bestseller`, `.amori-badge--trending`, `.amori-badge--new`, `.amori-badge--discount`
  * Size: `.amori-badge--sm`, `.amori-badge--md`

### 3. Komponen `Card` (`src/components/Card/`)
* **Block:** `.amori-card`
* **Elements:** `.amori-card__media`, `.amori-card__image`, `.amori-card__badge-slot`, `.amori-card__wishlist`, `.amori-card__body`, `.amori-card__category`, `.amori-card__title`, `.amori-card__desc`, `.amori-card__rating`, `.amori-card__footer`, `.amori-card__price`, `.amori-card__actions`
* **Modifiers:**
  * Variant: `.amori-card--featured`, `.amori-card--compact`, `.amori-card--horizontal`

### 4. Komponen `Input` (`src/components/Input/`)
* **Block:** `.amori-input`
* **Elements:** `.amori-input__label`, `.amori-input__wrapper`, `.amori-input__control`, `.amori-input__icon-left`, `.amori-input__icon-right`, `.amori-input__hint`, `.amori-input__error-msg`
* **Modifiers:**
  * Shape: `.amori-input--rounded` (pill untuk pencarian/newsletter)
  * State: `.amori-input--error`, `.amori-input--disabled`
  * Size: `.amori-input--sm`, `.amori-input--md`, `.amori-input--lg`

---

## 4. Pengujian Responsivitas (Media Queries)
Halaman dirancang dengan *fluid layout* dan media query untuk berbagai resolusi:
1. **Desktop (> 1024px):** Grid 4 kolom untuk Best Sellers & 5 kolom untuk Trending Bento Cakes, menu navbar horizontal lengkap, hero layout 2 kolom berdampingan.
2. **Tablet (768px - 1023px):** Grid 3 kolom, hero beralih ke layout terpusat yang seimbang, value proposition 2 kolom.
3. **Mobile Screen (<= 768px & <= 480px):**
   * Grid beralih menjadi 2 kolom dan 1 kolom di layar kecil.
   * Navbar beralih menjadi hamburger menu drawer dengan tombol CTA WhatsApp full-width.
   * Tombol aksi dan form touch-friendly.

---

## 5. Cara Menjalankan Project
```bash
# Masuk ke direktori UTS
cd "d:\SEM 5\DESAIN SYSTEM\PRATIKUM\UTS"

# Menjalankan development server
npm run dev

# Buka di browser:
http://localhost:3000
```

