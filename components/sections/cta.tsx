import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CtaSection() {
  return (
    <section
      id="kontak"
      className="py-24 bg-primary text-primary-foreground relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

      <div className="container px-4 mx-auto max-w-4xl text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold mb-6 tracking-tight">
          Jangan Tunggu Sampai Korslet!
        </h2>
        <p className="text-primary-foreground/90 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Pencegahan lebih murah daripada perbaikan total. Hubungi kami untuk
          pengecekan instalasi listrik rumah Anda sekarang.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="h-14 px-8 text-lg font-bold shadow-2xl w-full sm:w-auto"
          >
            <a href="https://wa.me/6281229849753">
              <MessageCircle className="mr-2 size-5" /> Chat WhatsApp
            </a>
          </Button>

          <Button
            asChild
            size="lg"
            variant="outline"
            className="h-14 px-8 text-lg font-bold bg-transparent text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10 hover:text-primary-foreground w-full sm:w-auto"
          >
            <a href="tel:+6281229849753">
              <Phone className="mr-2 size-5" /> Telpon Biasa
            </a>
          </Button>
        </div>

        <p className="mt-8 text-sm text-primary-foreground/60">
          *Respon cepat pada jam kerja 08.00 - 20.00 WIB
        </p>
      </div>
    </section>
  );
}
