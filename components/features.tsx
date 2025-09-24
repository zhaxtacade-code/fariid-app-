"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface FeaturesContent {
  title: string;
  subtitle: string;
}

const defaultContent: FeaturesContent = {
  title: "BARNAAMIJYADA FARIID APP",
  subtitle: "Discover our unique approach to 3D animation",
};

export function Features() {
  const [content, setContent] = useState<FeaturesContent>(defaultContent);

  useEffect(() => {
    // Load content from localStorage
    const savedContent = localStorage.getItem("skitbit-content");
    if (savedContent) {
      try {
        const parsed = JSON.parse(savedContent);
        if (parsed.features) {
          setContent(parsed.features);
        }
      } catch (error) {
        console.error("Error parsing saved content:", error);
      }
    }
  }, []);

  return (
    <section id="features" className="min-h-screen">
      <div className="container mx-auto px-4 py-16 sm:py-20">
        <h2 className="mb-12 text-center text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          {content.title}
        </h2>

        <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {/* Box 1 - Religion */}
          <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-500/15 via-slate-600/10 to-slate-700/15 border border-slate-500/30 backdrop-blur-2xl hover:border-slate-400/60 transition-all duration-700 hover:scale-110 hover:shadow-3xl hover:shadow-slate-500/40 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-600/10 to-slate-700/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-slate-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="relative p-10 text-center">
              <div className="mb-8 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-400 to-slate-600 rounded-full blur-2xl opacity-40 group-hover:opacity-80 transition-all duration-700 group-hover:scale-125"></div>
                  <div className="relative text-6xl p-6 rounded-full bg-gradient-to-br from-slate-500/25 to-slate-600/25 border-2 border-slate-400/40 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl">
                    <Image
                      src="/images/moon.png"
                      alt="Moon icon"
                      width={56}
                      height={56}
                      className="h-14 w-14 object-contain drop-shadow-lg"
                      style={{ filter: "brightness(0) invert(1)" }}
                    />
                  </div>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-slate-200 transition-all duration-500 group-hover:tracking-wide">
                DIIN
              </h3>
              <p className="text-neutral-300 leading-relaxed group-hover:text-white transition-all duration-500 text-lg mb-2">
                Cashiro ku saabsan Diinta
              </p>
              <div className="mt-8 h-2 w-20 bg-gradient-to-r from-slate-400 to-slate-600 rounded-full mx-auto group-hover:w-32 group-hover:h-3 transition-all duration-700 shadow-lg"></div>
            </div>
          </div>

          {/* Box 2 - Culture */}
          <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500/15 via-green-500/10 to-teal-500/15 border border-emerald-500/30 backdrop-blur-2xl hover:border-emerald-400/60 transition-all duration-700 hover:scale-110 hover:shadow-3xl hover:shadow-emerald-500/40 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 to-green-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-emerald-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="relative p-10 text-center">
              <div className="mb-8 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full blur-2xl opacity-40 group-hover:opacity-80 transition-all duration-700 group-hover:scale-125"></div>
                  <div className="relative text-6xl p-6 rounded-full bg-gradient-to-br from-emerald-500/25 to-green-500/25 border-2 border-emerald-400/40 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl">
                    <Image
                      src="/images/cultural-diversity.png"
                      alt="Cultural diversity icon"
                      width={56}
                      height={56}
                      className="h-14 w-14 object-contain drop-shadow-lg"
                      style={{ filter: "brightness(0) invert(1)" }}
                    />
                  </div>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-emerald-200 transition-all duration-500 group-hover:tracking-wide">
                DHAQAN
              </h3>
              <p className="text-neutral-300 leading-relaxed group-hover:text-white transition-all duration-500 text-lg mb-2">
                Cashiro ku saabsan Dhaqanka
              </p>
              <div className="mt-8 h-2 w-20 bg-gradient-to-r from-emerald-400 to-green-500 rounded-full mx-auto group-hover:w-32 group-hover:h-3 transition-all duration-700 shadow-lg"></div>
            </div>
          </div>

          {/* Box 3 - Somali Language */}
          <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500/15 via-yellow-500/10 to-orange-500/15 border border-amber-500/30 backdrop-blur-2xl hover:border-amber-400/60 transition-all duration-700 hover:scale-110 hover:shadow-3xl hover:shadow-amber-500/40 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-600/10 to-yellow-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-amber-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="relative p-10 text-center">
              <div className="mb-8 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full blur-2xl opacity-40 group-hover:opacity-80 transition-all duration-700 group-hover:scale-125"></div>
                  <div className="relative text-6xl p-6 rounded-full bg-gradient-to-br from-amber-500/25 to-yellow-500/25 border-2 border-amber-400/40 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl">
                    <Image
                      src="/images/reading.png"
                      alt="Reading icon"
                      width={56}
                      height={56}
                      className="h-14 w-14 object-contain drop-shadow-lg"
                      style={{ filter: "brightness(0) invert(1)" }}
                    />
                  </div>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-amber-200 transition-all duration-500 group-hover:tracking-wide">
                AF-SOOMAALI
              </h3>
              <p className="text-neutral-300 leading-relaxed group-hover:text-white transition-all duration-500 text-lg mb-2">
                Cashiro lagu baranayo Afka Somaaliga
              </p>
              <div className="mt-8 h-2 w-20 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full mx-auto group-hover:w-32 group-hover:h-3 transition-all duration-700 shadow-lg"></div>
            </div>
          </div>

          {/* Box 4 - Mathematics */}
          <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-500/15 via-cyan-500/10 to-indigo-500/15 border border-blue-500/30 backdrop-blur-2xl hover:border-blue-400/60 transition-all duration-700 hover:scale-110 hover:shadow-3xl hover:shadow-blue-500/40 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-cyan-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-blue-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="relative p-10 text-center">
              <div className="mb-8 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full blur-2xl opacity-40 group-hover:opacity-80 transition-all duration-700 group-hover:scale-125"></div>
                  <div className="relative text-6xl p-6 rounded-full bg-gradient-to-br from-blue-500/25 to-cyan-500/25 border-2 border-blue-400/40 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl">
                    <div className="text-3xl font-bold text-white">
                      <div>12</div>
                      <div>34</div>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-blue-200 transition-all duration-500 group-hover:tracking-wide">
                XISAAB
              </h3>
              <p className="text-neutral-300 leading-relaxed group-hover:text-white transition-all duration-500 text-lg mb-2">
                Cashiro lagu baranayo xisaabta
              </p>
              <div className="mt-8 h-2 w-20 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full mx-auto group-hover:w-32 group-hover:h-3 transition-all duration-700 shadow-lg"></div>
            </div>
          </div>

          {/* Box 5 - Games */}
          <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-orange-500/15 via-red-500/10 to-pink-500/15 border border-orange-500/30 backdrop-blur-2xl hover:border-orange-400/60 transition-all duration-700 hover:scale-110 hover:shadow-3xl hover:shadow-orange-500/40 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-600/10 to-red-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-orange-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="relative p-10 text-center">
              <div className="mb-8 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-500 rounded-full blur-2xl opacity-40 group-hover:opacity-80 transition-all duration-700 group-hover:scale-125"></div>
                  <div className="relative text-6xl p-6 rounded-full bg-gradient-to-br from-orange-500/25 to-red-500/25 border-2 border-orange-400/40 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl">
                    <Image
                      src="/images/reach.png"
                      alt="Reach icon"
                      width={56}
                      height={56}
                      className="h-14 w-14 object-contain drop-shadow-lg"
                      style={{ filter: "brightness(0) invert(1)" }}
                    />
                  </div>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-orange-200 transition-all duration-500 group-hover:tracking-wide">
                DHIIRAGALIN
              </h3>
              <p className="text-neutral-300 leading-relaxed group-hover:text-white transition-all duration-500 text-lg mb-2">
                Games ku haboon caruurta
              </p>
              <div className="mt-8 h-2 w-20 bg-gradient-to-r from-orange-400 to-red-500 rounded-full mx-auto group-hover:w-32 group-hover:h-3 transition-all duration-700 shadow-lg"></div>
            </div>
          </div>

          {/* Box 6 - Stories */}
          <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-500/15 via-violet-500/10 to-indigo-500/15 border border-purple-500/30 backdrop-blur-2xl hover:border-purple-400/60 transition-all duration-700 hover:scale-110 hover:shadow-3xl hover:shadow-purple-500/40 hover:-translate-y-2">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-600/10 to-violet-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-purple-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="relative p-10 text-center">
              <div className="mb-8 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-violet-500 rounded-full blur-2xl opacity-40 group-hover:opacity-80 transition-all duration-700 group-hover:scale-125"></div>
                  <div className="relative text-6xl p-6 rounded-full bg-gradient-to-br from-purple-500/25 to-violet-500/25 border-2 border-purple-400/40 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl">
                    <Image
                      src="/images/open-book.png"
                      alt="Open book icon"
                      width={56}
                      height={56}
                      className="h-14 w-14 object-contain drop-shadow-lg"
                      style={{ filter: "brightness(0) invert(1)" }}
                    />
                  </div>
                </div>
              </div>
              <h3 className="text-3xl font-bold text-white mb-6 group-hover:text-purple-200 transition-all duration-500 group-hover:tracking-wide">
                SHEEKO
              </h3>
              <p className="text-neutral-300 leading-relaxed group-hover:text-white transition-all duration-500 text-lg mb-2">
                Sheekooyin lagu dhisayo garaadka caruurta
              </p>
              <div className="mt-8 h-2 w-20 bg-gradient-to-r from-purple-400 to-violet-500 rounded-full mx-auto group-hover:w-32 group-hover:h-3 transition-all duration-700 shadow-lg"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
