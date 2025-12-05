# ⚡ BTL Nusupan - Modern Electrical Services Website

![BTL Nusupan Banner](public/images/hero.jpeg)

Website profil bisnis (Company Profile) modern untuk jasa instalasi listrik, panel surya (PLTS), dan penangkal petir di area Magelang & Yogyakarta. Dibangun dengan fokus pada performa, SEO, dan pengalaman pengguna (UX) yang interaktif.

## 🚀 Tech Stack

Project ini dibangun menggunakan teknologi web modern terkini:

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (OKLCH Colors & CSS Variables)
- **UI Components:** [Shadcn UI](https://ui.shadcn.com/) (Radix UI)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Theme:** `next-themes` (Dark/Light Mode Support)

## ✨ Fitur Utama

- **🎨 Modern UI/UX:** Desain bersih dengan tipografi _Plus Jakarta Sans_.
- **bad 🌓 Dark Mode:** Dukungan tema gelap/terang dengan animasi transisi yang halus.
- **📱 Fully Responsive:** Tampilan optimal di Mobile, Tablet, dan Desktop.
- **⚡ Performance:** Skor Lighthouse tinggi dengan optimasi gambar `next/image`.
- **🔍 SEO Optimized:**
  - Metadata dinamis per halaman.
  - Auto-generated `sitemap.xml` & `robots.txt`.
  - Open Graph Image (OG Image) dinamis untuk sharing link yang cantik.
- **🖼️ Galeri Interaktif:** Filter kategori proyek dan fitur Zoom (Lightbox) pada gambar.
- **💬 WhatsApp Integration:** Tombol Floating WA dan CTA langsung mengarah ke chat.
- **🌊 Custom Background:** Pattern SVG unik dengan nuansa Batik & Listrik.

## 📂 Struktur Folder

```bash
├── app/
│   ├── galeri/          # Halaman Galeri
│   ├── services/        # Halaman Layanan Lengkap
│   ├── tentang/         # Halaman Tentang Kami
│   ├── layout.tsx       # Root Layout (Navbar, Footer, Providers)
│   ├── page.tsx         # Landing Page
│   ├── globals.css      # Tailwind v4 CSS Variables
│   ├── opengraph-image.tsx # OG Image Generator
│   └── ...
├── components/
│   ├── layout/          # Navbar & Footer
│   ├── sections/        # Bagian-bagian halaman (Hero, CTA, Features, dll)
│   └── ui/              # Komponen Shadcn (Button, Card, Sheet, dll)
└── public/              # Aset statis
```
