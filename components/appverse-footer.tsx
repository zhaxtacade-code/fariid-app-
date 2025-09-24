"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Instagram, Twitter, Youtube, MessageCircle } from "lucide-react";
import LazyVideo from "./lazy-video";
import Image from "next/image";

interface FooterContent {
  tagline: string;
  copyright: string;
}

const defaultContent: FooterContent = {
  tagline:
    "Kobci garaadka iyo maskaxda ubadka, xooji fahankooda, dhis hal-abuurkooda, una iftiimi mustaqbal maskaxeed si loo helo jiil cusub oo fikir iyo garasho leh.",
  copyright: "© 2025 — Fariid App",
};

export function AppverseFooter() {
  const [content, setContent] = useState<FooterContent>(defaultContent);

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem("skitbit-content");
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent);
        if (parsed.footer) {
          setContent(parsed.footer);
        }
      } catch (error) {
        console.error("Error parsing saved content:", error);
      }
    }
  }, []);

  return (
    <section className="text-white">
      {/* Contact CTA */}
      <div className="container mx-auto px-4 pt-12 sm:pt-16">
        <div className="flex justify-center">
          <Button
            asChild
            className="rounded-full bg-lime-400 px-6 py-2 text-sm font-medium text-black shadow-[0_0_20px_rgba(163,230,53,0.35)] hover:bg-lime-300"
          >
            <a
              href="https://wa.link/rc25na"
              target="_blank"
              rel="noopener noreferrer"
            >
              Nala So Xariir
            </a>
          </Button>
        </div>
      </div>

      {/* Custom image showcase */}
      <div className="container mx-auto px-4 py-12 sm:py-16">
        <div className="grid gap-6 sm:grid-cols-3">
          <Card className="relative overflow-hidden rounded-3xl liquid-glass p-4">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/images/0_599113752.png"
                alt="SHEEKO"
                width={1200}
                height={800}
                className="h-64 w-full object-cover"
              />
            </div>
            <div className="mt-3 text-center text-xl font-bold text-white">
              SHEEKO
            </div>
          </Card>

          <Card className="relative overflow-hidden rounded-3xl liquid-glass p-4">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/images/360_F_276397686_3XfEGkfYlEtlQi3G15FcY853x5OFj4Sc.jpg"
                alt="DHIIRAGALIN"
                width={1200}
                height={800}
                className="h-64 w-full object-cover"
              />
            </div>
            <div className="mt-3 text-center text-xl font-bold text-white">
              DHIIRAGALIN
            </div>
          </Card>

          <Card className="relative overflow-hidden rounded-3xl liquid-glass p-4">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/images/math-game-for-kids-education-developing-worksheet-activity-page-with-pictures-game-for-children-color-isolated-vector-illustration-funny-characte-2G3AHDJ.jpg"
                alt="MATH"
                width={1200}
                height={800}
                className="h-64 w-full object-cover"
              />
            </div>
            <div className="mt-3 text-center text-xl font-bold text-white">
              XISAAB
            </div>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/10 pb-20 md:pb-10">
        <div className="container mx-auto px-4 py-10">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr_1fr]">
            {/* Brand */}
            <div className="space-y-3">
              <div className="flex items-center gap-1.5">
                <Image
                  src="/images/logo-size-Fariid-02-300x89.png"
                  alt="Fariid logo"
                  width={160}
                  height={48}
                  className="h-12 w-auto"
                />
              </div>
              <p className="max-w-sm text-sm text-neutral-400">
                {content.tagline}
              </p>
            </div>

            {/* Navigation */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div>
                <h5 className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-300">
                  Navigation
                </h5>
                <div className="mb-4 h-px w-14 bg-gradient-to-r from-white/40 to-white/0"></div>
                <ul className="space-y-2.5 text-sm text-neutral-300">
                  {[
                    "Home",
                    "Features",
                    
                    "Pricing",
                    
                    "Download",
                  ].map((item) => (
                    <li key={item}>
                      <Link
                        href={`#${item.toLowerCase()}`}
                        className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition-all duration-300 hover:bg-white/5 hover:text-white"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-300">
                  Social Media
                </h5>
                <div className="mb-4 h-px w-20 bg-gradient-to-r from-white/40 to-white/0"></div>
                <ul className="space-y-2.5 text-sm text-neutral-300">
                  
                  <li className="group">
                    <Youtube className="h-4 w-4 text-neutral-400" />
                    <a
                      href="https://www.youtube.com/@skitbitinternational"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition-all duration-300 hover:bg-white/5 hover:text-white"
                      aria-label="Subscribe to skitbit on YouTube"
                    >
                      YouTube
                    </a>
                  </li>
                  <li className="group">
                    <Instagram className="h-4 w-4 text-neutral-400" />
                    <a
                      href="https://instagram.com/theskitbit"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition-all duration-300 hover:bg-white/5 hover:text-white"
                      aria-label="Follow skitbit on Instagram"
                    >
                      Instagram
                    </a>
                  </li>
                  <li className="group">
                    <MessageCircle className="h-4 w-4 text-neutral-400" />
                    <a
                      href="https://threads.com/theskitbit"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition-all duration-300 hover:bg-white/5 hover:text-white"
                      aria-label="Follow skitbit on Threads"
                    >
                      Threads
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row">
            <p>{content.copyright}</p>
            <div className="flex items-center gap-6">
              <Link href="/revisions" className="hover:text-lime-300">
                Revision Policy
              </Link>
              <Link href="/t&c" className="hover:text-lime-300">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
}
