import React from "react";
import { ServicesContent } from "./contents/service-content";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Layanan Kami",
  description:
    "Layanan lengkap instalasi listrik, pemasangan panel surya, penangkal petir, dan maintenance kelistrikan untuk rumah dan industri.",
};

const ServicesPage = () => {
  return <ServicesContent />;
};

export default ServicesPage;
