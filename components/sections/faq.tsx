import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export function FaqSection() {
  const faqs = [
    {
      question: "Berapa biaya jasa per titik?",
      answer:
        "Biaya jasa instalasi mulai dari Rp 50.000 per titik (tergantung tingkat kesulitan dan lokasi). Untuk perbaikan korsleting atau borongan, kami perlu survei atau konsultasi dulu via WhatsApp untuk estimasi yang akurat.",
    },
    {
      question: "Apakah melayani panggilan darurat malam hari?",
      answer:
        "Ya, kami standby 24 jam untuk kondisi darurat seperti mati lampu total atau korsleting berbahaya. Namun, mungkin ada penyesuaian biaya untuk pengerjaan di luar jam kerja normal.",
    },
    {
      question: "Area mana saja yang dilayani?",
      answer:
        "Fokus utama kami di Nusupan dan sekitarnya. Kami juga melayani area Kabupaten Magelang lainnya seperti Muntilan, Salaman, Borobudur, hingga Mertoyudan.",
    },
    {
      question: "Apakah ada garansi perbaikan?",
      answer:
        "Tentu! Kami memberikan garansi servis selama 7 hari. Jika masalah yang sama muncul kembali dalam kurun waktu tersebut, kami perbaiki GRATIS.",
    },
    {
      question: "Apakah harga sudah termasuk bahan/material?",
      answer:
        "Harga yang tertera biasanya hanya jasa tenaga. Untuk material (kabel, lampu, saklar), Anda bisa beli sendiri atau titip kami belikan (dengan nota transparan).",
    },
  ];

  return (
    <section className="py-20 bg-background" id="faq">
      <div className="container px-4 mx-auto max-w-3xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            Pertanyaan Umum
          </h2>
          <p className="text-muted-foreground">
            Hal yang sering ditanyakan pelanggan sebelum memesan jasa kami.
          </p>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left font-medium text-lg">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
