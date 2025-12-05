import { CheckCircle2, ThumbsUp, Clock, Wallet } from "lucide-react";

export function FeaturesSection() {
  const features = [
    {
      icon: <ThumbsUp className="size-6 text-primary" />,
      title: "Teknisi Berpengalaman",
      desc: "Dikerjakan oleh tukang asli Magelang yang sudah paham seluk beluk instalasi listrik puluhan tahun.",
    },
    {
      icon: <Clock className="size-6 text-primary" />,
      title: "Respon Cepat",
      desc: "Chat WhatsApp langsung dibalas. Kami berusaha datang secepat mungkin untuk kasus darurat.",
    },
    {
      icon: <Wallet className="size-6 text-primary" />,
      title: "Harga Masuk Akal",
      desc: "Biaya jasa standar kampung, bukan harga 'nembak'. Rincian biaya dijelaskan di awal.",
    },
    {
      icon: <CheckCircle2 className="size-6 text-primary" />,
      title: "Garansi Pekerjaan",
      desc: "Ada masalah lagi setelah diperbaiki? Kami cek ulang tanpa biaya tambahan (S&K berlaku).",
    },
  ];

  return (
    <section id="keunggulan" className="py-24 bg-background">
      <div className="container px-4 mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Bagian Kiri: Teks & List */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight lg:text-4xl mb-6">
              Kenapa Memilih Jasa Kami?
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Listrik adalah hal vital dan berbahaya jika ditangani sembarangan.
              Kami bekerja dengan prinsip{" "}
              <strong>K3 (Keamanan, Kerapian, Kecepatan)</strong>.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="flex flex-col gap-2 rounded-lg border p-4 bg-muted/10"
                >
                  <div className="bg-background p-2 w-fit rounded-full shadow-sm border">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-lg">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {feature.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bagian Kanan: Visual/Placeholder */}
          <div className="relative aspect-square lg:aspect-auto lg:h-[500px] rounded-2xl overflow-hidden bg-muted border flex items-center justify-center">
            {/* Pattern Background */}
            <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-50" />

            <div className="relative z-10 text-center p-8 bg-background/80 backdrop-blur-md rounded-2xl border shadow-2xl max-w-xs transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="text-5xl font-black text-primary mb-2">100+</div>
              <div className="text-lg font-medium text-foreground">
                Rumah Terbantu
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Di area Nusupan & sekitarnya
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
