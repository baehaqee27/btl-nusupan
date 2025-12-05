"use client";

import React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "../ui/carousel";
import { Card, CardContent } from "../ui/card";
import { Quote, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import Autoplay from "embla-carousel-autoplay";

const testimonials = [
  {
    name: "Pak Budi Santoso",
    role: "Warga Salaman",
    avatar: "BS",
    content:
      "Responnya cepet banget! Jam 10 malem listrik mati total, ditelpon langsung angkat dan dateng. Harganya juga transparan, gak ditembak.",
    rating: 5,
  },
  {
    name: "Ibu Sri Wahyuni",
    role: "Pemilik Toko Kelontong",
    avatar: "SW",
    content:
      "Instalasi kabel buat ruko saya rapi banget. Masnya sopan dan kerjanya bersih. Rekomen banget buat warga Magelang.",
    rating: 5,
  },
  {
    name: "Mas Rizal",
    role: "Anak Kos Nusupan",
    avatar: "MR",
    content:
      "Ganti MCB yang sering jepret, sekarang aman sentosa mau nyalain AC sama PC gaming barengan. Mantap!",
    rating: 5,
  },
  {
    name: "Pak RT 05",
    role: "Tokoh Masyarakat",
    avatar: "RT",
    content:
      "Sering bantu benerin lampu jalan kampung juga. Orangnya jujur dan bisa diandalkan.",
    rating: 4,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-muted/20">
      <div className="container px-4 mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tight lg:text-4xl">
            Kata Mereka
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Kepuasan pelanggan adalah prioritas kami. Berikut pengalaman warga
            yang sudah menggunakan jasa Listrik Nusupan.
          </p>
        </div>

        <Carousel
          plugins={[
            Autoplay({
              delay: 3000,
              stopOnInteraction: false,
            }),
          ]}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-5xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {testimonials.map((item, index) => (
              <CarouselItem
                key={index}
                className="pl-4 md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1 h-full">
                  <Card className="h-full border-none shadow-md bg-background hover:shadow-xl transition-all duration-300">
                    <CardContent className="flex flex-col gap-4 p-6 h-full">
                      <Quote className="size-8 text-primary/20 fill-primary/20" />

                      <p className="text-muted-foreground flex-1 leading-relaxed italic">
                        "{item.content}"
                      </p>

                      {/* Rating Bintang */}
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`size-4 ${
                              i < item.rating
                                ? "text-yellow-400 fill-yellow-400"
                                : "text-muted"
                            }`}
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-3 mt-auto pt-4 border-t">
                        <Avatar className="size-10 border">
                          <AvatarImage
                            src={`https://api.dicebear.com/7.x/initials/svg?seed=${item.name}`}
                          />
                          <AvatarFallback>{item.avatar}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-semibold">{item.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {item.role}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-12" />
          <CarouselNext className="hidden md:flex -right-12" />
        </Carousel>
      </div>
    </section>
  );
};

export default TestimonialsSection;
