"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Zap,
  Phone,
  Menu,
  Home,
  Briefcase,
  Images,
  Info,
  MessageCircle,
  MapPin,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
// import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
  SheetFooter,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import ThemeToggle from "../ui/theme-toggle";
import { Logo } from "./logo";

export function Navbar() {
  const pathname = usePathname();
  const whatsappUrl = "https://wa.me/6281229849753";

  const menuItems = [
    { label: "Beranda", href: "/", icon: <Home className="size-5" /> },
    {
      label: "Layanan",
      href: "/services",
      icon: <Briefcase className="size-5" />,
    },
    {
      label: "Galeri Proyek",
      href: "/galeri",
      icon: <Images className="size-5" />,
    },
    {
      label: "Tentang Kami",
      href: "/tentang",
      icon: <Info className="size-5" />,
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between max-w-6xl">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <Logo />
        </Link>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex gap-4 text-sm font-medium items-center">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "hover:text-primary transition-colors relative group py-2 px-2",
                pathname === item.href
                  ? "text-primary font-bold"
                  : "text-muted-foreground"
              )}
            >
              {item.label}
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>
          ))}

          {/* Divider kecil */}
          <div className="h-6 w-px bg-border mx-2" />

          {/* TOGGLE THEME DI SINI */}
          <ThemeToggle />

          <Button
            asChild
            size="sm"
            className="ml-2 shadow-lg shadow-primary/20"
          >
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              <Phone className="mr-2 size-4" /> Hubungi Kami
            </a>
          </Button>
        </nav>

        {/* MOBILE MENU */}
        <div className="md:hidden flex items-center gap-2">
          {/* Toggle Theme juga muncul di Mobile di luar hamburger biar gampang */}
          <ThemeToggle />

          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="-mr-2 hover:bg-transparent"
              >
                <Menu className="size-7 text-foreground" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            {/* ... (Sisa kode Sheet sama persis kayak sebelumnya) ... */}
            <SheetContent
              side="right"
              className="flex flex-col w-[85vw] sm:w-[350px] p-0 border-l border-border/50"
            >
              {/* SAMA KAYAK KODE NAVBAR SEBELUMNYA */}
              <SheetHeader className="p-6 border-b bg-muted/10 text-left">
                <SheetTitle className="flex items-center gap-2 text-xl font-bold">
                  <div className="bg-primary text-primary-foreground p-1.5 rounded-md">
                    <Zap className="size-5 fill-current" />
                  </div>
                  Listrik Nusupan
                </SheetTitle>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto py-4">
                <nav className="flex flex-col px-2 space-y-1">
                  {menuItems.map((item) => (
                    <SheetClose key={item.href} asChild>
                      <Link
                        href={item.href}
                        className={cn(
                          "flex items-center justify-between gap-3 px-4 py-3.5 rounded-lg text-sm font-medium transition-all",
                          "hover:bg-primary/10 hover:text-primary active:scale-[0.98]",
                          pathname === item.href
                            ? "bg-primary/10 text-primary font-semibold"
                            : "text-foreground/80"
                        )}
                      >
                        <div className="flex items-center gap-3">
                          {item.icon}
                          {item.label}
                        </div>
                        <ChevronRight className="size-4 text-muted-foreground/50" />
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
              </div>
              <SheetFooter className="p-6 bg-muted/30 border-t mt-auto">
                <div className="flex flex-col gap-4 w-full">
                  <Button
                    asChild
                    size="lg"
                    className="w-full shadow-md font-bold"
                  >
                    <a href={whatsappUrl} target="_blank" rel="noreferrer">
                      <MessageCircle className="mr-2 size-4" /> Chat WhatsApp
                    </a>
                  </Button>
                </div>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
