import { Phone } from "lucide-react";

export function FloatingWA() {
  return (
    <a
      href="https://wa.me/6281229849753"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-4 text-white shadow-2xl transition-transform hover:scale-110 hover:shadow-green-500/50"
      aria-label="Chat via WhatsApp"
    >
      <Phone className="size-6 fill-white" />
      <span className="font-bold hidden sm:inline">Chat Teknisi</span>
    </a>
  );
}
