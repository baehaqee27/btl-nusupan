import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex h-[80vh] flex-col items-center justify-center space-y-4 text-center px-4">
      <div className="bg-destructive/10 p-4 rounded-full">
        <AlertTriangle className="size-12 text-destructive" />
      </div>
      <h1 className="text-4xl font-bold">Halaman Tidak Ditemukan</h1>
      <p className="text-muted-foreground max-w-md">
        Sepertinya kabelnya putus. Halaman yang Anda cari tidak ada atau sedang
        dalam perbaikan.
      </p>
      <Button asChild className="mt-8">
        <Link href="/">Kembali ke Beranda</Link>
      </Button>
    </div>
  );
}
