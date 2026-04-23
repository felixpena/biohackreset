"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Beneficios", href: "#beneficios" },
  { label: "El Kit", href: "#el-kit" },
  { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#121212]/95 backdrop-blur-md border-b border-[#2a2a2a]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex items-center gap-3 group"
          >
            <div className="relative w-10 h-10 md:w-12 md:h-12 rounded-lg overflow-hidden border border-[#00FFFF]/30 group-hover:border-[#00FFFF]/70 transition-colors duration-200">
              {/* Logo placeholder — replace src with your actual logo */}
              <div className="w-full h-full bg-[#1a1a1a] flex items-center justify-center">
                <span className="text-[#00FFFF] font-bold text-lg">B</span>
              </div>
              {/* Uncomment when you add image_0.png to /public: */}
              {/* <Image src="/image_0.png" alt="Logo" fill className="object-contain p-1" /> */}
            </div>
            <span className="text-white font-semibold text-lg tracking-wide hidden sm:block">
              Bio<span className="text-[#00FFFF]">Hack</span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="text-gray-400 hover:text-[#00FFFF] text-sm font-medium uppercase tracking-widest transition-colors duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleLinkClick("#contacto")}
              className="ml-2 px-5 py-2 bg-[#00FFFF] text-black text-sm font-bold uppercase tracking-widest rounded-md hover:bg-[#00cccc] transition-colors duration-200 glow-cyan"
            >
              Reservar Kit
            </button>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-gray-400 hover:text-[#00FFFF] transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1a1a1a] border-t border-[#2a2a2a]">
          <nav className="flex flex-col px-4 py-4 gap-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleLinkClick(link.href)}
                className="text-gray-300 hover:text-[#00FFFF] text-sm font-medium uppercase tracking-widest text-left transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleLinkClick("#contacto")}
              className="mt-2 px-5 py-3 bg-[#00FFFF] text-black text-sm font-bold uppercase tracking-widest rounded-md hover:bg-[#00cccc] transition-colors duration-200"
            >
              Reservar Kit
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
