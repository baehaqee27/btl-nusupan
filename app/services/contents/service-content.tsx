"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Sun,
  CloudLightning,
  Home,
  Factory,
  ShieldCheck,
  ArrowRight,
  Phone,
  Briefcase,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServicesSection } from "@/components/sections/services";
import { Badge } from "@/components/ui/badge";

export function ServicesContent() {
  const whatsappUrl =
    "https://wa.me/6281229849753?text=Halo%20saya%20tertarik%20dengan%20layanan%20khusus...";

  const services = [
    {
      title: "Pemasangan Listrik Tenaga Surya",
      description:
        "Solusi hemat energi jangka panjang. Paket lengkap perencanaan, instalasi, hingga perizinan net-metering PLN.",
      details: [
        "Panel Surya Tier 1",
        "Inverter Bergaransi",
        "Monitoring System via App",
        "Bebas Biaya Perawatan 1 Tahun",
      ],
      icon: Sun,
    },
    {
      title: "Pemasangan Penangkal Petir",
      description:
        "Proteksi maksimal bangunan. Sistem elektrostatis radius luas atau konvensional sesuai standar Disnaker.",
      details: [
        "Sertifikat Disnaker",
        "Grounding < 5 Ohm",
        "Material Tembaga Murni",
        "Garansi Instalasi",
      ],
      icon: CloudLightning,
    },
    {
      title: "Instalasi Listrik Rumah & Ruko",
      description:
        "Pemasangan instalasi baru atau renovasi standar PUIL. Aman, rapi, dan bebas risiko korsleting.",
      details: [
        "Perencanaan Titik Lampu",
        "Pemasangan Box MCB",
        "Instalasi Stop Kontak",
        "Uji Kelayakan Arus",
      ],
      icon: Home,
    },
    {
      title: "Instalasi Listrik Industri",
      description:
        "Layanan kelistrikan pabrik dan gudang. Menangani tegangan menengah/rendah dengan tim bersertifikat.",
      details: [
        "Panel Distribusi (LVMDP)",
        "Kabel Tray & Ladder",
        "Kapasitor Bank",
        "Instalasi Genset",
      ],
      icon: Factory,
    },
    {
      title: "Audit & Maintenance",
      description:
        "Cegah kebakaran dan kerusakan alat elektronik dengan pemeriksaan rutin sistem kelistrikan Anda.",
      details: [
        "Thermal Imaging",
        "Uji Tahanan Isolasi",
        "Balancing Beban",
        "Laporan Teknis Lengkap",
      ],
      icon: ShieldCheck,
    },
    {
      title: "Tambah Daya & Pasang Baru",
      description:
        "Bantu pengurusan administrasi dan teknis ke PLN untuk pasang baru atau tambah daya tanpa ribet.",
      details: [
        "Surat Laik Operasi (SLO)",
        "NIDI",
        "Pemasangan Kwh Meter",
        "Aktivasi Cepat",
      ],
      icon: Zap,
    },
  ];

  return (
    <section className="min-h-screen bg-background text-foreground pt-32 pb-20">
      <div className="container px-4 mx-auto max-w-7xl">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-center mb-12 space-y-4"
        >
          <Badge
            variant="outline"
            className="px-4 py-1 text-primary border-primary/20 bg-primary/5"
          >
            <Briefcase className="mr-2 size-3" /> Layanan Kerja
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight">
            Layanan <span className="text-primary">Unggulan</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Solusi komprehensif untuk setiap kebutuhan energi Anda. Dikerjakan
            oleh profesional, dijamin aman dan bergaransi.
          </p>
        </motion.div>

        {/* Grid Services */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group flex flex-col p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all hover:shadow-xl relative overflow-hidden"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <service.icon className="h-8 w-8" />
                </div>
                {/* Hiasan hover arrow */}
                <div className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 text-primary">
                  <ArrowRight className="h-6 w-6" />
                </div>
              </div>

              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6 flex-1 leading-relaxed">
                {service.description}
              </p>

              <div className="space-y-3 pt-4 border-t border-border/50">
                {service.details.map((detail, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    {detail}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mb-14">
          <ServicesSection />
        </div>
        {/* CTA Bottom */}
        <div className="bg-muted/30 border border-primary/20 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/5 -z-10" />
          <h2 className="text-3xl font-bold mb-4">Butuh Layanan Khusus?</h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Kami siap mendiskusikan kebutuhan spesifik proyek Anda. Hubungi kami
            untuk konsultasi gratis dan penawaran harga.
          </p>
          <Button size="lg" className="h-12 px-8 text-base shadow-lg" asChild>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              <Phone className="mr-2 h-5 w-5" /> Hubungi Kami Sekarang
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
