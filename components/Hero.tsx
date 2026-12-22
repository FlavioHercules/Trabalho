import React from 'react';
import { MessageCircle, ArrowRight, Truck, ShieldCheck, MapPin } from 'lucide-react';

interface HeroProps {
  /** Caminho ou URL da imagem de destaque da loja ou obra */
  heroImageSrc?: string;
}

export const Hero: React.FC<HeroProps> = ({
  heroImageSrc = '/hero-bella-vista.jpg',
}) => {
  const whatsappUrl =
    'https://wa.me/5574988060779?text=Ol%C3%A1!%20Gostaria%20de%20pedir%20um%20or%C3%A7amento%20na%20Bella%20Vista%20Constru%C3%A7%C3%B5es.';

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-[#071630] via-[#0b1e3f] to-[#123166] text-white"
    >
      {/* Detalhe decorativo subtil em laranja */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-500/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-20 lg:px-8">
        {/* Coluna Esquerda: Mensagem Principal */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-500/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-orange-300">
            <MapPin className="h-3.5 w-3.5 text-orange-400" />
            <span>BA 210, Tabuleiro • Juazeiro / BA</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl leading-[1.15]">
            Tudo o que a tua obra precisa,{' '}
            <span className="text-orange-500">com confiança e entrega rápida</span>.
          </h1>

          <p className="max-w-2xl text-base text-blue-100/90 sm:text-lg leading-relaxed">
            Na <strong className="font-semibold text-white">Bella Vista Construções</strong>{' '}
            trabalhamos com materiais elétricos, hidráulicos, pintura, ferramentas e itens
            essenciais do básico ao acabamento para a tua construção ou reforma.
          </p>

          {/* Botões de Ação */}
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Pedir orçamento no WhatsApp</span>
            </a>

            <a
              href="#catalogo"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              <span>Ver catálogo</span>
              <ArrowRight className="h-4 w-4 text-orange-400" />
            </a>
          </div>

          {/* Destaques Rápidos */}
          <div className="grid grid-cols-1 gap-3 pt-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <Truck className="h-5 w-5 shrink-0 text-orange-400" />
              <div className="text-xs sm:text-sm">
                <p className="font-bold text-white">Entrega rápida</p>
                <p className="text-blue-200/80">Agilidade para não parar a obra</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3">
              <ShieldCheck className="h-5 w-5 shrink-0 text-orange-400" />
              <div className="text-xs sm:text-sm">
                <p className="font-bold text-white">Qualidade garantida</p>
                <p className="text-blue-200/80">Materiais fiáveis do início ao fim</p>
              </div>
            </div>
          </div>
        </div>

        {/* Coluna Direita: Imagem de Destaque */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border-2 border-orange-500/40 bg-[#102954] shadow-2xl">
            <img
              src={heroImageSrc}
              alt="Fachada e materiais da Bella Vista Construções em Juazeiro"
              className="h-80 w-full object-contain bg-[#102954] sm:h-[400px] lg:h-[460px]"
            />
            <div className="border-t border-white/10 bg-[#081936]/95 px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-400">
                Atendimento direto
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">
                (74) 98806-0779 • @bellavistaconstrucoes_
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};