"use client";

import { ArrowDown } from "lucide-react";

export default function Hero() {
  const scrollToContact = () => {
    const el = document.querySelector("#contacto");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToBenefits = () => {
    const el = document.querySelector("#beneficios");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[#121212]">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#00FFFF]/5 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#00FFFF]/3 blur-[100px] pointer-events-none" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#00FFFF 1px, transparent 1px), linear-gradient(90deg, #00FFFF 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00FFFF]/30 bg-[#00FFFF]/5 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#00FFFF] animate-pulse" />
          <span className="text-[#00FFFF] text-xs font-semibold uppercase tracking-widest">
            Ahora disponible en Latinoamérica
          </span>
        </div>

        {/* H1 */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6">
          Recuperación{" "}
          <span className="text-[#00FFFF] glow-cyan-text">
            Post-Colonoscopia
          </span>
          :<br className="hidden sm:block" /> El Kit de Cuidado Avanzado.
        </h1>

        {/* Subtitle */}
        <p className="text-gray-400 text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed mb-10">
          Nutrición diseñada específicamente para restaurar tu bienestar
          intestinal después del procedimiento.{" "}
          <span className="text-gray-200">Sin complicaciones,</span> directo a
          tu puerta en Latinoamérica.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={scrollToContact}
            className="w-full sm:w-auto px-8 py-4 bg-[#00FFFF] text-black font-extrabold text-sm uppercase tracking-widest rounded-md hover:bg-[#00cccc] transition-all duration-200 glow-cyan hover:scale-105 active:scale-100"
          >
            RESERVAR MI KIT
          </button>
          <button
            onClick={scrollToBenefits}
            className="w-full sm:w-auto px-8 py-4 border border-[#2a2a2a] text-gray-300 font-semibold text-sm uppercase tracking-widest rounded-md hover:border-[#00FFFF]/50 hover:text-[#00FFFF] transition-all duration-200"
          >
            Ver Beneficios
          </button>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToBenefits}
          className="mt-16 flex flex-col items-center gap-2 text-gray-600 hover:text-[#00FFFF] transition-colors duration-200 mx-auto"
          aria-label="Scroll down"
        >
          <span className="text-xs uppercase tracking-widest">Descubrir</span>
          <ArrowDown size={18} className="animate-bounce" />
        </button>
      </div>
    </section>
  );
}
