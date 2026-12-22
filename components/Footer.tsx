import React from 'react';
import { MapPin, Phone, Camera, MessageCircle } from 'lucide-react';
import type { StaticImageData } from 'next/image';
import logoBellaVista from './assets/logo-bella-vista.png';

interface FooterProps {
  /** Caminho ou URL da imagem da logo da Bella Vista */
  logoSrc?: string | StaticImageData;
}

export const Footer: React.FC<FooterProps> = ({
  logoSrc = logoBellaVista,
}) => {
  const anoAtual = new Date().getFullYear();
  const whatsappUrl =
    'https://wa.me/5574988060779?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20Bella%20Vista%20Constru%C3%A7%C3%B5es.';

  return (
    <footer className="bg-[#071630] text-blue-100 border-t border-orange-500/30">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Marca */}
          <div className="md:col-span-5 space-y-4">
            <a href="#inicio" className="inline-flex items-center gap-3">
              <img
                src={typeof logoSrc === 'string' ? logoSrc : logoSrc.src}
                alt="Logo Bella Vista Materiais para Construção"
                className="h-12 w-12 rounded-full object-cover border-2 border-orange-500"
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

            <p className="max-w-sm text-sm text-blue-200/80 leading-relaxed">
              Materiais elétricos, hidráulicos, pintura, ferramentas e itens essenciais com
              entrega rápida em Juazeiro/BA.
            </p>
          </div>

          {/* Navegação */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-orange-400">
              Navegação
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#inicio" className="transition hover:text-orange-400">
                  Início
                </a>
              </li>
              <li>
                <a href="#beneficios" className="transition hover:text-orange-400">
                  Diferenciais
                </a>
              </li>
              <li>
                <a href="#catalogo" className="transition hover:text-orange-400">
                  Catálogo
                </a>
              </li>
              <li>
                <a href="#sobre" className="transition hover:text-orange-400">
                  Sobre
                </a>
              </li>
              <li>
                <a href="#contato" className="transition hover:text-orange-400">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Contactos */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-orange-400">
              Onde Estamos
            </h3>
            <ul className="space-y-2.5 text-sm text-blue-200/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                <span>BA 210, Tabuleiro — Juazeiro / BA</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-orange-400" />
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-orange-400">
                  (74) 98806-0779
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Camera className="h-4 w-4 shrink-0 text-orange-400" />
                <a
                  href="https://instagram.com/bellavistaconstrucoes_"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-orange-400"
                >
                  @bellavistaconstrucoes_
                </a>
              </li>
            </ul>

            <div className="pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-orange-600"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chamar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Linha Final */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-blue-300/75 sm:flex-row">
          <p>© {anoAtual} Bella Vista Construções. Todos os direitos reservados.</p>
          <p>Juazeiro — Bahia</p>
        </div>
      </div>
    </footer>
  );
};