import Link from "next/link";
import Image from "next/image";
import { MapPin, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const whatsappUrl =
    "https://wa.me/6281229849753?text=Halo%20Tukang%20Listrik%20BTL%20Nusupan...";

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* 1. Background Image */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/hero.jpeg"
          alt="Teknisi Listrik Profesional"
          fill
          className="object-cover object-[25%_center] sm:object-center"
          priority
        />
      </div>

      {/* 2. Overlay (Sedikit dipergelap biar teks mobile lebih kebaca) */}
      <div className="absolute inset-0 -z-10 bg-zinc-950/50" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/20 to-transparent" />

      {/* 3. Konten */}
      <div className="container px-4 mx-auto max-w-5xl relative z-10 text-center flex flex-col items-center">
        {/* Badge Lokasi */}
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-xs sm:text-sm font-medium text-zinc-300 mb-6 backdrop-blur-md">
          <MapPin className="size-3.5 text-primary shrink-0" />
          <a
            href="https://goo.gl/maps/..." // Ganti link maps asli biar UX bagus
            target="_blank"
            rel="noopener noreferrer"
            className="truncate max-w-[250px] sm:max-w-none hover:text-white transition-colors"
          >
            Area Layanan: Nusupan & Kab. Magelang
          </a>
        </div>

        {/* HEADLINE DIPERBAIKI */}
        {/* Menggunakan 'block' di span agar 'Hidup Nyaman' turun ke baris baru dan menyatu */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-6 text-zinc-100 drop-shadow-lg leading-tight">
          Listrik Aman, <br className="block" /> {/* Selalu break baris */}
          <span className="text-primary mt-1 inline-block">Hidup Nyaman</span>
        </h1>

        <p className="text-base sm:text-lg text-zinc-200 max-w-xl mx-auto mb-8 leading-relaxed font-medium px-2">
          Jasa instalasi dan perbaikan listrik panggilan. Respon cepat, teknisi
          berpengalaman, dan harga transparan untuk warga Magelang.
        </p>

        {/* TOMBOL DIPERBAIKI (Full Width di Mobile) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto h-12 sm:h-14 px-8 text-base sm:text-lg shadow-xl shadow-primary/20 hover:scale-105 transition-transform bg-primary text-primary-foreground border-none"
          >
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Zap className="mr-2 size-5" /> Panggil Sekarang
            </a>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full sm:w-auto h-12 sm:h-14 px-8 text-base sm:text-lg bg-white/5 border-white/20 text-zinc-100 hover:bg-white/10 hover:text-white transition-colors"
          >
            <Link href="#layanan">
              Lihat Layanan <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
