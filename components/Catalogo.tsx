import React, { useMemo, useState } from 'react';
import { Search, Plus, Check, Package } from 'lucide-react';

export interface Produto {
  id: string;
  nome: string;
  categoria: 'Elétrica' | 'Hidráulica' | 'Pintura' | 'Ferramentas' | 'Básico';
  descricao: string;
  unidade: string;
  destaque?: boolean;
}

interface CatalogoProps {
  /** Função chamada quando o utilizador adiciona um produto ao orçamento */
  onAddToQuote?: (produto: Produto) => void;
  /** Lista opcional de IDs já adicionados para feedback visual */
  addedIds?: string[];
}

const CATEGORIAS: Array<'Todos' | Produto['categoria']> = [
  'Todos',
  'Elétrica',
  'Hidráulica',
  'Pintura',
  'Ferramentas',
  'Básico',
];

const PRODUTOS_EXEMPLO: Produto[] = [
  {
    id: 'prod-1',
    nome: 'Cabo Flexível 2,5mm (Rolo 100m)',
    categoria: 'Elétrica',
    descricao: 'Ideal para circuitos de tomadas e iluminação residencial.',
    unidade: 'Rolo',
    destaque: true,
  },
  {
    id: 'prod-2',
    nome: 'Disjuntor Bipolar 40A',
    categoria: 'Elétrica',
    descricao: 'Proteção segura para quadros de distribuição.',
    unidade: 'Unidade',
  },
  {
    id: 'prod-3',
    nome: 'Tubo PVC Soldável 25mm (3m)',
    categoria: 'Hidráulica',
    descricao: 'Alta resistência para instalações de água fria.',
    unidade: 'Barra',
    destaque: true,
  },
  {
    id: 'prod-4',
    nome: 'Adesivo Plástico para PVC 175g',
    categoria: 'Hidráulica',
    descricao: 'Vedação firme e secagem rápida para conexões.',
    unidade: 'Frasco',
  },
  {
    id: 'prod-5',
    nome: 'Tinta Acrílica Fosca 18L',
    categoria: 'Pintura',
    descricao: 'Ótima cobertura e acabamento para áreas internas e externas.',
    unidade: 'Lata',
    destaque: true,
  },
  {
    id: 'prod-6',
    nome: 'Rolo de Lã Antirrespingo 23cm',
    categoria: 'Pintura',
    descricao: 'Rendimento elevado em paredes lisas e semirrugosas.',
    unidade: 'Unidade',
  },
  {
    id: 'prod-7',
    nome: 'Colher de Pedreiro 8"',
    categoria: 'Ferramentas',
    descricao: 'Lâmina reforçada e cabo ergonómico para o dia a dia na obra.',
    unidade: 'Unidade',
  },
  {
    id: 'prod-8',
    nome: 'Trena Emborrachada 5m',
    categoria: 'Ferramentas',
    descricao: 'Trava firme e fita de fácil leitura.',
    unidade: 'Unidade',
  },
  {
    id: 'prod-9',
    nome: 'Argamassa AC-II 20kg',
    categoria: 'Básico',
    descricao: 'Indicada para assentamento de cerâmicas internas e externas.',
    unidade: 'Saco',
  },
  {
    id: 'prod-10',
    nome: 'Cimento CP-II 50kg',
    categoria: 'Básico',
    descricao: 'Base essencial para fundações, lajes e reboco.',
    unidade: 'Saco',
  },
];

export const Catalogo: React.FC<CatalogoProps> = ({
  onAddToQuote,
  addedIds = [],
}) => {
  const [categoriaAtiva, setCategoriaAtiva] =
    useState<'Todos' | Produto['categoria']>('Todos');
  const [busca, setBusca] = useState('');
  const [feedbackLocal, setFeedbackLocal] = useState<string | null>(null);

  const produtosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();
    return PRODUTOS_EXEMPLO.filter((item) => {
      const bateCategoria =
        categoriaAtiva === 'Todos' || item.categoria === categoriaAtiva;
      const bateBusca =
        !termo ||
        item.nome.toLowerCase().includes(termo) ||
        item.descricao.toLowerCase().includes(termo) ||
        item.categoria.toLowerCase().includes(termo);
      return bateCategoria && bateBusca;
    });
  }, [categoriaAtiva, busca]);

  const handleAdicionar = (produto: Produto) => {
    onAddToQuote?.(produto);
    setFeedbackLocal(produto.id);
    window.setTimeout(() => {
      setFeedbackLocal((atual) => (atual === produto.id ? null : atual));
    }, 1200);
  };

  return (
    <section id="catalogo" className="bg-white py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-2">
            <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0b1e3f]">
              Catálogo de Materiais
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#0b1e3f] sm:text-3xl lg:text-4xl">
              Monta a tua lista de orçamento
            </h2>
            <p className="text-sm text-slate-600 sm:text-base">
              Seleciona os materiais de que precisas e envia tudo de uma vez para o
              WhatsApp da Bella Vista.
            </p>
          </div>

          {/* Barra de Pesquisa */}
          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Procurar produto ou categoria..."
              aria-label="Procurar produto ou categoria"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            />
          </div>
        </div>

        {/* Filtros por Categoria */}
        <div className="mt-7 flex flex-wrap gap-2">
          {CATEGORIAS.map((cat) => {
            const ativo = categoriaAtiva === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoriaAtiva(cat)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  ativo
                    ? 'bg-[#0b1e3f] text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-orange-100 hover:text-orange-700'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Grelha de Produtos */}
        {produtosFiltrados.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-12 text-center">
            <Package className="mx-auto h-10 w-10 text-slate-400" />
            <p className="mt-3 text-sm font-semibold text-slate-700">
              Nenhum produto encontrado para &ldquo;{busca}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setBusca('');
                setCategoriaAtiva('Todos');
              }}
              className="mt-3 text-xs font-bold text-orange-600 hover:underline"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {produtosFiltrados.map((produto) => {
              const foiAdicionado =
                feedbackLocal === produto.id || addedIds.includes(produto.id);
              return (
                <article
                  key={produto.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-orange-500/60 hover:shadow-md"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-orange-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-orange-700">
                        {produto.categoria}
                      </span>
                      <span className="text-xs font-medium text-slate-500">
                        Unid.: {produto.unidade}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#0b1e3f]">
                      {produto.nome}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {produto.descricao}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleAdicionar(produto)}
                      className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition ${
                        foiAdicionado
                          ? 'bg-emerald-600 text-white'
                          : 'bg-orange-500 text-white hover:bg-orange-600'
                      }`}
                    >
                      {foiAdicionado ? (
                        <>
                          <Check className="h-4 w-4" />
                          <span>Adicionado ao orçamento</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          <span>Adicionar ao orçamento</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};