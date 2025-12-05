import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "BTL Nusupan - Tukang Listrik & Solar Panel",
    short_name: "BTL Nusupan",
    description:
      "Jasa instalasi listrik, solar panel, dan penangkal petir di Magelang.",
    start_url: "/",
    display: "standalone",
    background_color: "#0f172a", // Warna background saat loading (sesuai dark mode)
    theme_color: "#0ea5e9", // Warna bar browser (sesuai primary color)
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      // Nanti bisa tambah icon PNG ukuran 192x192 atau 512x512 di sini
    ],
  };
}
