"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";
import Image from "next/image";

export function LogoMarquee() {
  const [pausedRow, setPausedRow] = useState<string | null>(null);

  // Logo data with colors and content
  const logos = [
    {
      name: "Hormuud Telecom",
      content: "image",
      color: "text-neutral-300",
      image: "/images/Hormuud-removebg-preview.png",
    },
    {
      name: "Salaam Somali Bank",
      content: "image",
      color: "text-neutral-300",
      image: "/images/image.png",
    },
    {
      name: "JTech",
      content: "image",
      color: "text-neutral-300",
      image: "/images/images-removebg-preview.png",
    },
    {
      name: "Ministry of Education",
      content: "image",
      color: "text-neutral-300",
      image: "/images/WhatsApp-Image-2022-08-28-at-9.54.42-PM-removebg-preview.png",
    },
    {
      name: "Ministry of Health",
      content: "image",
      color: "text-neutral-300",
      image: "/images/download-removebg-preview.png",
    },
    {
      name: "Salaam Somali Bank",
      content: "image",
      color: "text-neutral-300",
      image: "/images/image.png",
    },
    {
      name: "JTech",
      content: "image",
      color: "text-neutral-300",
      image: "/images/images-removebg-preview.png",
    },
    {
      name: "Ministry of Education",
      content: "image",
      color: "text-neutral-300",
      image: "/images/WhatsApp-Image-2022-08-28-at-9.54.42-PM-removebg-preview.png",
    },
    {
      name: "Ministry of Health",
      content: "image",
      color: "text-neutral-300",
      image: "/images/download-removebg-preview.png",
    },
    {
      name: "Salaam Somali Bank",
      content: "image",
      color: "text-neutral-300",
      image: "/images/image.png",
    },
    {
      name: "JTech",
      content: "image",
      color: "text-neutral-300",
      image: "/images/images-removebg-preview.png",
    },
    {
      name: "Ministry of Education",
      content: "image",
      color: "text-neutral-300",
      image: "/images/WhatsApp-Image-2022-08-28-at-9.54.42-PM-removebg-preview.png",
    },
    {
      name: "Ministry of Health",
      content: "image",
      color: "text-neutral-300",
      image: "/images/download-removebg-preview.png",
    },
  ];

  const LogoCard = ({ logo, rowId }: { logo: any; rowId: string }) => (
    <div
      className="flex-shrink-0 mx-6"
      onMouseEnter={() => setPausedRow(rowId)}
      onMouseLeave={() => setPausedRow(null)}
    >
      <div className="group relative w-40 h-24 sm:w-44 sm:h-28 lg:w-48 lg:h-32 rounded-3xl bg-gradient-to-br from-white/98 to-white/90 border border-white/30 backdrop-blur-2xl flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all duration-700 hover:scale-110 hover:-translate-y-2">
        {/* Enhanced glow effect */}
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-lime-300/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-transparent via-transparent to-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        
        {logo.image ? (
          <div className="relative w-64 h-40 sm:w-68 sm:h-44 lg:w-72 lg:h-48 z-10">
            <img
              src={logo.image}
              alt={logo.name}
              className="w-full h-full object-contain filter drop-shadow-2xl group-hover:drop-shadow-3xl transition-all duration-700 group-hover:brightness-110 group-hover:contrast-110 group-hover:saturate-110"
              onError={(e) => {
                console.error("Image failed to load:", logo.image);
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        ) : logo.bg ? (
          <div
            className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full ${logo.bg} flex items-center justify-center z-10 shadow-lg`}
          >
            <span className={`text-base sm:text-lg font-bold ${logo.color}`}>
              {logo.content}
            </span>
          </div>
        ) : (
          <span
            className={`text-xl sm:text-2xl lg:text-3xl font-semibold ${logo.color} z-10`}
          >
            {logo.content}
          </span>
        )}
      </div>
    </div>
  );

  return (
    <section className="text-white py-16 sm:py-20 overflow-hidden bg-transparent">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col items-center justify-between mb-16 sm:flex-row sm:items-center">
          <div className="text-center sm:text-left">
            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl mb-4">
              <span className="text-lime-300 bg-gradient-to-r from-lime-300 to-lime-400 bg-clip-text text-transparent">Saaxiibada</span> iyo macaamiisha sare
            </h2>
          </div>
          <Button
            variant="outline"
            className="mt-6 sm:mt-0 liquid-glass hover:liquid-glass-enhanced bg-transparent border-lime-300/30 text-lime-300 hover:bg-lime-300/10 hover:border-lime-300/50 transition-all duration-300"
          >
            Learn More
          </Button>
        </div>

        {/* Logo Marquee */}
        <div className="relative py-8">
          {/* Decorative elements */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-lime-300/5 to-transparent h-px top-0"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-lime-300/5 to-transparent h-px bottom-0"></div>
          
          {/* Single Row - Scrolling Right */}
          <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
            <div
              className={`flex animate-scroll-right whitespace-nowrap ${
                pausedRow === "first" ? "animation-play-state-paused" : ""
              }`}
              style={{
                animationPlayState:
                  pausedRow === "first" ? "paused" : "running",
                width: "max-content",
              }}
            >
              {/* Triple the logos for seamless loop */}
              {[...logos, ...logos, ...logos].map((logo, index) => (
                <LogoCard key={`first-${index}`} logo={logo} rowId="first" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
