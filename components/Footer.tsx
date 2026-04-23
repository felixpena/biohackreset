export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#2a2a2a] bg-[#0e0e0e] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-md border border-[#00FFFF]/30 bg-[#1a1a1a] flex items-center justify-center">
                <span className="text-[#00FFFF] font-bold text-sm">B</span>
              </div>
              <span className="text-white font-semibold">
                Bio<span className="text-[#00FFFF]">Hack</span>
              </span>
            </div>
            <p className="text-gray-500 text-xs text-center md:text-left max-w-xs">
              Enfocados en la salud digestiva de Latinoamérica.
            </p>
          </div>

          {/* Legal links */}
          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {["Política de Privacidad", "Términos y Condiciones", "Envíos y Devoluciones"].map(
              (link) => (
                <a
                  key={link}
                  href="#"
                  className="text-gray-500 hover:text-[#00FFFF] text-xs transition-colors duration-200"
                >
                  {link}
                </a>
              )
            )}
          </nav>
        </div>

        {/* Divider */}
        <div className="mt-8 pt-8 border-t border-[#1a1a1a] text-center">
          <p className="text-gray-600 text-xs">
            © {currentYear} [Tu Empresa] — Enfocados en la salud digestiva de
            Latinoamérica.
          </p>
          <p className="text-gray-700 text-xs mt-1">
            Este producto no es un medicamento. Consulta con tu médico antes de
            usar suplementos dietéticos.
          </p>
        </div>
      </div>
    </footer>
  );
}
