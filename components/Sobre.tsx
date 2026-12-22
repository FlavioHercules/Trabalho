import React from 'react';
import { ShieldCheck, Truck, Users, Sparkles } from 'lucide-react';
import logo from './assets/logo-bella-vista.png';

interface SobreProps {
  /** Imagem opcional da loja, equipa ou momento da marca */
  sobreImageSrc?: string;
}

export const Sobre: React.FC<SobreProps> = ({
  sobreImageSrc = '/sobre-bella-vista.jpg',
}) => {
  return (
    <section id="sobre" className="bg-slate-50 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Coluna Esquerda: Imagem */}
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#0b1e3f]/15 bg-white shadow-lg">
              <img
                src={logo.src}
                alt="Equipa e espaço da Bella Vista Construções em Juazeiro"
                className="h-72 w-full object-cover sm:h-96"
              />
              <div className="border-t border-slate-100 bg-[#0b1e3f] px-5 py-4 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-orange-400">
                  Compromisso local
                </p>
                <p className="mt-0.5 text-sm font-semibold">
                  BA 210, Tabuleiro — Juazeiro / BA
                </p>
              </div>
            </div>
          </div>

          {/* Coluna Direita: História e Valores */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
              Sobre a Bella Vista
            </span>

            <h2 className="text-2xl font-extrabold tracking-tight text-[#0b1e3f] sm:text-3xl lg:text-4xl">
              Parceria séria para quem constrói e reforma em Juazeiro
            </h2>

            <p className="text-sm text-slate-600 sm:text-base leading-relaxed">
              A <strong className="font-semibold text-[#0b1e3f]">Bella Vista Construções</strong>{' '}
              nasceu com o propósito de oferecer um atendimento próximo, agilidade na entrega e
              materiais que realmente entregam resultado no dia a dia da obra.
            </p>

            <blockquote className="rounded-xl border-l-4 border-orange-500 bg-white px-4 py-3 text-sm font-semibold italic text-[#0b1e3f] shadow-2xs">
              &ldquo;Só trabalhamos com o que importa: pintura boa, ferramenta forte e
              hidráulica confiável.&rdquo;
            </blockquote>

            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                <div>
                  <h3 className="text-sm font-bold text-[#0b1e3f]">Entrega rápida</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Agilidade para acompanhar o ritmo da tua obra sem atrasos.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                <div>
                  <h3 className="text-sm font-bold text-[#0b1e3f]">Qualidade no que importa</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Seleção de produtos elétricos, hidráulicos, pintura e ferramentas.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4">
                <Users className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                <div>
                  <h3 className="text-sm font-bold text-[#0b1e3f]">Atendimento humano</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Suporte direto pelo WhatsApp para montar o teu orçamento com facilidade.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-4">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-orange-500" />
                <div>
                  <h3 className="text-sm font-bold text-[#0b1e3f]">Do básico ao acabamento</h3>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    Soluções práticas para cada etapa da construção ou reforma.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};