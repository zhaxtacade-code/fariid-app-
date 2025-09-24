import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export function LogoSection() {
  return (
    <section className="bg-[#0a0a0a] text-white py-16 sm:py-20">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center rounded-full bg-gradient-to-r from-purple-600/20 to-purple-500/20 border border-purple-500/30 px-4 py-2 text-sm font-medium text-purple-300">
            Our Clients
          </div>

          {/* Heading */}
          <h2 className="mb-4 bg-gradient-to-r from-purple-400 via-purple-300 to-purple-500 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl md:text-6xl">
            Over 100+ company
          </h2>

          {/* Subtitle */}
          <p className="mb-12 max-w-2xl text-lg text-neutral-400 sm:text-xl">
            Helping you to protect all your digital activity and data
          </p>

          {/* Logo Grid */}
          <div className="mb-12 w-full max-w-5xl">
            {/* Desktop & Tablet Grid */}
            <div className="hidden sm:grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {/* Row 1 */}
              <div className="col-span-2 flex items-center justify-center rounded-2xl liquid-glass px-8 py-6">
                <div className="relative w-32 h-16">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center rounded-2xl liquid-glass p-6">
                <div className="relative w-16 h-16">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
              <div className="col-span-2 flex items-center justify-center rounded-2xl liquid-glass px-8 py-6">
                <div className="relative w-32 h-16">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>

              {/* Row 2 */}
              <div className="flex items-center justify-center rounded-2xl liquid-glass p-6">
                <div className="relative w-16 h-16">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center rounded-2xl liquid-glass px-6 py-6">
                <div className="relative w-20 h-16">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center rounded-2xl liquid-glass p-6">
                <div className="relative w-16 h-16">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center rounded-2xl liquid-glass px-6 py-6">
                <div className="relative w-20 h-16">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center rounded-2xl liquid-glass px-6 py-6">
                <div className="relative w-16 h-16">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>

              {/* Row 3 */}
              <div className="flex items-center justify-center rounded-2xl liquid-glass p-6">
                <div className="relative w-16 h-16">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
              <div className="col-span-2 flex items-center justify-center rounded-2xl liquid-glass px-8 py-6">
                <div className="relative w-32 h-16">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center rounded-2xl liquid-glass p-6">
                <div className="relative w-16 h-16">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center rounded-2xl liquid-glass p-6">
                <div className="relative w-16 h-16">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Stack */}
            <div className="flex flex-col gap-4 sm:hidden">
              <div className="flex items-center justify-center rounded-2xl liquid-glass px-8 py-8">
                <div className="relative w-40 h-20">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center rounded-2xl liquid-glass p-8">
                <div className="relative w-20 h-20">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center rounded-2xl liquid-glass px-8 py-8">
                <div className="relative w-40 h-20">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center rounded-2xl liquid-glass p-8">
                <div className="relative w-20 h-20">
                  <Image
                    src="/images/logo-size-Fariid-02-300x89.png"
                    alt="Fariid"
                    width={150}
                    height={45}
                    className="object-contain opacity-90"
                    onError={(e) => {
                      console.error(
                        "Image failed to load:",
                        "/images/logo-size-Fariid-02-300x89.png"
                      );
                      e.currentTarget.style.display = "none";
                    }}
                  />
                  {/* Fallback text */}
                  <div className="absolute inset-0 flex items-center justify-center text-sm text-neutral-400">
                    Fariid
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <Button className="group rounded-full bg-gradient-to-r from-purple-600 to-purple-500 px-8 py-3 text-white shadow-lg shadow-purple-500/25 transition-all hover:shadow-xl hover:shadow-purple-500/40 hover:scale-105">
            Try now for free
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}
