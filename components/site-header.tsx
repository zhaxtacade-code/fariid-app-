"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Image from "next/image";
import { Menu, Briefcase, HelpCircle, Info } from "lucide-react";

export function SiteHeader() {
  const links = [
    { href: "/", label: "Home", icon: Briefcase },
    { href: "About", label: "About", icon: Info },
    { href: "#contact", label: "Contact", icon: HelpCircle },
  ];

  return (
    <header className="sticky top-0 z-50 p-4">
      <div className="container mx-auto max-w-4xl">
        <div
          className="flex h-14 items-center justify-between px-6 rounded-full"
          style={{ backgroundColor: "#3338A0" }}
        >
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-1.5">
            <Image
              src="/images/logo-size-Fariid-02-300x89.png"
              alt="Fariid logo"
              width={80}
              height={24}
              className="h-8 w-auto object-contain"
            />
          
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center gap-8 text-base font-medium md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="relative px-4 py-2 text-white hover:text-lime-300 transition-all duration-300 
                         hover:scale-105 hover:shadow-lg hover:shadow-lime-300/20
                         before:absolute before:inset-0 before:rounded-lg before:bg-gradient-to-r 
                         before:from-lime-400/10 before:to-purple-400/10 before:opacity-0 
                         hover:before:opacity-100 before:transition-opacity before:duration-300
                         group"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <l.icon className="h-4 w-4 transition-transform group-hover:scale-110" />
                  {l.label}
                </span>
                <div
                  className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-lime-400 to-purple-400 
                              group-hover:w-full transition-all duration-300"
                ></div>
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex">
            <Button
              asChild
              className="bg-lime-400 text-black font-medium rounded-lg px-6 py-2.5
                         hover:bg-lime-300 hover:shadow-md hover:scale-[1.02]
                         transition-all"
            >
              <Link href="#contact">Nala So Xariir</Link>
            </Button>
          </div>

          {/* Mobile Nav */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-gray-700 bg-gray-900/80 text-gray-200 hover:bg-gray-800"
                >
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="p-0 w-64 flex flex-col"
                style={{ backgroundColor: "#3338A0", borderColor: "#2A2F8A" }}
              >
                {/* Brand Header */}
                <div
                  className="flex items-center gap-1.5 px-4 py-4 border-b"
                  style={{ borderColor: "#2A2F8A" }}
                >
                  
                    <span className="text-2xl font-bold tracking-wide text-white">
                      Fariid
                    </span>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col gap-2 mt-4 text-gray-200">
                  {links.map((l) => (
                    <Link
                      key={l.href}
                      href={l.href}
                      className="group flex items-center gap-4 px-6 py-4 mx-2 rounded-xl 
                               hover:bg-gradient-to-r hover:from-lime-400/10 hover:to-purple-400/10 
                               hover:text-lime-300 transition-all duration-300 hover:scale-105
                               hover:shadow-lg hover:shadow-lime-300/20"
                    >
                      <span
                        className="inline-flex items-center justify-center w-8 h-8 rounded-lg 
                                     bg-gradient-to-br from-lime-400/20 to-purple-400/20 
                                     group-hover:from-lime-400/30 group-hover:to-purple-400/30
                                     transition-all duration-300 group-hover:scale-110"
                      >
                        <l.icon className="h-5 w-5 text-lime-300 group-hover:text-lime-200" />
                      </span>
                      <span className="text-lg font-medium group-hover:translate-x-1 transition-transform duration-300">
                        {l.label}
                      </span>
                      <div
                        className="ml-auto w-0 h-0.5 bg-gradient-to-r from-lime-400 to-purple-400 
                                    group-hover:w-8 transition-all duration-300"
                      ></div>
                    </Link>
                  ))}
                </nav>

                {/* CTA Button at Bottom */}
                <div
                  className="mt-auto border-t p-4"
                  style={{ borderColor: "#2A2F8A" }}
                >
                  <Button
                    asChild
                    className="w-full bg-lime-400 text-black font-medium rounded-lg px-6 py-2.5
                               hover:bg-lime-300 hover:shadow-md hover:scale-[1.02]
                               transition-all"
                  >
                    <Link href="https://wa.link/65mf3i">Get a Quote</Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
