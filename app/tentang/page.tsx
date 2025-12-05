import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Users, Zap, Award, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Profil BTL Nusupan, penyedia jasa kelistrikan berpengalaman. Visi kami adalah memberikan solusi energi yang aman dan efisien.",
};

export default function TentangPage() {
  return (
    <div className="pb-20">
      {/* 1. Hero Section Sederhana */}
      <section className="bg-muted/30 py-16 md:py-24 border-b">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl mb-6">
            Mengalirkan Energi untuk{" "}
            <span className="text-primary">Warga Magelang</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            Berawal dari peralatan sederhana di tahun 2018, kini Listrik Nusupan
            berkembang menjadi mitra kelistrikan terpercaya di area Salaman dan
            sekitarnya.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-5xl py-16 space-y-20">
        {/* 2. Story / Visi Misi */}
        <section className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-primary font-bold tracking-wide text-sm uppercase">
              <Zap className="size-4" /> Cerita Kami
            </div>
            <h2 className="text-3xl font-bold">
              Bukan Sekadar Tukang, Tapi Solusi.
            </h2>
            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
              <p>
                Kami memahami betapa frustrasinya saat listrik di rumah
                bermasalah. Gelap, panas, dan aktivitas terhenti. Itulah kenapa
                Listrik Nusupan hadir.
              </p>
              <p>
                Kami bukan sekadar menyambung kabel. Kami memastikan setiap
                sambungan aman dari risiko kebakaran, rapi dipandang mata, dan
                awet untuk jangka panjang.
              </p>
            </div>
            <div className="flex gap-4 pt-4">
              <div className="flex flex-col gap-1">
                <h3 className="text-3xl font-bold text-foreground">500+</h3>
                <p className="text-sm text-muted-foreground">
                  Titik Lampu Terpasang
                </p>
              </div>
              <Separator orientation="vertical" className="h-12" />
              <div className="flex flex-col gap-1">
                <h3 className="text-3xl font-bold text-foreground">300+</h3>
                <p className="text-sm text-muted-foreground">Klien Puas</p>
              </div>
            </div>
          </div>
          {/* Visual Kotak Miring - Gaya Modern */}
          <div className="relative h-[400px] w-full bg-slate-100 rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 border border-slate-200">
            {/* Ganti dengan foto profil kamu/tim sedang kerja */}
            <Image
              src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=800&auto=format&fit=crop"
              alt="Teknisi sedang bekerja"
              fill
              className="object-cover"
            />
          </div>
        </section>

        <Separator />

        {/* 3. Nilai Kami (Values) */}
        <section>
          <h2 className="text-3xl font-bold text-center mb-12">
            Standar Kerja Kami
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ValueCard
              icon={<ShieldCheck className="size-10 text-primary" />}
              title="Safety First"
              desc="Kami mengikuti standar PUIL (Persyaratan Umum Instalasi Listrik). Keamanan keluarga Anda nomor satu."
            />
            <ValueCard
              icon={<Award className="size-10 text-primary" />}
              title="Rapi & Bersih"
              desc="Kami pantang pulang sebelum lokasi kerja bersih. Instalasi kabel dijamin lurus dan enak dilihat."
            />
            <ValueCard
              icon={<Users className="size-10 text-primary" />}
              title="Ramah & Jujur"
              desc="Konsultasi enak, harga transparan di awal. Tidak ada biaya siluman di akhir pekerjaan."
            />
          </div>
        </section>

        {/* 4. CTA Bottom */}
        <section className="bg-primary text-primary-foreground rounded-3xl p-8 md:p-12 text-center shadow-lg relative overflow-hidden">
          {/* Pattern Hiasan */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-white via-transparent to-transparent" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold">
              Butuh Bantuan Listrik Sekarang?
            </h2>
            <p className="text-primary-foreground/90 text-lg">
              Jangan ragu untuk sekadar bertanya atau konsultasi masalah
              kelistrikan Anda. Gratis!
            </p>
            <div className="flex justify-center gap-4">
              <Button
                asChild
                size="lg"
                variant="secondary"
                className="shadow-lg"
              >
                <a href="https://wa.me/6281229849753">
                  <Phone className="mr-2 size-4" /> Hubungi Kami
                </a>
              </Button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

// Komponen Kecil Helper
function ValueCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <Card className="text-center border-none shadow-none bg-transparent">
      <CardContent className="pt-6 flex flex-col items-center gap-4">
        <div className="p-4 bg-primary/10 rounded-full mb-2">{icon}</div>
        <h3 className="font-bold text-xl">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{desc}</p>
      </CardContent>
    </Card>
  );
}
