
'use client'

import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Início", href: "#inicio" },
    { name: "Produtos", href: "#produtos" },
    { name: "Destaques", href: "#destaques" },
    { name: "Sobre nós", href: "#sobre" },
    { name: "Contato", href: "#contato" },
  ];

  const whatsapp = "https://wa.me/?text=Ol%C3%A1!%20Gostaria%20de%20solicitar%20um%20or%C3%A7amento.";

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* LOGO */}
        <a href="#inicio" className="flex items-center gap-2">
          <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center">
            <span className="text-yellow-400 font-black text-2xl">JF</span>
          </div>

          <div>
            <h1 className="text-xl font-black text-red-600 leading-none">
              JF Material
            </h1>
            <span className="text-xs text-gray-500 tracking-widest">
              DE CONSTRUÇÃO
            </span>
          </div>
        </a>

        {/* DESKTOP MENU */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-700 font-semibold hover:text-red-600 transition"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* WHATSAPP */}
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:flex items-center gap-2 bg-yellow-400 hover:bg-yellow-500 text-red-800 font-bold px-5 py-3 rounded-lg transition"
        >
          <MessageCircle size={19} />
          Solicitar orçamento
        </a>

        {/* MOBILE BUTTON */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-red-600"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <nav className="md:hidden bg-white border-t border-gray-100 px-6 py-5 flex flex-col gap-5 shadow-lg">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-gray-700 hover:text-red-600"
            >
              {link.name}
            </a>
          ))}

          <a
            href={whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-yellow-400 text-red-800 font-bold text-center py-3 rounded-lg"
          >
            Solicitar orçamento
          </a>
        </nav>
      )}
    </header>
  );
}
