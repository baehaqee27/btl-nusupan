import { Lightbulb, Wrench, Home, Zap, ShieldAlert, Cable } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"; // Pakai component shadcn

const services = [
  {
    icon: <Lightbulb className="size-8 text-primary" />,
    title: "Instalasi Lampu",
    desc: "Pasang titik lampu baru, downlight, lampu gantung, hingga lampu taman otomatis.",
  },
  {
    icon: <ShieldAlert className="size-8 text-destructive" />,
    title: "Perbaikan Korsleting",
    desc: "Layanan darurat 24 jam untuk mencari titik korsleting dan perbaikan agar listrik nyala kembali.",
  },
  {
    icon: <Home className="size-8 text-primary" />,
    title: "Instalasi Rumah Baru",
    desc: "Perancangan dan pemasangan instalasi listrik dari nol sesuai standar PLN (PUIL).",
  },
  {
    icon: <Zap className="size-8 text-primary" />,
    title: "Tambah Daya & Panel",
    desc: "Ganti MCB, perapian box panel yang semrawut, dan pembagian grup daya (fasa).",
  },
  {
    icon: <Wrench className="size-8 text-primary" />,
    title: "Servis Peralatan",
    desc: "Pemasangan kipas angin gantung, water heater listrik, dan exhaust fan.",
  },
  {
    icon: <Cable className="size-8 text-primary" />,
    title: "Grounding System",
    desc: "Pemasangan arde/grounding untuk keamanan perangkat elektronik dari petir/kebocoran arus.",
  },
];

export function ServicesSection() {
  return (
    <section id="layanan" className="py-24">
      <div className="container px-4 mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight lg:text-4xl mb-4">
            Layanan Lengkap
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Kami menangani segala jenis masalah kelistrikan rumah tangga maupun
            ruko.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((item, index) => (
            <Card
              key={index}
              className="border-muted-foreground/10 hover:border-primary/50 transition-colors hover:shadow-lg bg-background"
            >
              <CardHeader>
                <div className="mb-4 bg-primary/10 w-fit p-3 rounded-xl">
                  {item.icon}
                </div>
                <CardTitle className="text-xl">{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
