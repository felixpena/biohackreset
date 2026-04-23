"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const endpoint = process.env.NEXT_PUBLIC_FORMSPREE_KEY;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!endpoint) {
      setStatus("error");
      return;
    }
    setStatus("loading");

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="py-24 md:py-32 bg-[#121212]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-[#00FFFF] text-xs font-semibold uppercase tracking-[0.3em] mb-4">
            Reserva tu lugar
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Contáctanos y recibe{" "}
            <span className="text-[#00FFFF]">tu Kit</span>
          </h2>
          <p className="mt-4 text-gray-400 text-lg max-w-2xl mx-auto">
            Completa el formulario y un especialista te contactará para
            coordinar la entrega de tu Kit de Recuperación.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="rounded-2xl border border-[#2a2a2a] bg-[#1a1a1a] p-8 sm:p-10">
            {status === "success" ? (
              /* Success state */
              <div className="flex flex-col items-center justify-center text-center py-8 gap-4">
                <div className="w-16 h-16 rounded-full bg-[#00FFFF]/10 border border-[#00FFFF]/30 flex items-center justify-center">
                  <CheckCircle2 size={32} className="text-[#00FFFF]" />
                </div>
                <h3 className="text-white font-bold text-xl">
                  ¡Solicitud enviada!
                </h3>
                <p className="text-gray-400 max-w-sm">
                  Gracias por tu interés. Nos pondremos en contacto contigo en
                  las próximas 24 horas para coordinar tu pedido.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-2 text-[#00FFFF] text-sm underline underline-offset-4 hover:text-white transition-colors"
                >
                  Enviar otra solicitud
                </button>
              </div>
            ) : (
              /* Form */
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Name */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-2 uppercase tracking-wider"
                  >
                    Nombre
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Tu nombre completo"
                    className="w-full px-4 py-3 bg-[#121212] border border-[#2a2a2a] rounded-lg text-white placeholder-gray-600 text-sm focus:outline-none focus:border-[#00FFFF]/60 focus:ring-1 focus:ring-[#00FFFF]/30 transition-colors duration-200"
                  />
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-300 mb-2 uppercase tracking-wider"
                  >
                    Correo Electrónico
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="tu@correo.com"
                    className="w-full px-4 py-3 bg-[#121212] border border-[#2a2a2a] rounded-lg text-white placeholder-gray-600 text-sm focus:outline-none focus:border-[#00FFFF]/60 focus:ring-1 focus:ring-[#00FFFF]/30 transition-colors duration-200"
                  />
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-300 mb-2 uppercase tracking-wider"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Cuéntanos tu situación, país de envío o cualquier consulta..."
                    className="w-full px-4 py-3 bg-[#121212] border border-[#2a2a2a] rounded-lg text-white placeholder-gray-600 text-sm focus:outline-none focus:border-[#00FFFF]/60 focus:ring-1 focus:ring-[#00FFFF]/30 transition-colors duration-200 resize-none"
                  />
                </div>

                {/* Error message */}
                {status === "error" && (
                  <div className="flex items-center gap-2 px-4 py-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                    <AlertCircle size={16} className="shrink-0" />
                    <span>
                      Ocurrió un error. Verifica tu conexión o escríbenos
                      directamente.
                    </span>
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-[#00FFFF] text-black font-extrabold text-sm uppercase tracking-widest rounded-md hover:bg-[#00cccc] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 glow-cyan hover:scale-[1.02] active:scale-100"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      ENVIAR SOLICITUD
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Trust indicators */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 text-gray-500 text-xs uppercase tracking-widest">
            <span>✓ Sin spam</span>
            <span className="hidden sm:block">·</span>
            <span>✓ Datos protegidos</span>
            <span className="hidden sm:block">·</span>
            <span>✓ Respuesta en 24h</span>
          </div>
        </div>
      </div>
    </section>
  );
}
