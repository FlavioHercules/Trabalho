import React, { useState } from 'react';
import { Menu, X, ShoppingBag, MessageCircle } from 'lucide-react';
import type { StaticImageData } from 'next/image';
import logoBellaVista from './assets/logo-bella-vista.png';

interface HeaderProps {
  /** Caminho ou URL da imagem da logo da Bella Vista */
  logoSrc?: string | StaticImageData;
  /** Quantidade de itens na lista de orçamento */
  quoteCount?: number;
  /** Função disparada ao clicar no botão de Orçamento */
  onOpenQuote?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  logoSrc = logoBellaVista,
  quoteCount = 0,
  onOpenQuote,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Catálogo', href: '#catalogo' },
    { label: 'Diferenciais', href: '#beneficios' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Contato', href: '#contato' },
  ];

  const whatsappUrl =
    'https://wa.me/5574988060779?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20gostaria%20de%20fazer%20um%20or%C3%A7amento.';

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0b1e3f] text-white shadow-md border-b border-orange-500/30">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Logo + Nome da Marca */}
        <a href="#inicio" className="flex items-center gap-3 group">
          <img
            src={typeof logoSrc === 'string' ? logoSrc : logoSrc.src}
            alt="Logo Bella Vista Materiais para Construção"
            className="h-12 w-12 rounded-full object-cover border-2 border-orange-500 shadow-sm transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold tracking-wide text-white">
              Bella <span className="text-orange-500">Vista</span>
            </span>
            <span className="text-[11px] font-medium uppercase tracking-wider text-blue-200">
              Materiais para Construção
            </span>
          </div>
        </a>

        {/* Navegação Desktop */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-blue-100 transition-colors hover:text-orange-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Ações Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenQuote}
            className="relative flex items-center gap-2 rounded-lg bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            <ShoppingBag className="h-4 w-4 text-orange-400" />
            <span>Orçamento</span>
            {quoteCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs font-bold text-white shadow">
                {quoteCount}
              </span>
            )}
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-orange-600"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Botões Mobile */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenQuote}
            aria-label="Abrir lista de orçamento"
            className="relative rounded-lg bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <ShoppingBag className="h-5 w-5 text-orange-400" />
            {quoteCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-[10px] font-bold text-white">
                {quoteCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Alternar menu"
            className="rounded-lg p-2 text-blue-100 hover:bg-white/10 hover:text-white"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile Expandido */}
      {isMobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0d2247] px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-blue-100 hover:bg-white/10 hover:text-orange-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-orange-600"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Falar no WhatsApp</span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};