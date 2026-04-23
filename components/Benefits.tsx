import { Leaf, Package, Truck, ShieldCheck, Zap, HeartPulse } from "lucide-react";

const features = [
  {
    icon: Leaf,
    title: "Fórmula Limpia",
    description:
      "Sin aditivos innecesarios, colorantes artificiales ni conservantes. Cada ingrediente fue seleccionado para respetar y potenciar tu digestión post-procedimiento.",
    accent: true,
  },
  {
    icon: Package,
    title: "Fácil Preparación",
    description:
      "Sobres individuales en formato plano de 3 sellos, listos para usar en cualquier momento y lugar. Sin instrumentos, sin medir, sin complicaciones.",
    accent: false,
  },
  {
    icon: Truck,
    title: "Logística LATAM",
    description:
      "Envíos rápidos y seguros integrados con los países donde opera Mercado Libre. Tu kit llega protegido y a tiempo, donde tú estés.",
    accent: false,
  },
  {
    icon: ShieldCheck,
    title: "Respaldo Científico",
    description:
      "Formulado con base en evidencia clínica para cubrir las necesidades nutricionales específicas del período de recuperación intestinal.",
    accent: false,
  },
  {
    icon: Zap,
    title: "Absorción Rápida",
    description:
      "Nutrientes de alta biodisponibilidad que tu cuerpo puede asimilar fácilmente incluso cuando la digestión está comprometida.",
    accent: false,
  },
  {
    icon: HeartPulse,
    title: "Microbioma Primero",
    description:
      "Apoya la restauración de la flora intestinal con prebióticos y fibra soluble cuidadosamente dosificados.",
    accent: false,
  },
];

export default function Benefits() {
  return (
    <section id="beneficios" className="py-24 md:py-32 bg-[#121212]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-[#00FFFF] text-xs font-semibold uppercase tracking-[0.3em] mb-4">
            Por qué elegirnos
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Beneficios Diseñados
            <br />
            <span className="text-[#00FFFF]">para tu Recuperación</span>
          </h2>
          <p className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto">
            Cada detalle del kit fue pensado para acompañarte en los días más
            importantes después de tu procedimiento.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`group relative p-6 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${
                  feature.accent
                    ? "border-[#00FFFF]/40 bg-[#00FFFF]/5 hover:border-[#00FFFF]/70"
                    : "border-[#2a2a2a] bg-[#1a1a1a] hover:border-[#00FFFF]/30"
                }`}
              >
                {/* Glow on hover */}
                <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#00FFFF]/3 pointer-events-none" />

                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-lg mb-5 ${
                    feature.accent
                      ? "bg-[#00FFFF]/20"
                      : "bg-[#2a2a2a] group-hover:bg-[#00FFFF]/10"
                  } transition-colors duration-300`}
                >
                  <Icon
                    size={22}
                    className={
                      feature.accent
                        ? "text-[#00FFFF]"
                        : "text-gray-400 group-hover:text-[#00FFFF] transition-colors duration-300"
                    }
                  />
                </div>

                <h3 className="text-white font-bold text-lg mb-2 group-hover:text-[#00FFFF] transition-colors duration-300">
                  {feature.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
