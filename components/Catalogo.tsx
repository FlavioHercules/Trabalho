
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Plus,
  Check,
  Package,
  Star,
  X,
} from 'lucide-react';

export interface Produto {
  id: string;
  nome: string;
  categoria:
    | 'Elétrica'
    | 'Hidráulica'
    | 'Pintura'
    | 'Ferramentas'
    | 'Básico';
  descricao: string;
  unidade: string;
  destaque?: boolean;
}

interface CatalogoProps {
  onAddToQuote?: (produto: Produto) => void;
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
    descricao: 'Proteção para quadros de distribuição.',
    unidade: 'Unidade',
  },
  {
    id: 'prod-3',
    nome: 'Tubo PVC Soldável 25mm (3m)',
    categoria: 'Hidráulica',
    descricao: 'Resistência e qualidade para instalações de água fria.',
    unidade: 'Barra',
    destaque: true,
  },
  {
    id: 'prod-4',
    nome: 'Adesivo Plástico para PVC 175g',
    categoria: 'Hidráulica',
    descricao: 'Ideal para conexões e instalações hidráulicas.',
    unidade: 'Frasco',
  },
  {
    id: 'prod-5',
    nome: 'Tinta Acrílica Fosca 18L',
    categoria: 'Pintura',
    descricao: 'Boa cobertura e acabamento para ambientes internos e externos.',
    unidade: 'Lata',
    destaque: true,
  },
  {
    id: 'prod-6',
    nome: 'Rolo de Lã Antirrespingo 23cm',
    categoria: 'Pintura',
    descricao: 'Indicado para pintura de paredes e superfícies.',
    unidade: 'Unidade',
  },
  {
    id: 'prod-7',
    nome: 'Colher de Pedreiro 8"',
    categoria: 'Ferramentas',
    descricao: 'Ferramenta resistente para trabalhos de alvenaria.',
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
    descricao: 'Indicada para assentamento de cerâmicas.',
    unidade: 'Saco',
  },
  {
    id: 'prod-10',
    nome: 'Cimento CP-II 50kg',
    categoria: 'Básico',
    descricao: 'Material essencial para diversas etapas da construção.',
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

  const timeoutRef = useRef<number | null>(null);

  // Limpa o temporizador ao desmontar.
  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Pesquisa e filtragem.
  const produtosFiltrados = useMemo(() => {
    const termo = busca.trim().toLocaleLowerCase('pt-BR');

    return PRODUTOS_EXEMPLO.filter((produto) => {
      const correspondeCategoria =
        categoriaAtiva === 'Todos' ||
        produto.categoria === categoriaAtiva;

      const correspondeBusca =
        !termo ||
        produto.nome.toLocaleLowerCase('pt-BR').includes(termo) ||
        produto.descricao.toLocaleLowerCase('pt-BR').includes(termo) ||
        produto.categoria.toLocaleLowerCase('pt-BR').includes(termo);

      return correspondeCategoria && correspondeBusca;
    });
  }, [categoriaAtiva, busca]);

  // Adiciona apenas uma vez cada produto.
  const handleAdicionar = (produto: Produto) => {
    const jaAdicionado =
      addedIds.includes(produto.id) ||
      feedbackLocal === produto.id;

    if (jaAdicionado || !onAddToQuote) return;

    onAddToQuote(produto);

    setFeedbackLocal(produto.id);

    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = window.setTimeout(() => {
      setFeedbackLocal((atual) =>
        atual === produto.id ? null : atual
      );

      timeoutRef.current = null;
    }, 1500);
  };

  const limparFiltros = () => {
    setBusca('');
    setCategoriaAtiva('Todos');
  };

  return (
    <section
      id="catalogo"
      aria-labelledby="catalogo-titulo"
      className="bg-white py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Cabeçalho */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl space-y-3">
            <span className="inline-flex items-center rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0b1e3f]">
              Catálogo de Materiais
            </span>

            <h2
              id="catalogo-titulo"
              className="text-2xl font-extrabold tracking-tight text-[#0b1e3f] sm:text-3xl lg:text-4xl"
            >
              Monte sua lista de orçamento
            </h2>

            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Encontre os materiais que precisa, adicione à sua lista
              e solicite seu orçamento diretamente pelo WhatsApp.
            </p>
          </div>

          {/* Pesquisa */}
          <div className="relative w-full md:max-w-sm">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={busca}
              onChange={(e) => setBusca(e.target.value)}
              placeholder="Buscar produto ou categoria..."
              aria-label="Buscar produtos no catálogo"
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-10 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-500/20"
            />

            {busca && (
              <button
                type="button"
                onClick={() => setBusca('')}
                aria-label="Limpar pesquisa"
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Filtros */}
        <div
          className="mt-8 flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
          role="group"
          aria-label="Filtrar produtos por categoria"
        >
          {CATEGORIAS.map((categoria) => {
            const ativo = categoriaAtiva === categoria;

            return (
              <button
                key={categoria}
                type="button"
                onClick={() => setCategoriaAtiva(categoria)}
                aria-pressed={ativo}
                className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-bold transition sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 ${
                  ativo
                    ? 'bg-[#0b1e3f] text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-orange-100 hover:text-orange-700'
                }`}
              >
                {categoria}
              </button>
            );
          })}
        </div>

        {/* Contador */}
        <div className="mt-5 flex items-center justify-between">
          <p
            className="text-xs font-medium text-slate-500 sm:text-sm"
            aria-live="polite"
          >
            {produtosFiltrados.length}{' '}
            {produtosFiltrados.length === 1
              ? 'produto encontrado'
              : 'produtos encontrados'}
          </p>

          {(busca || categoriaAtiva !== 'Todos') && (
            <button
              type="button"
              onClick={limparFiltros}
              className="text-xs font-bold text-orange-600 transition hover:text-orange-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
            >
              Limpar filtros
            </button>
          )}
        </div>

        {/* Produtos */}
        {produtosFiltrados.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-14 text-center">
            <Package className="mx-auto h-12 w-12 text-slate-400" />

            <h3 className="mt-4 text-base font-bold text-[#0b1e3f]">
              Nenhum produto encontrado
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Não encontramos resultados para "{busca}".
            </p>

            <button
              type="button"
              onClick={limparFiltros}
              className="mt-5 rounded-xl bg-orange-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2"
            >
              Ver todos os produtos
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {produtosFiltrados.map((produto) => {
              const foiAdicionado =
                addedIds.includes(produto.id) ||
                feedbackLocal === produto.id;

              return (
                <article
                  key={produto.id}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-400/70 hover:shadow-lg"
                >
                  <div className="space-y-4">
                    {/* Categoria e unidade */}
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-md bg-orange-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-orange-700">
                        {produto.categoria}
                      </span>

                      <span className="text-xs font-medium text-slate-500">
                        {produto.unidade}
                      </span>
                    </div>

                    {/* Destaque */}
                    {produto.destaque && (
                      <div className="flex items-center gap-1 text-xs font-bold text-amber-600">
                        <Star
                          className="h-3.5 w-3.5 fill-current"
                          aria-hidden="true"
                        />
                        <span>Produto em destaque</span>
                      </div>
                    )}

                    {/* Informações */}
                    <div>
                      <h3 className="text-base font-bold leading-snug text-[#0b1e3f] transition group-hover:text-orange-600">
                        {produto.nome}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {produto.descricao}
                      </p>
                    </div>
                  </div>

                  {/* Botão */}
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => handleAdicionar(produto)}
                      disabled={!onAddToQuote || foiAdicionado}
                      aria-label={
                        foiAdicionado
                          ? `${produto.nome} adicionado ao orçamento`
                          : `Adicionar ${produto.nome} ao orçamento`
                      }
                      className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-100 ${
                        foiAdicionado
                          ? 'bg-emerald-600 text-white'
                          : 'bg-orange-500 text-white hover:bg-orange-600 active:scale-[0.98]'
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