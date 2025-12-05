import Link from "next/link";
import {
  MapPin,
  Clock,
  Phone,
  Code2,
  Layers,
  Atom,
  Component,
  Globe, // Ikon Web
  Instagram, // Ikon IG
  MessageCircle, // Ikon WA (pengganti logo WA)
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border mt-auto pt-12 pb-8 relative overflow-hidden">
      {/* Hiasan Background Halus */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>

      <div className="container px-4 mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Kolom 1: Brand & Deskripsi */}
          <div className="space-y-4">
            <h3 className="font-bold text-xl flex items-center gap-2">
              BTL<span className="text-primary">Nusupan</span>
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Solusi kelistrikan terpercaya di Kabupaten Magelang. Instalasi
              baru, perbaikan korsleting, dan tambah daya dengan teknisi
              profesional.
            </p>
          </div>

          {/* Kolom 2: Kontak */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Kontak Kami</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <a
                href="https://wa.me/6281229849753"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-primary transition-colors w-fit"
              >
                <Phone className="size-4" /> 0812-2984-9753
              </a>
              <div className="flex items-center gap-2">
                <MapPin className="size-4 shrink-0" />
                <span>Nusupan, Salaman, Kab. Magelang</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="size-4 shrink-0" />
                <span>Senin - Minggu (24 Jam Darurat)</span>
              </div>
            </div>
          </div>

          {/* Kolom 3: Menu */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Menu</h4>
            <nav className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link
                href="/"
                className="hover:text-primary transition-colors w-fit"
              >
                Beranda
              </Link>
              <Link
                href="/services"
                className="hover:text-primary transition-colors w-fit"
              >
                Layanan
              </Link>
              <Link
                href="/galeri"
                className="hover:text-primary transition-colors w-fit"
              >
                Galeri Proyek
              </Link>
              <Link
                href="/tentang"
                className="hover:text-primary transition-colors w-fit"
              >
                Tentang Kami
              </Link>
            </nav>
          </div>

          {/* Kolom 4: Tech Stack & Developer Promo */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Built With</h4>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="text-[10px] font-medium text-muted-foreground bg-background px-2 py-1 rounded border border-border flex items-center gap-1">
                <Code2 className="size-3 text-foreground" /> Next.js 15
              </span>
              <span className="text-[10px] font-medium text-muted-foreground bg-background px-2 py-1 rounded border border-border flex items-center gap-1">
                <Atom className="size-3 text-blue-500" /> React
              </span>
              <span className="text-[10px] font-medium text-muted-foreground bg-background px-2 py-1 rounded border border-border flex items-center gap-1">
                <Layers className="size-3 text-sky-500" /> Tailwind v4
              </span>
              <span className="text-[10px] font-medium text-muted-foreground bg-background px-2 py-1 rounded border border-border flex items-center gap-1">
                <Component className="size-3 text-zinc-500" /> Shadcn UI
              </span>
            </div>

            {/* Promosi Developer (Icon Only) */}
            <div className="pt-2 border-t border-border/50">
              <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                Ingin website bisnis modern seperti ini? Hubungi{" "}
                <strong>Mattrizz</strong>:
              </p>
              <div className="flex items-center gap-4">
                {/* Website */}
                <a
                  href="https://mattrizz-portfolio.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-background p-2 rounded-full border hover:border-primary hover:text-primary hover:scale-110 transition-all"
                  title="Website Portfolio"
                >
                  <Globe className="size-5" />
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/6285649940845"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-background p-2 rounded-full border hover:border-green-500 hover:text-green-500 hover:scale-110 transition-all"
                  title="Chat WhatsApp"
                >
                  <MessageCircle className="size-5" />
                </a>

                {/* Instagram */}
                <a
                  href="https://instagram.com/rzlbaihaqi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-background p-2 rounded-full border hover:border-pink-500 hover:text-pink-500 hover:scale-110 transition-all"
                  title="Instagram"
                >
                  <Instagram className="size-5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} BTL Nusupan. Hak Cipta Dilindungi.</p>
        </div>
      </div>
    </footer>
  );
}
