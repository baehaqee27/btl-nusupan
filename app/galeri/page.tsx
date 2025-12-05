import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Camera, MapPin } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Galeri Proyek",
  description:
    "Lihat dokumentasi pemasangan panel surya, instalasi listrik rumah, dan penangkal petir yang telah kami kerjakan di Magelang dan sekitarnya.",
};

// Data Dummy Galeri (Ganti src dengan foto aslimu nanti)
const projects = [
  {
    id: 1,
    category: "instalasi",
    title: "Instalasi Rumah Baru Type 45",
    location: "Salaman, Magelang",
    image:
      "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 2,
    category: "perbaikan",
    title: "Perbaikan Panel Korslet",
    location: "Muntilan",
    image:
      "https://images.unsplash.com/photo-1544724569-5f546fd6dd2d?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    category: "instalasi",
    title: "Pemasangan Lampu Gantung Cafe",
    location: "Borobudur",
    image:
      "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 4,
    category: "project",
    title: "Rewiring Masjid Al-Ikhlas",
    location: "Nusupan",
    image:
      "https://images.unsplash.com/photo-1558402529-d2638a7023e9?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 5,
    category: "perbaikan",
    title: "Ganti MCB Terbakar",
    location: "Mertoyudan",
    image:
      "https://images.unsplash.com/photo-1581092921461-eab62e97a782?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 6,
    category: "instalasi",
    title: "Instalasi Grounding System",
    location: "Secang",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
  },
];

export default function GaleriPage() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      {/* Header Halaman */}
      <div className="text-center mb-12 space-y-4">
        <Badge
          variant="outline"
          className="px-4 py-1 text-primary border-primary/20 bg-primary/5"
        >
          <Camera className="mr-2 size-3" /> Dokumentasi Pekerjaan
        </Badge>
        <h1 className="text-3xl font-bold md:text-5xl">Galeri Proyek</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Bukti nyata hasil kerja kami di lapangan. Kerapian dan keamanan adalah
          prioritas utama setiap instalasi.
        </p>
      </div>

      {/* Filter Tabs */}
      <Tabs defaultValue="all" className="w-full">
        <div className="flex justify-center mb-8">
          <TabsList className="grid w-full max-w-md grid-cols-4">
            <TabsTrigger value="all">Semua</TabsTrigger>
            <TabsTrigger value="instalasi">Instalasi</TabsTrigger>
            <TabsTrigger value="perbaikan">Servis</TabsTrigger>
            <TabsTrigger value="project">Proyek</TabsTrigger>
          </TabsList>
        </div>

        {/* Content Tabs (Looping logic biar ga copas code berkali-kali) */}
        {["all", "instalasi", "perbaikan", "project"].map((tab) => (
          <TabsContent key={tab} value={tab} className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects
                .filter((p) => tab === "all" || p.category === tab)
                .map((item) => (
                  <Dialog key={item.id}>
                    <DialogTrigger asChild>
                      {/* Card dijadikan Trigger (Tombol) */}
                      <Card className="cursor-pointer overflow-hidden group border-muted hover:border-primary/50 transition-all duration-300">
                        <CardContent className="p-0">
                          <AspectRatio ratio={4 / 3}>
                            <div className="relative w-full h-full">
                              <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <p className="text-white font-medium bg-black/50 px-3 py-1 rounded-full text-sm">
                                  Lihat Detail
                                </p>
                              </div>
                            </div>
                          </AspectRatio>
                          <div className="p-4">
                            <h3 className="font-semibold text-base line-clamp-1">
                              {item.title}
                            </h3>
                            <p className="text-sm text-muted-foreground flex items-center mt-1">
                              <MapPin className="size-3.5 mr-1" />{" "}
                              {item.location}
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </DialogTrigger>

                    {/* Isi Popup (Lightbox) */}
                    <DialogContent className="max-w-4xl p-0 overflow-hidden bg-transparent border-none shadow-none text-white">
                      {/* Title wajib ada utk screen reader, tapi kita sembunyiin visualnya biar bersih */}

                      <DialogTitle className="sr-only">
                        {item.title}
                      </DialogTitle>

                      <div className="relative w-full aspect-video md:aspect-[16/9] rounded-lg overflow-hidden bg-black/90">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-contain"
                          priority
                        />
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                        <h3 className="text-lg font-bold text-white">
                          {item.title}
                        </h3>
                        <p className="text-white/80 text-sm">{item.location}</p>
                      </div>
                    </DialogContent>
                  </Dialog>
                ))}
            </div>
            {/* Empty State Jika Kosong */}
            {projects.filter((p) => tab === "all" || p.category === tab)
              .length === 0 && (
              <div className="text-center py-20 bg-muted/20 rounded-xl">
                <p className="text-muted-foreground">
                  Belum ada dokumentasi untuk kategori ini.
                </p>
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
