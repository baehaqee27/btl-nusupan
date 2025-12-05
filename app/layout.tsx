import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Navbar } from "@/components/layouts/navbar";
import { Footer } from "@/components/layouts/footer";
import "./globals.css";
import ThemeProvider from "@/components/theme-provider";
import { BackgroundPattern } from "@/components/ui/background-pattern";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "BTL Nusupan | Solusi Listrik & Tenaga Surya Terpercaya",
    template: "%s | BTL Nusupan",
  },
  description:
    "Jasa instalasi listrik profesional, pemasangan panel surya (PLTS), penangkal petir, dan perbaikan kelistrikan di Magelang, Yogyakarta, dan sekitarnya. Berpengalaman dan bersertifikat.",
  keywords: [
    "Instalasi Listrik",
    "Tukang Listrik Magelang",
    "Tukang Listrik Jogja",
    "Pasang Solar Panel",
    "PLTS Atap",
    "Penangkal Petir",
    "Perbaikan Listrik",
    "BTL Nusupan",
  ],
  authors: [{ name: "BTL Nusupan" }],
  creator: "BTL Nusupan",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://btlnusupan.verrcel.app",
    title: "BTL Nusupan | Solusi Listrik & Tenaga Surya Terpercaya",
    description:
      "Jasa instalasi listrik profesional, pemasangan panel surya (PLTS), penangkal petir, dan perbaikan kelistrikan di Magelang, Yogyakarta, dan sekitarnya.",
    siteName: "BTL Nusupan",
  },
  verification: {
    google: "GYjWtf-U9BW-tYr65UUez_7co8WDAKDm4Bt-vwxmbBo",
  },
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth relative" suppressHydrationWarning>
      <body
        className={`${jakarta.variable} font-sans antialiased bg-background text-foreground flex flex-col min-h-screen`}
      >
        <BackgroundPattern />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />

          <main className="flex-1">{children}</main>

          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
