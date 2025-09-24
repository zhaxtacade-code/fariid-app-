import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
  const buttonNew = (
    <Button
      asChild
      className="rounded-full bg-lime-400 px-6 text-black hover:bg-lime-300"
    >
      <a
        href="https://wa.link/rc25na"
        target="_blank"
        rel="noopener noreferrer"
      >
        Chat With Us
      </a>
    </Button>
  );

  return (
    <section className="relative">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center justify-center py-14 sm:py-20">
          <div className="mb-5 flex items-center gap-2">
            
            <p className="text-2xl font-bold uppercase tracking-[0.25em] text-white">
              Fariid
            </p>
          </div>
          <h1 className="mt-3 text-center text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
            <span className="block text-lime-300 drop-shadow-[0_0_20px_rgba(132,204,22,0.35)]">
              Maxaa Kudooranee Fariid App ?
            </span>
          </h1>
          <div className="mt-6">{buttonNew}</div>

          {/* Features Section */}
          <div className="mt-20 grid w-full gap-8 grid-cols-1 md:grid-cols-3 max-w-5xl mx-auto">
            {/* HAL ABUUR Card */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-blue-500/10 border border-purple-500/20 backdrop-blur-xl hover:border-purple-400/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-pink-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur-lg opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
                    <div className="relative text-5xl p-4 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 group-hover:scale-110 transition-transform duration-300">
                      <Image
                        src="/images/icons8-creativity-64.png"
                        alt="Creativity icon"
                        width={48}
                        height={48}
                        className="h-12 w-12 object-contain"
                        style={{ filter: "brightness(0) invert(1)" }}
                      />
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-purple-300 transition-colors duration-300">
                  HAL ABUUR
                </h3>
                <p className="text-neutral-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                  adeegyo casri ah ama xalal ka duwan kuwa caadiga ah.
                </p>
                <div className="mt-6 h-1 w-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full mx-auto group-hover:w-24 transition-all duration-500"></div>
              </div>
            </div>

            {/* DHOWRIDA MACAAMIISHA Card */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-500/10 via-emerald-500/10 to-teal-500/10 border border-green-500/20 backdrop-blur-xl hover:border-green-400/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-green-500/25">
              <div className="absolute inset-0 bg-gradient-to-br from-green-600/5 to-emerald-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur-lg opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
                    <div className="relative text-5xl p-4 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-400/30 group-hover:scale-110 transition-transform duration-300">
                      <Image
                        src="/images/icons8-environment-care-100.png"
                        alt="Customer protection icon"
                        width={48}
                        height={48}
                        className="h-12 w-12 object-contain"
                        style={{ filter: "brightness(0) invert(1)" }}
                      />
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-green-300 transition-colors duration-300">
                  DHOWRIDA MACAAMIISHA
                </h3>
                <p className="text-neutral-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                  adeeg wanaagsan, hadal wacan, dalabyo joogto ah, iyo kalsooni
                  dhisid.
                </p>
                <div className="mt-6 h-1 w-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mx-auto group-hover:w-24 transition-all duration-500"></div>
              </div>
            </div>

            {/* QIIME MACQUUL AH Card */}
            <div className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-yellow-500/10 via-orange-500/10 to-red-500/10 border border-yellow-500/20 backdrop-blur-xl hover:border-yellow-400/40 transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/25">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/5 to-orange-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative p-8 text-center">
                <div className="mb-6 flex justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full blur-lg opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
                    <div className="relative text-5xl p-4 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-400/30 group-hover:scale-110 transition-transform duration-300">
                      <Image
                        src="/images/icons8-price-80.png"
                        alt="Affordable price icon"
                        width={48}
                        height={48}
                        className="h-12 w-12 object-contain"
                        style={{ filter: "brightness(0) invert(1)" }}
                      />
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-yellow-300 transition-colors duration-300">
                  QIIME MACQUUL AH
                </h3>
                <p className="text-neutral-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                  Qiimaha macquulka ahi wuxuu abuuraa kalsooni iyo suuq
                  ballaaran.
                </p>
                <div className="mt-6 h-1 w-16 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full mx-auto group-hover:w-24 transition-all duration-500"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
