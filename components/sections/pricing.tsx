import { CheckCircle2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export function PricingSection() {
  const prices = [
    { service: "Instalasi Titik Lampu", price: "Mulai Rp 50rb /titik" },
    { service: "Instalasi Stop Kontak", price: "Mulai Rp 55rb /titik" },
    { service: "Pasang Lampu Gantung/Hias", price: "Mulai Rp 100rb /unit" },
    { service: "Pengecekan Korsleting", price: "Mulai Rp 75rb (Jasa)" },
    { service: "Ganti MCB / Sekring", price: "Mulai Rp 50rb /unit" },
    { service: "Instalasi Radar Toren", price: "Mulai Rp 150rb /unit" },
  ];

  return (
    <section className="py-20 bg-muted/30 border-y border-border" id="harga">
      <div className="container px-4 mx-auto max-w-5xl">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bagian Kiri: Penjelasan */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-6">
              Transparansi Harga
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              Kami percaya pelanggan berhak tahu estimasi biaya sebelum
              pengerjaan. Harga di samping adalah{" "}
              <strong>biaya jasa tenaga</strong> (belum termasuk material).
            </p>
            <div className="space-y-4">
              <div className="flex gap-3">
                <CheckCircle2 className="size-6 text-primary shrink-0" />
                <p className="text-sm text-muted-foreground">
                  Harga bisa lebih murah untuk pengerjaan borongan (banyak
                  titik).
                </p>
              </div>
              <div className="flex gap-3">
                <CheckCircle2 className="size-6 text-primary shrink-0" />
                <p className="text-sm text-muted-foreground">
                  Gratis konsultasi via WhatsApp sebelum survei lokasi.
                </p>
              </div>
            </div>
          </div>

          {/* Bagian Kanan: Tabel Harga */}
          <Card className="overflow-hidden border-none shadow-xl">
            <CardHeader className="bg-primary text-primary-foreground py-6">
              <CardTitle className="text-xl text-center">
                Estimasi Biaya Jasa
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="w-[60%] pl-6 h-12">
                      Jenis Pekerjaan
                    </TableHead>
                    <TableHead className="text-right pr-6 h-12">
                      Estimasi Harga
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {prices.map((item, index) => (
                    <TableRow key={index} className="hover:bg-muted/50">
                      <TableCell className="font-medium pl-6 py-4">
                        {item.service}
                      </TableCell>
                      <TableCell className="text-right pr-6 py-4 font-bold text-primary">
                        {item.price}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              <div className="p-4 bg-muted/50 text-xs text-center text-muted-foreground border-t">
                *Harga dapat berubah sesuai tingkat kesulitan dan jarak lokasi.
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
