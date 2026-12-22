import React from 'react';
import { Truck, Wrench, Droplets, Zap, Paintbrush, BadgeCheck } from 'lucide-react';

interface BeneficioItem {
  id: string;
  titulo: string;
  descricao: string;
  icone: React.ReactNode;
}

const beneficios: BeneficioItem[] = [
  {
    id: 'entrega-rapida',
    titulo: 'Entrega rápida',
    descricao:
      'Logística ágil na região da BA 210, Tabuleiro e Juazeiro para que a tua obra não pare.',
    icone: <Truck className="h-6 w-6 text-orange-500" />,
  },
  {
    id: 'eletrica-hidraulica',
    titulo: 'Elétrica e hidráulica confiáveis',
    descricao:
      'Materiais selecionados para instalações seguras e duradouras, do início ao acabamento.',
    icone: <Zap className="h-6 w-6 text-orange-500" />,
  },
  {
    id: 'pintura-ferramentas',
    titulo: 'Pintura boa e ferramenta forte',
    descricao:
      'Tintas, complementos e ferramentas resistentes para quem trabalha pesado todos os dias.',
    icone: <Paintbrush className="h-6 w-6 text-orange-500" />,
  },
  {
    id: 'atendimento-proximo',
    titulo: 'Atendimento direto e próximo',
    descricao:
      'Fala rapidamente com a equipa para tirar dúvidas e pedir o teu orçamento sem complicação.',
    icone: <BadgeCheck className="h-6 w-6 text-orange-500" />,
  },
];

const categoriasDestaque = [
  { nome: 'Hidráulica', icone: <Droplets className="h-4 w-4 text-orange-500" /> },
  { nome: 'Elétrica', icone: <Zap className="h-4 w-4 text-orange-500" /> },
  { nome: 'Ferramentas', icone: <Wrench className="h-4 w-4 text-orange-500" /> },
  { nome: 'Pintura', icone: <Paintbrush className="h-4 w-4 text-orange-500" /> },
];

export const Beneficios: React.FC = () => {
  return (
    <section id="beneficios" className="bg-slate-50 py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Secção */}
        <div className="max-w-2xl space-y-3">
          <span className="inline-block rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-orange-700">
            Por que escolher a Bella Vista
          </span>
          <h2 className="text-2xl font-extrabold tracking-tight text-[#0b1e3f] sm:text-3xl lg:text-4xl">
            Tudo o que importa na obra, num só lugar
          </h2>
          <p className="text-sm text-slate-600 sm:text-base leading-relaxed">
            Trabalhamos com o que faz diferença no dia a dia de pedreiros, eletricistas,
            pintores e famílias que estão a construir ou reformar.
          </p>
        </div>

        {/* Faixa de Categorias Essenciais */}
        <div className="mt-7 flex flex-wrap gap-2.5">
          {categoriasDestaque.map((cat) => (
            <div
              key={cat.nome}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#0b1e3f] shadow-2xs sm:text-sm"
            >
              {cat.icone}
              <span>{cat.nome}</span>
            </div>
          ))}
        </div>

        {/* Grade de Benefícios */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {beneficios.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-orange-500/50 hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0b1e3f]/5 ring-1 ring-[#0b1e3f]/10">
                  {item.icone}
                </div>
                <h3 className="text-lg font-bold text-[#0b1e3f]">{item.titulo}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.descricao}</p>
              </div>
              <div className="mt-5 h-1 w-10 rounded-full bg-orange-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};