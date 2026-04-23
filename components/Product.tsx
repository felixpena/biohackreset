"use client";

import { CheckCircle2, FlaskConical, PackageCheck, Star } from "lucide-react";

const ingredients = [
  "L-Glutamina — restauración de la mucosa intestinal",
  "Prebióticos (Inulina FOS) — soporte al microbioma",
  "Zinc gluconato — cicatrización y función inmune",
  "Vitamina B12 + Folato — energía celular y regeneración",
  "Electrolitos balanceados — hidratación post-procedimiento",
  "Fibra soluble (Psyllium) — regularidad digestiva suave",
];

const specs = [
  { icon: PackageCheck, label: "Formato", value: "Sobres planos 3 sellos" },
  { icon: FlaskConical, label: "Contenido", value: "10 sobres por kit" },
  { icon: Star, label: "Calidad", value: "Sin GMO · Sin gluten · Vegano" },
];

export default function Product() {
  const scrollToContact = () => {
    const el = document.querySelector("#contacto");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="el-kit" className="py-24 md:py-32 bg-[#0e0e0e]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-[#00FFFF] text-xs font-semibold uppercase tracking-[0.3em] mb-4">
            El Producto
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Todo lo que necesitas,{" "}
            <span className="text-[#00FFFF]">en un solo kit</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Visual / Product mockup */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl border border-[#2a2a2a] bg-[#1a1a1a] overflow-hidden aspect-square max-w-md mx-auto flex items-center justify-center">
              {/* Background glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#00FFFF]/5 to-transparent" />

              {/* Product placeholder visual */}
              <div className="relative z-10 flex flex-col items-center gap-6 p-10">
                {/* Packet illustration */}
                <div className="flex gap-3">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="w-12 h-28 rounded-lg border border-[#00FFFF]/40 bg-[#00FFFF]/5 flex flex-col items-center justify-between py-3 shadow-lg"
                      style={{
                        transform: `rotate(${(i - 1) * 4}deg)`,
                        boxShadow: "0 0 20px rgba(0,255,255,0.08)",
                      }}
                    >
                      <div className="w-6 h-1 bg-[#00FFFF]/40 rounded-full" />
                      <div className="text-[#00FFFF] text-[8px] font-bold uppercase tracking-widest text-center leading-tight">
                        Bio<br/>Hack
                      </div>
                      <div className="w-6 h-1 bg-[#00FFFF]/40 rounded-full" />
                    </div>
                  ))}
                </div>
                <p className="text-gray-500 text-xs uppercase tracking-widest text-center">
                  Kit de Recuperación · 10 sobres
                </p>
                {/* Corner accent */}
                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#00FFFF] animate-pulse" />
              </div>
            </div>

            {/* Specs strip */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {specs.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-[#2a2a2a] bg-[#1a1a1a] p-3 text-center"
                  >
                    <Icon size={16} className="text-[#00FFFF] mx-auto mb-1" />
                    <p className="text-gray-500 text-[10px] uppercase tracking-wider">
                      {spec.label}
                    </p>
                    <p className="text-white text-xs font-semibold mt-0.5">
                      {spec.value}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              Formulado para los días que más importan
            </h3>
            <p className="text-gray-400 text-base leading-relaxed mb-6">
              Después de una colonoscopia, tu intestino necesita atención
              específica. El Kit BioHack combina los nutrientes exactos para
              acelerar la recuperación de la mucosa, restablecer el equilibrio
              del microbioma y devolverte energía — todo en un formato práctico
              que puedes llevar contigo a cualquier parte.
            </p>
            <p className="text-gray-400 text-base leading-relaxed mb-8">
              Los sobres individuales planos de 3 sellos garantizan la frescura
              de cada dosis y se disuelven fácilmente en agua o jugo, sin
              necesidad de equipos especiales. Cada kit contiene{" "}
              <span className="text-white font-semibold">10 sobres</span> —
              suficiente para el período crítico de recuperación.
            </p>

            {/* Ingredients */}
            <div className="mb-8">
              <p className="text-[#00FFFF] text-xs font-semibold uppercase tracking-widest mb-4">
                Ingredientes clave
              </p>
              <ul className="space-y-3">
                {ingredients.map((ing) => (
                  <li key={ing} className="flex items-start gap-3">
                    <CheckCircle2
                      size={16}
                      className="text-[#00FFFF] mt-0.5 shrink-0"
                    />
                    <span className="text-gray-300 text-sm">{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              onClick={scrollToContact}
              className="w-full sm:w-auto px-8 py-4 bg-[#00FFFF] text-black font-extrabold text-sm uppercase tracking-widest rounded-md hover:bg-[#00cccc] transition-all duration-200 glow-cyan hover:scale-105 active:scale-100"
            >
              RESERVAR MI KIT
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
