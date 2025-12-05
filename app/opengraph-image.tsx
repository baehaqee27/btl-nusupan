import { ImageResponse } from "next/og";
import { join } from "path";
import { readFileSync } from "fs";

// HAPUS BARIS INI: export const runtime = 'edge';
// (Kita pakai default Node.js runtime biar bisa baca file gambar lokal)

export const alt = "BTL Nusupan - Jasa Listrik & Solar Panel";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  // 1. Baca file gambar dari folder public
  // Pastikan nama file & folder sesuai: public/images/hero.jpeg
  const heroPath = join(process.cwd(), "public/images/hero.jpeg");
  const heroImage = readFileSync(heroPath);

  // 2. Ubah Buffer jadi ArrayBuffer agar bisa dibaca ImageResponse
  const heroMapper = heroImage.buffer.slice(
    heroImage.byteOffset,
    heroImage.byteOffset + heroImage.byteLength
  ) as ArrayBuffer;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          // GANTI GRADIENT DENGAN FOTO
          // Kita pakai <img> mutlak di belakang sebagai background
          position: "relative",
          backgroundColor: "#0f172a", // Fallback color
        }}
      >
        {/* --- LAYER 1: FOTO BACKGROUND --- */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroMapper as any}
          alt="Background"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            opacity: 0.6, // Bikin agak gelap biar teks terbaca
          }}
        />

        {/* --- LAYER 2: OVERLAY GELAP (Opsional, biar makin terbaca) --- */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(15,23,42,0.4), rgba(15,23,42,0.9))",
          }}
        />

        {/* --- LAYER 3: KONTEN TEKS (Sama kayak sebelumnya) --- */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 10, // Pastikan di atas foto
            textAlign: "center",
          }}
        >
          {/* Ikon Listrik */}
          <div
            style={{
              display: "flex",
              background: "#0ea5e9",
              borderRadius: "20px",
              padding: "20px",
              marginBottom: "30px",
              boxShadow: "0 10px 50px rgba(0,0,0,0.5)",
            }}
          >
            <svg
              width="80"
              height="80"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon
                points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"
                fill="white"
                stroke="none"
              />
            </svg>
          </div>

          <div
            style={{
              fontSize: 70,
              fontWeight: "bold",
              marginBottom: 20,
              textShadow: "0 4px 20px rgba(0,0,0,0.8)",
            }}
          >
            BTL Nusupan
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#e2e8f0",
              textShadow: "0 2px 10px rgba(0,0,0,0.8)",
            }}
          >
            Jasa Listrik • Solar Panel • Penangkal Petir
          </div>
          <div
            style={{
              marginTop: 40,
              fontSize: 24,
              background: "rgba(255,255,255,0.15)",
              border: "1px solid rgba(255,255,255,0.2)",
              padding: "10px 30px",
              borderRadius: "50px",
              color: "white",
            }}
          >
            Magelang & Sekitarnya
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
